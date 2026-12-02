/**
 * Host half of the Interview Assistant bundle.
 *
 * The five modules (简历准备 / 知识回顾 / 模拟面试 / 简历投递 / 面试复盘) will
 * each add routes here as they are implemented. The first is the resume-update
 * route: the browser form posts a structured request, this file saves any
 * uploaded résumé, then wakes the owning session's Agent with an instruction
 * that performs the AI rewrite in the conversation.
 */
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

/** The route carrier, the trust fence, and the live-agent registry. */
export const inject = ['webServer', 'connection', 'agents'];

/** The exact route path the browser half calls. */
export const ROUTE_PATH = '/interview-assistant/resume-update';

/** Uploaded résumés land under this git-ignored directory. */
const UPLOAD_DIR = path.join(HERE, '.data', 'uploads');

/** Route the browser list view reads. */
export const RESUMES_ROUTE_PATH = '/interview-assistant/resumes';

/** Route that starts a from-scratch résumé. */
export const CREATE_ROUTE_PATH = '/interview-assistant/resume-create';

/** Route that marks one résumé as the default. */
export const RESUMES_SET_DEFAULT_ROUTE_PATH = '/interview-assistant/resumes/set-default';

/** Route serving the interview list. */
export const INTERVIEWS_ROUTE_PATH = '/interview-assistant/interviews';

/** Route that generates a question set for one résumé. */
export const INTERVIEWS_GENERATE_ROUTE_PATH = '/interview-assistant/interviews/generate';

/** Route serving the job board. */
export const JOBS_ROUTE_PATH = '/interview-assistant/jobs';

/** Route applying to one or more jobs. */
export const JOBS_APPLY_ROUTE_PATH = '/interview-assistant/jobs/apply';

/** Route serving the settings document. */
export const SETTINGS_ROUTE_PATH = '/interview-assistant/settings';

/** Route saving the settings document. */
export const SETTINGS_SAVE_ROUTE_PATH = '/interview-assistant/settings/save';

/** Résumé manifest (编号 / 名称 / 投递 / 面试 / 路径), git-ignored. */
const RESUMES_FILE = path.join(HERE, '.data', 'resumes.json');

/** Interview manifest (关联简历 / 难度 / 评分 / 题目), git-ignored. */
const INTERVIEWS_FILE = path.join(HERE, '.data', 'interviews.json');

/** Job manifest for the 简历投递 module, git-ignored. */
const JOBS_FILE = path.join(HERE, '.data', 'jobs.json');

/** Settings document (定时筛选配置), git-ignored. */
const SETTINGS_FILE = path.join(HERE, '.data', 'settings.json');

/** Lowercase letters + digits, for the 4-char résumé code. */
const CODE_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789';

/** Hard cap on the JSON body (base64 résumé included). */
const MAX_BODY_BYTES = 15 * 1024 * 1024;

const VALID_MODES = new Set(['oneshot', 'interactive']);

/** Seed jobs for the 简历投递 module (sample data; replace with a real source later). */
const SAMPLE_JOBS = [
  { company: '字节跳动', companySize: '10000+', position: 'Java 后端工程师', years: '3-5年', salary: '30-50K', district: '南山区', description: '负责核心业务系统的后端研发，参与高并发架构设计与性能优化，熟悉分布式与微服务。' },
  { company: '腾讯', companySize: '10000+', position: '前端工程师', years: '2-4年', salary: '25-40K', district: '南山区', description: '负责 Web 前端研发，参与组件库与工程化建设，熟悉 React/Vue 与性能优化。' },
  { company: '华为', companySize: '10000+', position: 'C++ 开发工程师', years: '3-5年', salary: '25-45K', district: '龙岗区', description: '负责网络设备软件研发，熟悉 Linux 下 C/C++ 开发与多线程编程。' },
  { company: '大疆创新', companySize: '5000-10000', position: '嵌入式工程师', years: '3-5年', salary: '25-40K', district: '南山区', description: '负责无人机嵌入式系统研发，熟悉 RTOS、驱动开发与硬件调试。' },
  { company: '平安科技', companySize: '10000+', position: '大数据开发工程师', years: '3-5年', salary: '20-35K', district: '福田区', description: '负责数据平台与离线/实时数仓建设，熟悉 Spark/Flink/Hadoop 生态。' },
  { company: '招商银行', companySize: '10000+', position: '风控算法工程师', years: '3-5年', salary: '30-50K', district: '福田区', description: '负责信贷风控模型研发，熟悉机器学习、特征工程与模型上线流程。' },
  { company: '顺丰科技', companySize: '5000-10000', position: 'Java 后端开发', years: '2-4年', salary: '18-30K', district: '宝安区', description: '负责物流中台系统研发，熟悉 Spring Cloud、MySQL 与消息队列。' },
  { company: '迅雷', companySize: '1000-5000', position: '后端开发工程师', years: '3-5年', salary: '20-35K', district: '南山区', description: '负责下载与传输相关服务研发，熟悉高并发网络编程与缓存。' },
  { company: '乐信', companySize: '1000-5000', position: 'Java 开发工程师', years: '2-4年', salary: '20-35K', district: '福田区', description: '负责消费金融业务系统研发，熟悉 Spring、MySQL、Redis 与微服务。' },
  { company: '影石 Insta360', companySize: '1000-5000', position: 'Android 开发工程师', years: '3-5年', salary: '25-40K', district: '宝安区', description: '负责相机 App 研发，熟悉 Android 音视频、相机与性能优化。' },
];

/** Normalize a possibly-array/string project-dir field into a clean array. */
function normalizeDirs(value) {
  if (value === undefined || value === null) return [];
  const source = Array.isArray(value) ? value : String(value).split(/\r?\n/);
  return source
    .map((entry) => (typeof entry === 'string' ? entry.trim() : ''))
    .filter((entry) => entry !== '');
}

/** Keep only the file name of an upload and reject path traversal. */
function safeName(name) {
  const base = path.basename(String(name ?? 'resume'));
  return base.replace(/[\\/:*?"<>|\x00-\x1f]/g, '_') || 'resume';
}

/** Write the uploaded résumé to disk and return its absolute path. */
function saveResume(upload) {
  if (upload === undefined || upload === null || typeof upload !== 'object') return undefined;
  const base64 = typeof upload.base64 === 'string' ? upload.base64 : '';
  if (base64 === '') return undefined;
  const bytes = Buffer.from(base64, 'base64');
  if (bytes.length === 0 || bytes.length > MAX_BODY_BYTES) return undefined;
  const dir = path.join(UPLOAD_DIR, randomUUID());
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, safeName(upload.name));
  fs.writeFileSync(target, bytes);
  return target;
}

/** Generate a unique 4-char code (lowercase letters + digits). */
function generateCode(existingCodes) {
  const seen = new Set(existingCodes);
  let code;
  do {
    code = Array.from({ length: 4 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
  } while (seen.has(code));
  return code;
}

/** Read the résumé manifest, tolerating a missing or corrupt file. */
function readResumes() {
  let resumes = [];
  try {
    const parsed = JSON.parse(fs.readFileSync(RESUMES_FILE, 'utf8'));
    if (Array.isArray(parsed)) resumes = parsed;
  } catch {
    /* 首次运行或文件损坏 */
  }
  // 保证有且只有一份默认简历：无默认或存在多份默认时，统一到第一份。
  if (resumes.length > 0 && resumes.filter((r) => r.isDefault === true).length !== 1) {
    resumes = resumes.map((r, i) => ({ ...r, isDefault: i === 0 }));
  }
  return resumes;
}

/** Atomically replace the résumé manifest. */
function writeResumes(resumes) {
  fs.mkdirSync(path.dirname(RESUMES_FILE), { recursive: true });
  const temp = `${RESUMES_FILE}.tmp`;
  fs.writeFileSync(temp, `${JSON.stringify(resumes, null, 2)}\n`, 'utf8');
  fs.renameSync(temp, RESUMES_FILE);
}

/** Append one résumé record and return it (code, zeroed counters). */
function addResume({ name, path: resumePath }) {
  const resumes = readResumes();
  const entry = {
    code: generateCode(resumes.map((r) => r.code)),
    name,
    path: resumePath ?? '',
    applyCount: 0,
    interviewCount: 0,
    createdAt: Date.now(),
    isDefault: resumes.length === 0,
  };
  resumes.unshift(entry);
  writeResumes(resumes);
  return entry;
}

/** Mark exactly one résumé as default; the others lose the flag. */
function setDefaultResume(code) {
  const resumes = readResumes();
  if (!resumes.some((r) => r.code === code)) return resumes;
  const next = resumes.map((r) => ({ ...r, isDefault: r.code === code }));
  writeResumes(next);
  return next;
}

/** Read the interview manifest, tolerating a missing or corrupt file. */
function readInterviews() {
  try {
    const parsed = JSON.parse(fs.readFileSync(INTERVIEWS_FILE, 'utf8'));
    if (Array.isArray(parsed)) return parsed;
  } catch {
    /* 首次运行或文件损坏 */
  }
  return [];
}

/** Atomically replace the interview manifest. */
function writeInterviews(interviews) {
  fs.mkdirSync(path.dirname(INTERVIEWS_FILE), { recursive: true });
  const temp = `${INTERVIEWS_FILE}.tmp`;
  fs.writeFileSync(temp, `${JSON.stringify(interviews, null, 2)}\n`, 'utf8');
  fs.renameSync(temp, INTERVIEWS_FILE);
}

/** Deterministic question set; difficulty is a display knob for now. */
function generateQuestions(resumeName) {
  const label = (resumeName || '应聘岗位').trim();
  return [
    '请先做一下自我介绍，重点说说与应聘岗位相关的经历。',
    `针对「${label}」这个方向，说说你最熟悉的核心技术或业务模块。`,
    '讲一个你最有挑战的项目：你负责哪部分、遇到什么难点、怎么解决的？',
    '讲一个你通过技术手段优化性能或质量的例子。',
    '你为什么选择我们公司和这个岗位？',
    '你未来的职业规划是什么？',
    '你有什么问题想问面试官？',
  ];
}

/** Read the job manifest, seeding sample data and migrating old schemas. */
function readJobs() {
  let jobs = [];
  try {
    const parsed = JSON.parse(fs.readFileSync(JOBS_FILE, 'utf8'));
    if (Array.isArray(parsed)) jobs = parsed;
  } catch {
    /* 首次运行 */
  }
  if (jobs.length === 0) {
    jobs = SAMPLE_JOBS.map((job, i) => ({ id: `job-${i + 1}`, ...job, status: '未投递', filteredAt: null, appliedAt: null }));
    try {
      fs.mkdirSync(path.dirname(JOBS_FILE), { recursive: true });
      fs.writeFileSync(JOBS_FILE, `${JSON.stringify(jobs, null, 2)}\n`, 'utf8');
    } catch {
      /* 只读环境仍返回内存数据 */
    }
    return jobs;
  }
  return jobs.map((job) => ({
    ...job,
    status: typeof job.status === 'string' ? job.status : (job.appliedAt != null ? '已投递' : '未投递'),
    filteredAt: job.filteredAt ?? null,
    appliedAt: job.appliedAt ?? null,
  }));
}

/** Atomically replace the job manifest. */
function writeJobs(jobs) {
  fs.mkdirSync(path.dirname(JOBS_FILE), { recursive: true });
  const temp = `${JOBS_FILE}.tmp`;
  fs.writeFileSync(temp, `${JSON.stringify(jobs, null, 2)}\n`, 'utf8');
  fs.renameSync(temp, JOBS_FILE);
}

/** Mark jobs applied and bump the default résumé's applyCount. */
function applyJobs(jobIds) {
  const idSet = new Set(jobIds);
  const jobs = readJobs();
  let newlyApplied = 0;
  const updated = jobs.map((job) => {
    if (idSet.has(job.id) && job.appliedAt == null) {
      newlyApplied += 1;
      return { ...job, appliedAt: Date.now(), status: '已投递' };
    }
    return job;
  });
  writeJobs(updated);
  if (newlyApplied > 0) {
    const resumes = readResumes();
    const idx = resumes.findIndex((r) => r.isDefault === true);
    if (idx >= 0) {
      const target = resumes[idx];
      resumes[idx] = { ...target, applyCount: (target.applyCount ?? 0) + newlyApplied };
      writeResumes(resumes);
    }
  }
  return updated;
}

/** Tech keywords used to match jobs against the default résumé. */
const SCREEN_KEYWORDS = ['Java', '前端', 'C++', '嵌入式', '大数据', '算法', 'Android', '后端', '风控'];

/** Read the settings document with defaults. */
function readSettings() {
  let raw = {};
  try {
    const parsed = JSON.parse(fs.readFileSync(SETTINGS_FILE, 'utf8'));
    if (parsed !== null && typeof parsed === 'object') raw = parsed;
  } catch {
    /* 首次运行 */
  }
  const a = raw.autoScreen !== null && typeof raw.autoScreen === 'object' ? raw.autoScreen : {};
  return {
    autoScreen: {
      enabled: a.enabled === true,
      startHour: typeof a.startHour === 'number' ? a.startHour : 9,
      endHour: typeof a.endHour === 'number' ? a.endHour : 18,
      intervalMinutes: typeof a.intervalMinutes === 'number' ? a.intervalMinutes : 30,
    },
  };
}

/** Atomically replace the settings document. */
function writeSettings(settings) {
  fs.mkdirSync(path.dirname(SETTINGS_FILE), { recursive: true });
  const temp = `${SETTINGS_FILE}.tmp`;
  fs.writeFileSync(temp, `${JSON.stringify(settings, null, 2)}\n`, 'utf8');
  fs.renameSync(temp, SETTINGS_FILE);
}

/** Tag unscreened jobs that match the default résumé with `filteredAt`. */
function screenJobs() {
  const jobs = readJobs();
  const resume = readResumes().find((r) => r.isDefault === true) ?? readResumes()[0];
  if (resume === undefined) return jobs;
  const keywords = SCREEN_KEYWORDS.filter((k) => resume.name.includes(k));
  const now = Date.now();
  const updated = jobs.map((job) => {
    if (job.filteredAt != null) return job;
    const matched = keywords.length === 0 || keywords.some((k) => String(job.position).includes(k));
    return matched ? { ...job, filteredAt: now } : job;
  });
  writeJobs(updated);
  return updated;
}

/** Compute the next auto-screen instant from the settings, or null when disabled. */
function nextScreenRun(settings, now = Date.now()) {
  const { enabled, startHour, endHour, intervalMinutes } = settings;
  if (!enabled) return null;
  const interval = Math.max(1, Math.floor(intervalMinutes) || 30);
  const start = Math.max(0, Math.min(23, startHour ?? 9));
  const end = Math.max(start + 1, Math.min(24, endHour ?? 18));

  let candidate = new Date(now);
  candidate.setSeconds(0, 0);
  const rem = candidate.getMinutes() % interval;
  if (rem !== 0) candidate.setMinutes(candidate.getMinutes() + (interval - rem));
  if (candidate.getTime() <= now) candidate = new Date(candidate.getTime() + interval * 60000);

  if (candidate.getHours() < start || candidate.getHours() >= end) {
    candidate.setDate(candidate.getDate() + 1);
    candidate.setHours(start, 0, 0, 0);
  }
  return candidate.getTime();
}

/**
 * Build the instruction text the Agent receives. The Agent owns the actual
 * AI work (read the résumé, scan the project folders, rewrite in the original
 * format); this only spells out the collected facts and the requested mode.
 */
function buildInstruction({ company, years, projects, projectDirs, resumePath, mode }) {
  const lines = [];
  lines.push('请在面试助手中执行一次「简历更新」任务。');
  lines.push('');
  lines.push('## 目标');
  lines.push(`- 目标公司：${company}`);
  if (years) lines.push(`- 入职年限（写到简历里的表述）：${years}`);
  if (projects) lines.push(`- 需要更新的项目：${projects}`);
  lines.push('');
  lines.push('## 输入材料');
  if (resumePath) {
    lines.push(`- 老简历文件：${resumePath}`);
  } else {
    lines.push('- 老简历文件：用户未上传，也没有给出路径。');
  }
  if (projectDirs.length > 0) {
    lines.push('- 项目文件夹（逐个读取，识别技术架构与你负责的模块）：');
    for (const dir of projectDirs) lines.push(`  - ${dir}`);
  } else {
    lines.push('- 项目文件夹：用户未提供，需要时按模式处理。');
  }
  lines.push('');
  lines.push('## 做法');
  lines.push('1. 读取老简历，记住它的版式、章节结构与措辞风格，更新后尽量保持原格式不变。');
  lines.push('2. 若给了项目文件夹：用文件读取工具扫描目录，识别技术栈（语言/框架/中间件/部署）与用户负责的模块，把这些事实写进简历对应条目。');
  lines.push('3. 产出更新后的简历：优先在与老简历同目录、或工作目录下生成一个带「-updated」后缀的新文件（尽量保持原文件类型与格式）。');
  lines.push('4. 完成后在对话里说明：改了哪些条目、新增/改写依据了哪些项目文件、以及新简历的完整路径。');
  lines.push('');
  if (mode === 'oneshot') {
    lines.push('## 模式：一次性（不打扰用户）');
    lines.push('- 请基于上面已提供的信息一次性完成，期间不要向用户提问；缺什么就做合理假设并在结果里注明假设。');
  } else {
    lines.push('## 模式：交互式（边写边问）');
    lines.push('- 写作过程中若缺少关键信息（如目标岗位职责、某项目里你具体负责的部分），用 ask_user_question 逐轮向用户提问，拿到答案后继续，直到产出完整简历。');
  }
  return lines.join('\n');
}

/**
 * Build the instruction for a from-scratch résumé: the Agent writes a new
 * résumé for a target role instead of updating an existing one.
 */
function buildCreateInstruction({ position, years, background, projectDirs, mode }) {
  const lines = [];
  lines.push('请在面试助手中执行一次「新增简历」任务：从零开始写一份简历。');
  lines.push('');
  lines.push('## 目标');
  lines.push(`- 目标岗位：${position}`);
  if (years) lines.push(`- 工作年限：${years}`);
  if (background) lines.push(`- 个人背景/经历/技能（用户自述）：${background}`);
  lines.push('');
  lines.push('## 输入材料');
  if (projectDirs.length > 0) {
    lines.push('- 项目文件夹（逐个读取，识别技术架构与用户负责的模块）：');
    for (const dir of projectDirs) lines.push(`  - ${dir}`);
  } else {
    lines.push('- 项目文件夹：用户未提供。');
  }
  lines.push('');
  lines.push('## 做法');
  lines.push('1. 从零写一份完整、规范的简历（中文优先），结构清晰：基本信息、求职意向、专业技能、工作经历、项目经历、教育背景等。');
  lines.push('2. 若给了项目文件夹：扫描目录，识别技术栈与用户负责的模块，写进工作/项目经历。');
  lines.push('3. 产出：在工作目录下生成一个 Markdown 简历文件，文件名含岗位关键词（如「Java后端工程师-简历.md」）。');
  lines.push('4. 完成后在对话里说明：简历结构、哪些内容来自用户信息、哪些来自项目扫描、以及文件完整路径。');
  lines.push('');
  if (mode === 'oneshot') {
    lines.push('## 模式：一次性（不打扰用户）');
    lines.push('- 基于已提供信息一次性完成，期间不要提问；缺失信息（如姓名、联系方式）做合理假设并在结果里注明。');
  } else {
    lines.push('## 模式：交互式（边写边问）');
    lines.push('- 写作过程中若缺少关键信息（姓名、联系方式、教育背景、某段经历的具体职责），用 ask_user_question 逐轮提问，拿到答案后继续。');
  }
  return lines.join('\n');
}

/**
 * Register the resume-update route.
 * @param ctx - Host context carrying `webServer`, `connection`, and `agents`.
 */
export function apply(ctx) {
  const sendJson = (res, status, payload) => {
    res.statusCode = status;
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.setHeader('cache-control', 'no-store');
    res.end(JSON.stringify(payload));
  };

  /** Answer an untrusted or unauthenticated request; true when it was rejected. */
  const rejected = (req, res) => {
    const rejection = ctx.connection.requestRejection({ headers: req.headers });
    if (rejection === undefined) return false;
    res.statusCode = rejection;
    res.end();
    return true;
  };

  /** Read and parse the JSON body within the size cap. */
  const readBody = (req) =>
    new Promise((resolve, reject) => {
      const chunks = [];
      let size = 0;
      req.on('data', (chunk) => {
        size += chunk.length;
        if (size > MAX_BODY_BYTES) {
          reject(new Error('body too large'));
          req.destroy();
          return;
        }
        chunks.push(chunk);
      });
      req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      req.on('error', reject);
    });

  const handler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('allow', 'POST');
      res.end();
      return;
    }

    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : 'invalid body' });
      return;
    }

    if (body === null || typeof body !== 'object') {
      sendJson(res, 400, { ok: false, error: 'body must be a JSON object' });
      return;
    }

    const company = typeof body.company === 'string' ? body.company.trim() : '';
    if (company === '') {
      sendJson(res, 400, { ok: false, error: '目标公司名称不能为空' });
      return;
    }

    const mode = VALID_MODES.has(body.mode) ? body.mode : 'interactive';
    const years = typeof body.years === 'string' ? body.years.trim() : '';
    const projects = typeof body.projects === 'string' ? body.projects.trim() : '';
    const projectDirs = normalizeDirs(body.projectDirs);
    const uploadedName = body.resume !== null && typeof body.resume === 'object' && typeof body.resume.name === 'string' ? safeName(body.resume.name) : '';
    const resumePath = saveResume(body.resume) ?? (typeof body.resumePath === 'string' && body.resumePath.trim() !== '' ? body.resumePath.trim() : undefined);
    const resumeName = uploadedName !== '' ? uploadedName : (resumePath !== undefined ? path.basename(resumePath) : '未命名简历');

    const instruction = buildInstruction({ company, years, projects, projectDirs, resumePath, mode });

    // Resolve the owning Agent: prefer the session the browser named, else the
    // single root agent of a typical desktop session.
    const sessionId = typeof body.sessionId === 'string' && body.sessionId !== '' ? body.sessionId : undefined;
    const agent = (sessionId !== undefined ? ctx.agents.get(sessionId) : undefined) ?? ctx.agents.roots()[0];
    if (agent === undefined) {
      sendJson(res, 409, { ok: false, error: '没有可用的会话 Agent：请先在对话里打开一个会话，再提交简历更新' });
      return;
    }

    const message = {
      role: 'user',
      content: [{ type: 'text', text: instruction }],
      source: { kind: 'user' },
      id: randomUUID(),
    };

    try {
      agent.followup(message);
    } catch (error) {
      sendJson(res, 500, { ok: false, error: error instanceof Error ? error.message : String(error) });
      return;
    }

    const record = addResume({ name: resumeName, path: resumePath });

    sendJson(res, 200, {
      ok: true,
      mode,
      ...(resumePath !== undefined ? { resumePath } : {}),
      resumeCode: record.code,
    });
  };

  const resumesHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'GET') {
      res.statusCode = 405;
      res.setHeader('allow', 'GET');
      res.end();
      return;
    }
    sendJson(res, 200, { ok: true, resumes: readResumes() });
  };

  const createHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('allow', 'POST');
      res.end();
      return;
    }

    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : 'invalid body' });
      return;
    }
    if (body === null || typeof body !== 'object') {
      sendJson(res, 400, { ok: false, error: 'body must be a JSON object' });
      return;
    }

    const position = typeof body.position === 'string' ? body.position.trim() : '';
    if (position === '') {
      sendJson(res, 400, { ok: false, error: '目标岗位不能为空' });
      return;
    }

    const mode = VALID_MODES.has(body.mode) ? body.mode : 'interactive';
    const years = typeof body.years === 'string' ? body.years.trim() : '';
    const background = typeof body.background === 'string' ? body.background.trim() : '';
    const projectDirs = normalizeDirs(body.projectDirs);

    const instruction = buildCreateInstruction({ position, years, background, projectDirs, mode });

    const sessionId = typeof body.sessionId === 'string' && body.sessionId !== '' ? body.sessionId : undefined;
    const agent = (sessionId !== undefined ? ctx.agents.get(sessionId) : undefined) ?? ctx.agents.roots()[0];
    if (agent === undefined) {
      sendJson(res, 409, { ok: false, error: '没有可用的会话 Agent：请先在对话里打开一个会话，再提交' });
      return;
    }

    const message = {
      role: 'user',
      content: [{ type: 'text', text: instruction }],
      source: { kind: 'user' },
      id: randomUUID(),
    };

    try {
      agent.followup(message);
    } catch (error) {
      sendJson(res, 500, { ok: false, error: error instanceof Error ? error.message : String(error) });
      return;
    }

    const record = addResume({ name: `${position} · 新简历`, path: '' });

    sendJson(res, 200, { ok: true, mode, resumeCode: record.code });
  };

  const setDefaultHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('allow', 'POST');
      res.end();
      return;
    }
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : 'invalid body' });
      return;
    }
    const code = body !== null && typeof body === 'object' && typeof body.code === 'string' ? body.code.trim() : '';
    if (code === '') {
      sendJson(res, 400, { ok: false, error: '缺少简历编号' });
      return;
    }
    const resumes = setDefaultResume(code);
    if (!resumes.some((r) => r.code === code && r.isDefault === true)) {
      sendJson(res, 404, { ok: false, error: '找不到该简历' });
      return;
    }
    sendJson(res, 200, { ok: true, resumes });
  };

  const interviewsHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'GET') {
      res.statusCode = 405;
      res.setHeader('allow', 'GET');
      res.end();
      return;
    }
    sendJson(res, 200, { ok: true, interviews: readInterviews() });
  };

  const generateHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('allow', 'POST');
      res.end();
      return;
    }
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : 'invalid body' });
      return;
    }
    const resumeCode = body !== null && typeof body === 'object' && typeof body.resumeCode === 'string' ? body.resumeCode.trim() : '';
    const resume = readResumes().find((r) => r.code === resumeCode);
    if (resume === undefined) {
      sendJson(res, 404, { ok: false, error: '找不到该简历，请先在「简历准备」里创建简历' });
      return;
    }
    const difficulty = 3;
    const interview = {
      id: randomUUID(),
      resumeCode: resume.code,
      resumeName: resume.name,
      difficulty,
      score: null,
      questions: generateQuestions(resume.name),
      createdAt: Date.now(),
    };
    const interviews = readInterviews();
    interviews.unshift(interview);
    writeInterviews(interviews);
    sendJson(res, 200, { ok: true, interview });
  };

  const jobsHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'GET') {
      res.statusCode = 405;
      res.setHeader('allow', 'GET');
      res.end();
      return;
    }
    sendJson(res, 200, { ok: true, jobs: readJobs() });
  };

  const applyHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('allow', 'POST');
      res.end();
      return;
    }
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : 'invalid body' });
      return;
    }
    const jobIds = (body !== null && typeof body === 'object' && Array.isArray(body.jobIds) ? body.jobIds : [])
      .filter((id) => typeof id === 'string' && id !== '');
    if (jobIds.length === 0) {
      sendJson(res, 400, { ok: false, error: '缺少岗位 ID' });
      return;
    }
    sendJson(res, 200, { ok: true, jobs: applyJobs(jobIds) });
  };

  const settingsHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'GET') {
      res.statusCode = 405;
      res.setHeader('allow', 'GET');
      res.end();
      return;
    }
    sendJson(res, 200, { ok: true, settings: readSettings() });
  };

  const settingsSaveHandler = async (req, res) => {
    if (rejected(req, res)) return;
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('allow', 'POST');
      res.end();
      return;
    }
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch (error) {
      sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : 'invalid body' });
      return;
    }
    if (body === null || typeof body !== 'object') {
      sendJson(res, 400, { ok: false, error: 'body must be a JSON object' });
      return;
    }
    const a = body.autoScreen !== null && typeof body.autoScreen === 'object' ? body.autoScreen : {};
    const settings = {
      autoScreen: {
        enabled: a.enabled === true,
        startHour: typeof a.startHour === 'number' ? Math.max(0, Math.min(23, Math.floor(a.startHour))) : 9,
        endHour: typeof a.endHour === 'number' ? Math.max(0, Math.min(24, Math.floor(a.endHour))) : 18,
        intervalMinutes: typeof a.intervalMinutes === 'number' ? Math.max(1, Math.floor(a.intervalMinutes)) : 30,
      },
    };
    writeSettings(settings);
    sendJson(res, 200, { ok: true, settings });
  };

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: ROUTE_PATH, handler }),
    `interview-assistant: POST ${ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: RESUMES_ROUTE_PATH, handler: resumesHandler }),
    `interview-assistant: GET ${RESUMES_ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: CREATE_ROUTE_PATH, handler: createHandler }),
    `interview-assistant: POST ${CREATE_ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: RESUMES_SET_DEFAULT_ROUTE_PATH, handler: setDefaultHandler }),
    `interview-assistant: POST ${RESUMES_SET_DEFAULT_ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: INTERVIEWS_ROUTE_PATH, handler: interviewsHandler }),
    `interview-assistant: GET ${INTERVIEWS_ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: INTERVIEWS_GENERATE_ROUTE_PATH, handler: generateHandler }),
    `interview-assistant: POST ${INTERVIEWS_GENERATE_ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: JOBS_ROUTE_PATH, handler: jobsHandler }),
    `interview-assistant: GET ${JOBS_ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: JOBS_APPLY_ROUTE_PATH, handler: applyHandler }),
    `interview-assistant: POST ${JOBS_APPLY_ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: SETTINGS_ROUTE_PATH, handler: settingsHandler }),
    `interview-assistant: GET ${SETTINGS_ROUTE_PATH}`,
  );

  ctx.effect(
    () => ctx.webServer.register({ kind: 'exact', path: SETTINGS_SAVE_ROUTE_PATH, handler: settingsSaveHandler }),
    `interview-assistant: POST ${SETTINGS_SAVE_ROUTE_PATH}`,
  );

  ctx.effect(() => {
    let timer;
    const schedule = () => {
      const settings = readSettings().autoScreen;
      const next = nextScreenRun(settings, Date.now());
      if (next === null) {
        timer = setTimeout(schedule, 30000);
      } else {
        timer = setTimeout(async () => {
          try {
            screenJobs();
          } catch {
            /* 保留旧数据 */
          }
          schedule();
        }, Math.max(1000, next - Date.now()));
      }
      if (typeof timer.unref === 'function') timer.unref();
    };
    schedule();
    return () => clearTimeout(timer);
  }, 'interview-assistant: auto screen timer');
}
