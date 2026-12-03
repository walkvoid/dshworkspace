window.__ModuleLoader__.load({
  id: '@local/interview-assistant',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    /** Tab-type kind the right sidebar dispatches by. */
    const KIND = 'interview-assistant';
    /** This implementation's identity in the tab system; also the body/title slot key. */
    const TYPE_ID = '@local/interview-assistant';
    /** The left-sidebar panel id; addresses both the nav row and the `main` panel. */
    const PANEL_ID = 'interview-assistant';
    /** Copy namespace. */
    const NS = 'interview-assistant';
    /** Host route that receives resume-update requests and wakes the Agent. */
    const ROUTE = '/interview-assistant/resume-update';
    /** Host route that serves the résumé list. */
    const RESUMES_ROUTE = '/interview-assistant/resumes';
    /** Host route that starts a from-scratch résumé. */
    const CREATE_ROUTE = '/interview-assistant/resume-create';
    /** Host route that marks one résumé as default. */
    const RESUMES_SET_DEFAULT_ROUTE = '/interview-assistant/resumes/set-default';
    /** Host route serving the interview list. */
    const INTERVIEWS_ROUTE = '/interview-assistant/interviews';
    /** Host route generating a question set for one résumé. */
    const INTERVIEWS_GENERATE_ROUTE = '/interview-assistant/interviews/generate';
    /** Host route serving the job board. */
    const JOBS_ROUTE = '/interview-assistant/jobs';
    /** Host route applying to one or more jobs. */
    const JOBS_APPLY_ROUTE = '/interview-assistant/jobs/apply';
    /** Host route serving the settings document. */
    const SETTINGS_ROUTE = '/interview-assistant/settings';
    /** Host route saving the settings document. */
    const SETTINGS_SAVE_ROUTE = '/interview-assistant/settings/save';
    /** Host route converting natural language to a cron expression. */
    const SETTINGS_PARSE_ROUTE = '/interview-assistant/settings/parse';
    /** Host route serving the knowledge-review content. */
    const KNOWLEDGE_ROUTE = '/interview-assistant/knowledge';
    /** Host route syncing .data to Tencent COS via the Agent. */
    const COS_SYNC_ROUTE = '/interview-assistant/cos-sync';
    /** Host route validating the COS connection config. */
    const COS_TEST_ROUTE = '/interview-assistant/cos-test';

    const zh = {
      'tab.title': '面试助手',
      'panel.label': '面试助手',
      'page.subtitle': '一站式面试准备，覆盖求职全流程：简历 → 知识 → 模拟 → 投递 → 复盘',
      'guide.title': '面试助手',
      'guide.description': '五大模块 · 求职全流程',
      'mod.step': '第 {n} 步',
      'placeholder.title': '功能开发中',
      'placeholder.hint': '该模块将在后续版本实现，当前先搭建好页面框架与五个标签页。',
      'mod.resume.title': '简历准备',
      'mod.resume.desc': '上传简历，按目标岗位定制与优化，突出匹配点。',
      'mod.knowledge.title': '知识回顾',
      'mod.knowledge.desc': '按岗位或技术栈回顾知识点，查漏补缺。',
      'knowledge.back': '返回',
      'knowledge.toc': '目录',
      'knowledge.loading': '正在加载知识库…',
      'knowledge.error': '知识库加载失败',
      'mod.mock.title': '模拟面试',
      'mod.mock.desc': 'AI 出题、追问，并对你的回答给出评估与建议。',
      'mod.apply.title': '简历投递',
      'mod.apply.desc': '整理投递进度，记录岗位、渠道与状态。',
      'mod.review.title': '面试复盘',
      'mod.review.desc': '复盘每场面试，沉淀问题清单与改进点。',
      'resume.update.title': '简历更新',
      'resume.update.subtitle': '上传老简历，按目标岗位更新：AI 读取项目文件夹、识别技术架构与你负责的模块，尽量保持原简历格式。',
      'resume.update.company': '目标公司名称',
      'resume.update.company.placeholder': '例如：字节跳动',
      'resume.update.years': '入职年限',
      'resume.update.years.placeholder': '例如：5 年',
      'resume.update.projects': '需要更新的项目',
      'resume.update.projects.placeholder': '例如：订单系统、会员中心（可选）',
      'resume.update.dirs': '项目文件夹地址（每行一个，可选）',
      'resume.update.dirs.placeholder': '例如：D:\\code\\order-service',
      'resume.update.resume': '老简历文件',
      'resume.update.resume.choose': '选择文件',
      'resume.update.resume.or': '或直接填写简历文件路径（二选一）',
      'resume.update.resume.path.placeholder': '例如：D:\\resume\\我的简历.docx',
      'resume.update.resume.chosen': '已选择：{name}',
      'resume.update.mode': '更新模式',
      'resume.update.mode.oneshot': '一次性：信息一次给全，直接更新，不打扰',
      'resume.update.mode.interactive': '交互式：边写边问，AI 会向你要缺少的信息',
      'resume.update.submit': '开始更新',
      'resume.update.submitting': '提交中…',
      'resume.update.done': '已提交，Agent 将在对话中开始处理，请切到对话查看进度。',
      'resume.update.error': '提交失败',
      'resume.update.required': '请填写目标公司名称，并提供简历（上传文件或填写路径）。',
      'resume.back': '返回',
      'resume.update.card': '上传老简历，按目标岗位更新；支持一次性或边写边问',
      'resume.list.title': '我的简历',
      'resume.list.empty': '还没有简历，点下方「简历更新」上传并生成一份。',
      'resume.list.loading': '正在加载简历…',
      'resume.list.error': '简历列表加载失败',
      'resume.list.col.code': '编号',
      'resume.list.col.name': '简历名称',
      'resume.list.col.apply': '投递',
      'resume.list.col.interview': '面试',
      'resume.list.col.actions': '操作',
      'resume.list.preview': '预览',
      'resume.list.history': '历史版本',
      'resume.list.todo': '预览与历史版本功能将在后续实现',
      'resume.create.card': '没有老简历，从零开始写一份',
      'resume.create.title': '新增简历',
      'resume.create.subtitle': '从零开始写一份简历：告诉 AI 目标岗位与你的背景，它来生成。',
      'resume.create.position': '目标岗位',
      'resume.create.position.placeholder': '例如：Java 后端工程师',
      'resume.create.years': '工作年限',
      'resume.create.years.placeholder': '例如：3 年',
      'resume.create.background': '个人背景 / 经历 / 技能',
      'resume.create.background.placeholder': '例如：3 年后端开发，熟悉 Java、Spring、MySQL…',
      'resume.create.dirs': '项目文件夹地址（每行一个，可选）',
      'resume.create.dirs.placeholder': '例如：D:\\code\\order-service',
      'resume.create.mode': '写作模式',
      'resume.create.mode.oneshot': '一次性：信息一次给全，直接生成，不打扰',
      'resume.create.mode.interactive': '交互式：边写边问，AI 会向你要缺少的信息',
      'resume.create.submit': '开始生成',
      'resume.create.submitting': '提交中…',
      'resume.create.done': '已提交，Agent 将在对话中开始撰写。',
      'resume.create.error': '提交失败',
      'resume.create.required': '请填写目标岗位',
      'resume.default': '默认',
      'resume.setDefault': '设为默认',
      'resume.setDefault.done': '已设为默认',
      'mock.title': '模拟面试',
      'mock.empty': '还没有面试题，点右上角「生成」为简历生成一份。',
      'mock.loading': '正在加载面试题…',
      'mock.error': '面试题列表加载失败',
      'mock.col.index': '序号',
      'mock.col.resume': '关联简历',
      'mock.col.difficulty': '难度',
      'mock.col.score': '面试评分',
      'mock.col.actions': '操作',
      'mock.preview': '预览',
      'mock.voice': '语音面试',
      'mock.generate': '生成',
      'mock.generate.title': '生成面试题',
      'mock.generate.pick': '选择简历',
      'mock.generate.confirm': '生成',
      'mock.generate.cancel': '取消',
      'mock.generate.empty': '还没有简历，请先在「简历准备」里创建。',
      'mock.generate.done': '已生成一份面试题',
      'mock.generate.error': '生成失败',
      'mock.score.none': '未评分',
      'mock.todo': '该功能将在后续实现',
      'job.title': '招聘列表',
      'job.empty': '暂无招聘岗位',
      'job.loading': '正在加载招聘信息…',
      'job.error': '招聘列表加载失败',
      'job.col.index': '序号',
      'job.col.company': '公司名称',
      'job.col.size': '公司人数',
      'job.col.position': '招聘岗位',
      'job.col.years': '要求年限',
      'job.col.salary': '薪资',
      'job.col.district': '公司地址',
      'job.col.actions': '操作',
      'job.detail': '详情',
      'job.apply': '投递',
      'job.applied': '已投递',
      'job.filter': '岗位筛选',
      'job.filter.all': '全部岗位',
      'job.batch': '批量投递',
      'job.batch.title': '批量投递',
      'job.batch.pick': '勾选要投递的岗位',
      'job.batch.selectAll': '全选',
      'job.batch.confirm': '投递所选',
      'job.batch.cancel': '取消',
      'job.batch.empty': '没有可投递的岗位',
      'job.detail.title': '岗位详情',
      'job.detail.close': '关闭',
      'job.detail.company': '公司',
      'job.detail.position': '岗位',
      'job.detail.years': '要求年限',
      'job.detail.salary': '薪资',
      'job.detail.district': '地址',
      'job.detail.description': '岗位描述',
      'job.apply.done': '已投递',
      'job.col.status': '状态',
      'job.col.filteredAt': '筛选时间',
      'job.col.appliedAt': '投递时间',
      'job.status.pending': '未投递',
      'job.status.applied': '已投递',
      'job.status.rejected': '已被拒',
      'job.status.success': '成功',
      'settings.title': '设置',
      'settings.subtitle': '定时筛选简历：按配置的时段与间隔，自动把匹配岗位筛选进简历投递列表。',
      'settings.auto.enable': '启用定时筛选简历',
      'settings.auto.start': '开始时间（小时，0–23）',
      'settings.auto.end': '结束时间（小时，0–24）',
      'settings.auto.interval': '间隔（分钟）',
      'settings.save': '保存',
      'settings.saving': '保存中…',
      'settings.saved': '已保存',
      'settings.error': '保存失败',
      'settings.hint': '例如：每天 9–18 点，每 30 分钟执行一次',
      'mod.settings.title': '设置',
      'settings.auto.label': '定时开启简历筛选：',
      'settings.edit': '编辑',
      'settings.auto.placeholder': '每天 9–18 点执行，半小时执行一次',
      'settings.convert': '转换并保存',
      'settings.parsing': '转换中…',
      'settings.convert.done': '已转换并保存',
      'settings.cron.hint': '已转换为 cron 表达式，定时筛选将按该表达式执行',
      'settings.cos.title': '同步数据到腾讯 COS',
      'settings.cos.region.label': 'Region（地域）',
      'settings.cos.bucket.label': 'Bucket（存储桶）',
      'settings.cos.secretId.label': 'SecretId',
      'settings.cos.secretKey.label': 'SecretKey',
      'settings.cos.region.placeholder': 'ap-guangzhou',
      'settings.cos.bucket.placeholder': 'agent-cos-1308073715',
      'settings.cos.secretId.placeholder': 'AKID…',
      'settings.cos.secretKey.placeholder': 'SecretKey',
      'settings.cos.sync': '同步到 COS',
      'settings.cos.done': '已提交同步任务，Agent 将在对话中执行',
      'settings.cos.test': '测试连接',
      'settings.cos.test.ok': '配置完整',
      'settings.cos.auto.enable': '定时同步数据',
      'settings.cos.auto.placeholder': '每天 9 点同步一次',
      'settings.auto.edit': '编辑时间描述',
      'settings.auto.confirm': '确认并转换',
      'settings.auto.empty': '请输入时间描述',
      'settings.auto.cronEmpty': '待转换',
      'settings.confirm': '确认',
    };

    const en = {
      'tab.title': 'Interview Assistant',
      'panel.label': 'Interview Assistant',
      'page.subtitle': 'One-stop interview prep across the full job-hunt flow: résumé → knowledge → mock → apply → review',
      'guide.title': 'Interview Assistant',
      'guide.description': 'Five modules · full job-hunt flow',
      'mod.step': 'Step {n}',
      'placeholder.title': 'Coming soon',
      'placeholder.hint': 'This module ships in a later version; the page skeleton and five tabs are in place first.',
      'mod.resume.title': 'Resume',
      'mod.resume.desc': 'Upload your résumé, tailor it to the target role, and surface what matches.',
      'mod.knowledge.title': 'Knowledge',
      'mod.knowledge.desc': 'Review concepts by role or stack and close the gaps.',
      'knowledge.back': 'Back',
      'knowledge.toc': 'Contents',
      'knowledge.loading': 'Loading knowledge…',
      'knowledge.error': 'Failed to load knowledge',
      'mod.mock.title': 'Mock interview',
      'mod.mock.desc': 'AI asks, follows up, and scores your answers with feedback.',
      'mod.apply.title': 'Applications',
      'mod.apply.desc': 'Track applications, roles, channels, and status.',
      'mod.review.title': 'Review',
      'mod.review.desc': 'Review each interview and capture improvements.',
      'resume.update.title': 'Update résumé',
      'resume.update.subtitle': 'Upload your old résumé and tailor it to a target role: the AI scans project folders, detects the stack and your modules, and keeps the original format.',
      'resume.update.company': 'Target company',
      'resume.update.company.placeholder': 'e.g. ByteDance',
      'resume.update.years': 'Years of experience',
      'resume.update.years.placeholder': 'e.g. 5 years',
      'resume.update.projects': 'Projects to update',
      'resume.update.projects.placeholder': 'e.g. order service, membership (optional)',
      'resume.update.dirs': 'Project folder paths (one per line, optional)',
      'resume.update.dirs.placeholder': 'e.g. D:\\code\\order-service',
      'resume.update.resume': 'Old résumé',
      'resume.update.resume.choose': 'Choose file',
      'resume.update.resume.or': 'or type a résumé file path (either one)',
      'resume.update.resume.path.placeholder': 'e.g. D:\\resume\\resume.docx',
      'resume.update.resume.chosen': 'Chosen: {name}',
      'resume.update.mode': 'Mode',
      'resume.update.mode.oneshot': 'One-shot: provide everything now and update without interruption',
      'resume.update.mode.interactive': 'Interactive: the AI asks for missing info as it writes',
      'resume.update.submit': 'Start update',
      'resume.update.submitting': 'Submitting…',
      'resume.update.done': 'Submitted — the Agent will start in the conversation.',
      'resume.update.error': 'Submission failed',
      'resume.update.required': 'Enter a target company and provide a résumé (file or path).',
      'resume.back': 'Back',
      'resume.update.card': 'Upload a résumé and tailor it to a target role; one-shot or interactive',
      'resume.list.title': 'My résumés',
      'resume.list.empty': 'No résumés yet — use “Update résumé” below to upload and create one.',
      'resume.list.loading': 'Loading résumés…',
      'resume.list.error': 'Failed to load résumés',
      'resume.list.col.code': 'Code',
      'resume.list.col.name': 'Name',
      'resume.list.col.apply': 'Apps',
      'resume.list.col.interview': 'Interviews',
      'resume.list.col.actions': 'Actions',
      'resume.list.preview': 'Preview',
      'resume.list.history': 'History',
      'resume.list.todo': 'Preview and history arrive in a later version',
      'resume.create.card': 'Write a new résumé from scratch',
      'resume.create.title': 'New résumé',
      'resume.create.subtitle': 'Write a résumé from scratch: tell the AI the target role and your background.',
      'resume.create.position': 'Target role',
      'resume.create.position.placeholder': 'e.g. Java backend engineer',
      'resume.create.years': 'Years of experience',
      'resume.create.years.placeholder': 'e.g. 3 years',
      'resume.create.background': 'Background / experience / skills',
      'resume.create.background.placeholder': 'e.g. 3 years backend, Java, Spring, MySQL…',
      'resume.create.dirs': 'Project folder paths (one per line, optional)',
      'resume.create.dirs.placeholder': 'e.g. D:\\code\\order-service',
      'resume.create.mode': 'Mode',
      'resume.create.mode.oneshot': 'One-shot: generate now without interruption',
      'resume.create.mode.interactive': 'Interactive: the AI asks for missing info as it writes',
      'resume.create.submit': 'Start writing',
      'resume.create.submitting': 'Submitting…',
      'resume.create.done': 'Submitted — the Agent will start writing in the conversation.',
      'resume.create.error': 'Submission failed',
      'resume.create.required': 'Enter a target role',
      'resume.default': 'Default',
      'resume.setDefault': 'Set default',
      'resume.setDefault.done': 'Set as default',
      'mock.title': 'Mock interview',
      'mock.empty': 'No question sets yet — click “Generate” to create one for a résumé.',
      'mock.loading': 'Loading question sets…',
      'mock.error': 'Failed to load question sets',
      'mock.col.index': '#',
      'mock.col.resume': 'Résumé',
      'mock.col.difficulty': 'Difficulty',
      'mock.col.score': 'Score',
      'mock.col.actions': 'Actions',
      'mock.preview': 'Preview',
      'mock.voice': 'Voice interview',
      'mock.generate': 'Generate',
      'mock.generate.title': 'Generate questions',
      'mock.generate.pick': 'Choose a résumé',
      'mock.generate.confirm': 'Generate',
      'mock.generate.cancel': 'Cancel',
      'mock.generate.empty': 'No résumés yet — create one in Résumé first.',
      'mock.generate.done': 'Question set generated',
      'mock.generate.error': 'Generation failed',
      'mock.score.none': 'Not scored',
      'mock.todo': 'Coming soon',
      'job.title': 'Job board',
      'job.empty': 'No jobs',
      'job.loading': 'Loading jobs…',
      'job.error': 'Failed to load jobs',
      'job.col.index': '#',
      'job.col.company': 'Company',
      'job.col.size': 'Size',
      'job.col.position': 'Role',
      'job.col.years': 'Experience',
      'job.col.salary': 'Salary',
      'job.col.district': 'District',
      'job.col.actions': 'Actions',
      'job.detail': 'Detail',
      'job.apply': 'Apply',
      'job.applied': 'Applied',
      'job.filter': 'Filter',
      'job.filter.all': 'All roles',
      'job.batch': 'Batch apply',
      'job.batch.title': 'Batch apply',
      'job.batch.pick': 'Select roles to apply',
      'job.batch.selectAll': 'Select all',
      'job.batch.confirm': 'Apply selected',
      'job.batch.cancel': 'Cancel',
      'job.batch.empty': 'No roles to apply',
      'job.detail.title': 'Job detail',
      'job.detail.close': 'Close',
      'job.detail.company': 'Company',
      'job.detail.position': 'Role',
      'job.detail.years': 'Experience',
      'job.detail.salary': 'Salary',
      'job.detail.district': 'District',
      'job.detail.description': 'Description',
      'job.apply.done': 'Applied',
      'job.col.status': 'Status',
      'job.col.filteredAt': 'Screened',
      'job.col.appliedAt': 'Applied',
      'job.status.pending': 'Pending',
      'job.status.applied': 'Applied',
      'job.status.rejected': 'Rejected',
      'job.status.success': 'Success',
      'settings.title': 'Settings',
      'settings.subtitle': 'Scheduled résumé screening: scan matching jobs into the job board on a schedule.',
      'settings.auto.enable': 'Enable scheduled screening',
      'settings.auto.start': 'Start hour (0–23)',
      'settings.auto.end': 'End hour (0–24)',
      'settings.auto.interval': 'Interval (minutes)',
      'settings.save': 'Save',
      'settings.saving': 'Saving…',
      'settings.saved': 'Saved',
      'settings.error': 'Save failed',
      'settings.hint': 'e.g. every day 9–18, every 30 minutes',
      'mod.settings.title': 'Settings',
      'settings.auto.label': 'Auto screening:',
      'settings.edit': 'Edit',
      'settings.auto.placeholder': 'every day 9–18, every 30 minutes',
      'settings.convert': 'Convert & save',
      'settings.parsing': 'Converting…',
      'settings.convert.done': 'Converted & saved',
      'settings.cron.hint': 'Converted to a cron expression; screening runs on it',
      'settings.cos.title': 'Sync to Tencent COS',
      'settings.cos.region.label': 'Region',
      'settings.cos.bucket.label': 'Bucket',
      'settings.cos.secretId.label': 'SecretId',
      'settings.cos.secretKey.label': 'SecretKey',
      'settings.cos.region.placeholder': 'ap-guangzhou',
      'settings.cos.bucket.placeholder': 'agent-cos-1308073715',
      'settings.cos.secretId.placeholder': 'AKID…',
      'settings.cos.secretKey.placeholder': 'SecretKey',
      'settings.cos.sync': 'Sync to COS',
      'settings.cos.done': 'Sync submitted — the Agent will run it in the conversation',
      'settings.cos.test': 'Test connection',
      'settings.cos.test.ok': 'Config complete',
      'settings.cos.auto.enable': 'Scheduled sync',
      'settings.cos.auto.placeholder': 'sync at 9 every day',
      'settings.auto.edit': 'Edit time description',
      'settings.auto.confirm': 'Confirm and convert',
      'settings.auto.empty': 'Enter a time description',
      'settings.auto.cronEmpty': 'Not converted',
      'settings.confirm': 'Confirm',
    };

    /** App glyph: a briefcase, used by the tab chip, guide card, panel icon and empty state. */
    function AppGlyph({ size = 16, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('rect', { x: 2.5, y: 5, width: 11, height: 8, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', {
          d: 'M6 5V3.5A1.5 1.5 0 0 1 7.5 2h1A1.5 1.5 0 0 1 10 3.5V5',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinejoin: 'round',
        }),
        h('path', { d: 'M2.5 8h11', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
      );
    }

    /** Resume module glyph: a document. */
    function DocGlyph({ size = 16, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('path', { d: 'M4 2h5l3 3v9H4z', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' }),
        h('path', { d: 'M9 2v3h3', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' }),
        h('path', { d: 'M6 9h4M6 11.5h4', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
      );
    }

    /** Knowledge module glyph: a book. */
    function BookGlyph({ size = 16, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('path', {
          d: 'M2.5 3.5A1.5 1.5 0 0 1 4 2h8a1.5 1.5 0 0 1 1.5 1.5V13A1.5 1.5 0 0 1 12 14.5H4A1.5 1.5 0 0 1 2.5 13z',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinejoin: 'round',
        }),
        h('path', { d: 'M2.5 5.5h11', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
      );
    }

    /** Mock interview module glyph: a speech bubble. */
    function ChatGlyph({ size = 16, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('rect', { x: 1.5, y: 2.5, width: 13, height: 9, rx: 2, stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', { d: 'M4.5 13.5 5.5 11.5h7', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M5 6h6M5 8.5h4', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
      );
    }

    /** Applications module glyph: a paper plane. */
    function SendGlyph({ size = 16, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('path', {
          d: 'M13.5 2.5 2 7l4.5 1.5L9 13z',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinejoin: 'round',
          strokeLinecap: 'round',
        }),
        h('path', { d: 'M6.5 8.5 13.5 2.5', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
      );
    }

    /** Review module glyph: a clipboard. */
    function ClipboardGlyph({ size = 16, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('rect', { x: 4, y: 2.5, width: 8, height: 11, rx: 1.5, stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', { d: 'M6 1.5h4v2H6z', stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round' }),
        h('path', { d: 'M6.5 7h3M6.5 9.5h3', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
      );
    }

    /** Right chevron for card affordances. */
    function ChevronGlyph({ size = 14, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('path', { d: 'M6 3.5 10.5 8 6 12.5', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    /** Left arrow for the detail back button. */
    function BackGlyph({ size = 12, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('path', { d: 'M10.5 3.5 6 8l4.5 4.5', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    /** Plus glyph for the new-résumé card. */
    function PlusGlyph({ size = 14, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('path', { d: 'M8 3v10M3 8h10', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' }),
      );
    }

    /** Pencil glyph: enter the natural-language schedule editor. */
    function PencilGlyph({ size = 14, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('path', {
          d: 'M2.6 13.4l.8-2.9 7.1-7.1a1.5 1.5 0 0 1 2.1 2.1l-7.1 7.1-2.9.8z',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinejoin: 'round',
        }),
        h('path', { d: 'M9.5 4.7l1.8 1.8', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round' }),
      );
    }

    /** Check glyph: confirm the natural-language input and convert it. */
    function CheckGlyph({ size = 14, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('path', {
          d: 'M3 8.4l3.2 3.2L13 5.2',
          stroke: 'currentColor',
          strokeWidth: 1.4,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      );
    }

    /** Mask a secret showing its first and last few characters. */
    function maskSecret(value) {
      if (typeof value !== 'string' || value === '') return value;
      if (value.length <= 8) return '••••••';
      return `${value.slice(0, 4)}••••${value.slice(-4)}`;
    }

    /** One bordered input that stays read-only until its pencil icon is clicked; the check icon confirms. */
    function IconInput({ t, label, type, value, placeholder, onChange, onConfirm, busy, mask }) {
      const [editing, setEditing] = React.useState(false);
      const ref = React.useRef(null);

      React.useEffect(() => {
        if (editing && ref.current) ref.current.focus();
      }, [editing]);

      const startEditing = () => {
        if (busy) return;
        if (value === '' && placeholder) onChange(placeholder);
        setEditing(true);
      };

      const confirm = async () => {
        if (busy) return;
        const ok = typeof onConfirm === 'function' ? await onConfirm() : true;
        if (ok !== false) setEditing(false);
      };

      return h(
        'div',
        { className: `ia-icon-input${editing ? ' is-editing' : ''}` },
        label ? h('span', { className: 'ia-icon-input-label' }, label) : null,
        h('input', {
          ref,
          className: 'ia-input ia-icon-input-control',
          type: mask ? 'text' : type || 'text',
          value: mask && !editing ? maskSecret(value) : value,
          placeholder,
          readOnly: !editing,
          onChange: (e) => onChange(e.target.value),
          onKeyDown: (e) => {
            if (editing && e.key === 'Enter') {
              e.preventDefault();
              void confirm();
            }
          },
        }),
        h(
          'button',
          {
            type: 'button',
            className: `ia-icon-button${editing ? ' is-active' : ''}`,
            title: t('settings.edit'),
            'aria-label': t('settings.edit'),
            disabled: busy,
            onClick: startEditing,
          },
          h(PencilGlyph, { size: 14 }),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'ia-icon-button',
            title: t('settings.confirm'),
            'aria-label': t('settings.confirm'),
            disabled: busy || !editing,
            onClick: () => {
              void confirm();
            },
          },
          h(CheckGlyph, { size: 14 }),
        ),
      );
    }

    /** 1–5 star difficulty. */
    function Stars({ level }) {
      const filled = Math.max(0, Math.min(5, typeof level === 'number' ? Math.round(level) : 0));
      return h(
        'span',
        { className: 'ia-stars', 'aria-label': `${filled}/5` },
        Array.from({ length: 5 }, (_, i) =>
          h('span', { key: i, className: `ia-star${i < filled ? ' is-on' : ''}` }, i < filled ? '★' : '☆'),
        ),
      );
    }

    /** Gear glyph for the settings tab. */
    function SettingsGlyph({ size = 16, className }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true', className },
        h('circle', { cx: 8, cy: 8, r: 2, stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', {
          d: 'M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinecap: 'round',
        }),
      );
    }

    /** Format an epoch timestamp as MM-DD HH:mm, or an em dash. */
    function formatDateTime(ts) {
      if (typeof ts !== 'number' || !Number.isFinite(ts)) return '—';
      const d = new Date(ts);
      if (Number.isNaN(d.getTime())) return '—';
      const p = (n) => String(n).padStart(2, '0');
      return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
    }

    /** Map a stored status value to its locale key. */
    const STATUS_LOCALE = {
      '未投递': 'job.status.pending',
      '已投递': 'job.status.applied',
      '已被拒': 'job.status.rejected',
      '成功': 'job.status.success',
    };

    /** Tone class for a status badge. */
    function statusClass(status) {
      return { '未投递': 'is-pending', '已投递': 'is-applied', '已被拒': 'is-rejected', '成功': 'is-success' }[status] ?? 'is-pending';
    }

    /** The six modules in flow order; `id` also selects the locale keys. */
    const MODULES = [
      { id: 'resume', glyph: DocGlyph },
      { id: 'knowledge', glyph: BookGlyph },
      { id: 'mock', glyph: ChatGlyph },
      { id: 'apply', glyph: SendGlyph },
      { id: 'review', glyph: ClipboardGlyph },
      { id: 'settings', glyph: SettingsGlyph },
    ];

    /** One sub-tab strip shared by the compact tab body and the full-width page. */
    function SubTabs({ tabs, active, onSelect, variant, label }) {
      const isPage = variant === 'page';
      return h(
        'div',
        { className: isPage ? 'ia-page-tabs' : 'ia-subtabs', role: 'tablist', 'aria-label': label },
        tabs.map((tab) =>
          h(
            'button',
            {
              key: tab.id,
              type: 'button',
              role: 'tab',
              'aria-selected': tab.id === active ? 'true' : 'false',
              className: `${isPage ? 'ia-page-tab' : 'ia-subtab'}${tab.id === active ? ' is-active' : ''}`,
              onClick: () => onSelect(tab.id),
            },
            tab.label,
          ),
        ),
      );
    }

    /** Placeholder pane for one module, until the module ships. */
    function ModulePlaceholder({ module, index, t }) {
      return h(
        'div',
        { className: 'ia-module' },
        h(
          'header',
          { className: 'ia-module-head' },
          h('span', { className: 'ia-module-icon', 'aria-hidden': 'true' }, h(module.glyph, { size: 20 })),
          h(
            'div',
            { className: 'ia-module-titlewrap' },
            h('h2', { className: 'ia-module-title' }, t(`mod.${module.id}.title`)),
            h('p', { className: 'ia-module-desc' }, t(`mod.${module.id}.desc`)),
          ),
          h('span', { className: 'ia-module-step' }, t('mod.step', { n: index + 1 })),
        ),
        h(
          'div',
          { className: 'ia-placeholder' },
          h(AppGlyph, { size: 36, className: 'ia-placeholder-glyph' }),
          h('div', { className: 'ia-placeholder-title' }, t('placeholder.title')),
          h('div', { className: 'ia-placeholder-hint' }, t('placeholder.hint')),
        ),
      );
    }

    /** Resume-update form in the 简历准备 module: collects facts and hands off to the Agent. */
    function ResumeUpdateForm({ sessionId, t }) {
      const [company, setCompany] = React.useState('');
      const [years, setYears] = React.useState('');
      const [projects, setProjects] = React.useState('');
      const [projectDirs, setProjectDirs] = React.useState('');
      const [resumePath, setResumePath] = React.useState('');
      const [resumeName, setResumeName] = React.useState('');
      const [resumeBase64, setResumeBase64] = React.useState('');
      const [mode, setMode] = React.useState('interactive');
      const [status, setStatus] = React.useState('idle');
      const [error, setError] = React.useState('');

      const onFile = (event) => {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = String(reader.result ?? '');
          const comma = dataUrl.indexOf(',');
          setResumeBase64(comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl);
          setResumeName(file.name);
        };
        reader.onerror = () => {
          setStatus('error');
          setError(t('resume.update.error'));
        };
        reader.readAsDataURL(file);
      };

      const submit = async () => {
        if (company.trim() === '' || (resumeBase64 === '' && resumePath.trim() === '')) {
          setStatus('error');
          setError(t('resume.update.required'));
          return;
        }
        setStatus('submitting');
        setError('');
        try {
          const payload = {
            ...(sessionId ? { sessionId } : {}),
            company: company.trim(),
            years: years.trim(),
            projects: projects.trim(),
            projectDirs,
            mode,
            ...(resumePath.trim() !== '' ? { resumePath: resumePath.trim() } : {}),
            ...(resumeBase64 !== '' ? { resume: { name: resumeName || 'resume', base64: resumeBase64 } } : {}),
          };
          const response = await fetch(ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify(payload),
          });
          const body = await response.json().catch(() => null);
          if (!response.ok || body === null || body.ok !== true) {
            throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
          }
          setStatus('done');
        } catch (err) {
          setStatus('error');
          setError(err instanceof Error ? err.message : String(err));
        }
      };

      const field = (label, control) =>
        h('label', { className: 'ia-field' }, h('span', { className: 'ia-field-label' }, label), control);

      return h(
        'div',
        { className: 'ia-module' },
        h(
          'header',
          { className: 'ia-module-head' },
          h('span', { className: 'ia-module-icon', 'aria-hidden': 'true' }, h(DocGlyph, { size: 20 })),
          h(
            'div',
            { className: 'ia-module-titlewrap' },
            h('h2', { className: 'ia-module-title' }, t('resume.update.title')),
            h('p', { className: 'ia-module-desc' }, t('resume.update.subtitle')),
          ),
        ),
        h(
          'div',
          { className: 'ia-form' },
          field(
            t('resume.update.company'),
            h('input', { className: 'ia-input', value: company, placeholder: t('resume.update.company.placeholder'), onChange: (e) => setCompany(e.target.value) }),
          ),
          field(
            t('resume.update.years'),
            h('input', { className: 'ia-input', value: years, placeholder: t('resume.update.years.placeholder'), onChange: (e) => setYears(e.target.value) }),
          ),
          field(
            t('resume.update.projects'),
            h('textarea', { className: 'ia-textarea', value: projects, placeholder: t('resume.update.projects.placeholder'), rows: 3, onChange: (e) => setProjects(e.target.value) }),
          ),
          field(
            t('resume.update.dirs'),
            h('textarea', { className: 'ia-textarea', value: projectDirs, placeholder: t('resume.update.dirs.placeholder'), rows: 3, onChange: (e) => setProjectDirs(e.target.value) }),
          ),
          h(
            'div',
            { className: 'ia-field' },
            h('span', { className: 'ia-field-label' }, t('resume.update.resume')),
            h(
              'div',
              { className: 'ia-file-row' },
              h(
                'label',
                { className: 'ia-file-button' },
                h('input', { type: 'file', style: { display: 'none' }, onChange: onFile }),
                h('span', null, t('resume.update.resume.choose')),
              ),
              resumeName !== '' ? h('span', { className: 'ia-file-chosen' }, t('resume.update.resume.chosen', { name: resumeName })) : null,
            ),
            h('span', { className: 'ia-field-hint' }, t('resume.update.resume.or')),
            h('input', { className: 'ia-input', value: resumePath, placeholder: t('resume.update.resume.path.placeholder'), onChange: (e) => setResumePath(e.target.value) }),
          ),
          h(
            'div',
            { className: 'ia-field' },
            h('span', { className: 'ia-field-label' }, t('resume.update.mode')),
            h(
              'label',
              { className: 'ia-radio' },
              h('input', { type: 'radio', name: 'ia-resume-mode', checked: mode === 'interactive', onChange: () => setMode('interactive') }),
              h('span', null, t('resume.update.mode.interactive')),
            ),
            h(
              'label',
              { className: 'ia-radio' },
              h('input', { type: 'radio', name: 'ia-resume-mode', checked: mode === 'oneshot', onChange: () => setMode('oneshot') }),
              h('span', null, t('resume.update.mode.oneshot')),
            ),
          ),
          h(
            'div',
            { className: 'ia-form-actions' },
            h(
              'button',
              { type: 'button', className: 'ia-button', onClick: submit, disabled: status === 'submitting' },
              status === 'submitting' ? t('resume.update.submitting') : t('resume.update.submit'),
            ),
          ),
          status === 'done'
            ? h('div', { className: 'ia-form-status is-done' }, t('resume.update.done'))
            : status === 'error'
              ? h('div', { className: 'ia-form-status is-error' }, `${t('resume.update.error')}：${error}`)
              : null,
        ),
      );
    }

    /** Résumé list: 编号 / 名称 / 投递 / 面试 + 预览 & 历史版本 actions. */
    function ResumeList({ t }) {
      const [state, setState] = React.useState({ resumes: [], loading: true, error: null, notice: '' });

      React.useEffect(() => {
        const controller = new AbortController();
        fetch(RESUMES_ROUTE, { signal: controller.signal, headers: { accept: 'application/json' }, cache: 'no-store' })
          .then((response) => response.json().then((body) => ({ response, body })))
          .then(({ response, body }) => {
            if (!response.ok || body === null || body.ok !== true) {
              throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
            }
            setState((prev) => ({ ...prev, resumes: Array.isArray(body.resumes) ? body.resumes : [], loading: false, error: null }));
          })
          .catch((error) => {
            if (error.name === 'AbortError') return;
            setState((prev) => ({ ...prev, loading: false, error: error instanceof Error ? error.message : String(error) }));
          });
        return () => controller.abort();
      }, []);

      const notify = (msg) => setState((prev) => ({ ...prev, notice: msg }));

      const setDefault = async (code) => {
        try {
          const response = await fetch(RESUMES_SET_DEFAULT_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ code }),
          });
          const body = await response.json().catch(() => null);
          if (!response.ok || body === null || body.ok !== true) {
            throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
          }
          setState((prev) => ({ ...prev, resumes: Array.isArray(body.resumes) ? body.resumes : prev.resumes, notice: t('resume.setDefault.done') }));
        } catch (err) {
          setState((prev) => ({ ...prev, notice: err instanceof Error ? err.message : String(err) }));
        }
      };

      const head = h(
        'div',
        { className: 'ia-resume-head' },
        h('span', { className: 'ia-resume-head-title' }, t('resume.list.title')),
        h('span', { className: 'ia-resume-head-count' }, `${state.resumes.length}`),
      );

      const columnRow = h(
        'div',
        { className: 'ia-resume-row ia-resume-row-head' },
        h('span', { className: 'ia-resume-code' }, t('resume.list.col.code')),
        h('span', { className: 'ia-resume-name' }, t('resume.list.col.name')),
        h('span', { className: 'ia-resume-num' }, t('resume.list.col.apply')),
        h('span', { className: 'ia-resume-num' }, t('resume.list.col.interview')),
        h('span', { className: 'ia-resume-actions' }, t('resume.list.col.actions')),
      );

      const rows = state.resumes.map((resume) =>
        h(
          'div',
          { className: 'ia-resume-row', key: resume.code ?? resume.name },
          h('span', { className: 'ia-resume-code' }, resume.code ?? '—'),
          h('span', { className: 'ia-resume-name', title: resume.path ?? '' },
            resume.name ?? '—',
            resume.isDefault === true ? h('span', { className: 'ia-badge' }, t('resume.default')) : null,
          ),
          h('span', { className: 'ia-resume-num' }, String(resume.applyCount ?? 0)),
          h('span', { className: 'ia-resume-num' }, String(resume.interviewCount ?? 0)),
          h(
            'span',
            { className: 'ia-resume-actions' },
            h('button', { type: 'button', className: 'ia-mini-button', onClick: () => notify(t('resume.list.todo')) }, t('resume.list.preview')),
            h('button', { type: 'button', className: 'ia-mini-button', onClick: () => notify(t('resume.list.todo')) }, t('resume.list.history')),
            resume.isDefault === true
              ? null
              : h('button', { type: 'button', className: 'ia-mini-button', onClick: () => setDefault(resume.code) }, t('resume.setDefault')),
          ),
        ),
      );

      const body = state.loading
        ? h('div', { className: 'ia-resume-empty' }, t('resume.list.loading'))
        : state.error !== null
          ? h('div', { className: 'ia-resume-empty' }, `${t('resume.list.error')}：${state.error}`)
          : state.resumes.length === 0
            ? h('div', { className: 'ia-resume-empty' }, t('resume.list.empty'))
            : h('div', { className: 'ia-resume-table' }, columnRow, rows);

      return h('div', { className: 'ia-resume' }, head, body, state.notice !== '' ? h('div', { className: 'ia-form-status' }, state.notice) : null);
    }

    /** New-résumé form: write a résumé from scratch and hand off to the Agent. */
    function ResumeCreateForm({ sessionId, t }) {
      const [position, setPosition] = React.useState('');
      const [years, setYears] = React.useState('');
      const [background, setBackground] = React.useState('');
      const [projectDirs, setProjectDirs] = React.useState('');
      const [mode, setMode] = React.useState('interactive');
      const [status, setStatus] = React.useState('idle');
      const [error, setError] = React.useState('');

      const submit = async () => {
        if (position.trim() === '') {
          setStatus('error');
          setError(t('resume.create.required'));
          return;
        }
        setStatus('submitting');
        setError('');
        try {
          const payload = {
            ...(sessionId ? { sessionId } : {}),
            position: position.trim(),
            years: years.trim(),
            background: background.trim(),
            projectDirs,
            mode,
          };
          const response = await fetch(CREATE_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify(payload),
          });
          const body = await response.json().catch(() => null);
          if (!response.ok || body === null || body.ok !== true) {
            throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
          }
          setStatus('done');
        } catch (err) {
          setStatus('error');
          setError(err instanceof Error ? err.message : String(err));
        }
      };

      const field = (label, control) =>
        h('label', { className: 'ia-field' }, h('span', { className: 'ia-field-label' }, label), control);

      return h(
        'div',
        { className: 'ia-module' },
        h(
          'header',
          { className: 'ia-module-head' },
          h('span', { className: 'ia-module-icon', 'aria-hidden': 'true' }, h(PlusGlyph, { size: 20 })),
          h(
            'div',
            { className: 'ia-module-titlewrap' },
            h('h2', { className: 'ia-module-title' }, t('resume.create.title')),
            h('p', { className: 'ia-module-desc' }, t('resume.create.subtitle')),
          ),
        ),
        h(
          'div',
          { className: 'ia-form' },
          field(
            t('resume.create.position'),
            h('input', { className: 'ia-input', value: position, placeholder: t('resume.create.position.placeholder'), onChange: (e) => setPosition(e.target.value) }),
          ),
          field(
            t('resume.create.years'),
            h('input', { className: 'ia-input', value: years, placeholder: t('resume.create.years.placeholder'), onChange: (e) => setYears(e.target.value) }),
          ),
          field(
            t('resume.create.background'),
            h('textarea', { className: 'ia-textarea', value: background, placeholder: t('resume.create.background.placeholder'), rows: 4, onChange: (e) => setBackground(e.target.value) }),
          ),
          field(
            t('resume.create.dirs'),
            h('textarea', { className: 'ia-textarea', value: projectDirs, placeholder: t('resume.create.dirs.placeholder'), rows: 3, onChange: (e) => setProjectDirs(e.target.value) }),
          ),
          h(
            'div',
            { className: 'ia-field' },
            h('span', { className: 'ia-field-label' }, t('resume.create.mode')),
            h(
              'label',
              { className: 'ia-radio' },
              h('input', { type: 'radio', name: 'ia-resume-create-mode', checked: mode === 'interactive', onChange: () => setMode('interactive') }),
              h('span', null, t('resume.create.mode.interactive')),
            ),
            h(
              'label',
              { className: 'ia-radio' },
              h('input', { type: 'radio', name: 'ia-resume-create-mode', checked: mode === 'oneshot', onChange: () => setMode('oneshot') }),
              h('span', null, t('resume.create.mode.oneshot')),
            ),
          ),
          h(
            'div',
            { className: 'ia-form-actions' },
            h(
              'button',
              { type: 'button', className: 'ia-button', onClick: submit, disabled: status === 'submitting' },
              status === 'submitting' ? t('resume.create.submitting') : t('resume.create.submit'),
            ),
          ),
          status === 'done'
            ? h('div', { className: 'ia-form-status is-done' }, t('resume.create.done'))
            : status === 'error'
              ? h('div', { className: 'ia-form-status is-error' }, `${t('resume.create.error')}：${error}`)
              : null,
        ),
      );
    }

    /** 简历准备 module: a card list of tools; clicking a card opens the tool. */
    function ResumeModule({ sessionId, t }) {
      const [open, setOpen] = React.useState(null);

      if (open === 'update') {
        return h(
          'div',
          { className: 'ia-module' },
          h(
            'button',
            { type: 'button', className: 'ia-back', onClick: () => setOpen(null) },
            h(BackGlyph, { size: 12 }),
            h('span', null, t('resume.back')),
          ),
          h(ResumeUpdateForm, { sessionId, t }),
        );
      }

      if (open === 'create') {
        return h(
          'div',
          { className: 'ia-module' },
          h(
            'button',
            { type: 'button', className: 'ia-back', onClick: () => setOpen(null) },
            h(BackGlyph, { size: 12 }),
            h('span', null, t('resume.back')),
          ),
          h(ResumeCreateForm, { sessionId, t }),
        );
      }

      return h(
        'div',
        { className: 'ia-module' },
        h(ResumeList, { t }),
        h(
          'div',
          { className: 'ia-cards' },
          h(
            'button',
            { type: 'button', className: 'ia-card', onClick: () => setOpen('update') },
            h('span', { className: 'ia-card-icon', 'aria-hidden': 'true' }, h(DocGlyph, { size: 20 })),
            h(
              'span',
              { className: 'ia-card-text' },
              h('span', { className: 'ia-card-title' }, t('resume.update.title')),
              h('span', { className: 'ia-card-desc' }, t('resume.update.card')),
            ),
            h('span', { className: 'ia-card-arrow', 'aria-hidden': 'true' }, h(ChevronGlyph, { size: 14 })),
          ),
          h(
            'button',
            { type: 'button', className: 'ia-card', onClick: () => setOpen('create') },
            h('span', { className: 'ia-card-icon', 'aria-hidden': 'true' }, h(PlusGlyph, { size: 20 })),
            h(
              'span',
              { className: 'ia-card-text' },
              h('span', { className: 'ia-card-title' }, t('resume.create.title')),
              h('span', { className: 'ia-card-desc' }, t('resume.create.card')),
            ),
            h('span', { className: 'ia-card-arrow', 'aria-hidden': 'true' }, h(ChevronGlyph, { size: 14 })),
          ),
        ),
      );
    }

    /** 模拟面试 module: question-set list + a generate dropdown keyed to a résumé. */
    function InterviewList({ t }) {
      const [state, setState] = React.useState({ interviews: [], resumes: [], loading: true, error: null, notice: '' });
      const [genOpen, setGenOpen] = React.useState(false);
      const [selectedCode, setSelectedCode] = React.useState(null);
      const [genBusy, setGenBusy] = React.useState(false);

      React.useEffect(() => {
        const controller = new AbortController();
        const get = (url) =>
          fetch(url, { signal: controller.signal, headers: { accept: 'application/json' }, cache: 'no-store' }).then((r) => r.json().then((b) => ({ r, b })));
        Promise.all([get(INTERVIEWS_ROUTE), get(RESUMES_ROUTE)])
          .then(([iv, rs]) => {
            if (!iv.r.ok || iv.b?.ok !== true || !rs.r.ok || rs.b?.ok !== true) throw new Error('load failed');
            const interviews = Array.isArray(iv.b.interviews) ? iv.b.interviews : [];
            const resumes = Array.isArray(rs.b.resumes) ? rs.b.resumes : [];
            setState((prev) => ({ ...prev, interviews, resumes, loading: false, error: null }));
            setSelectedCode((prev) => prev ?? (resumes.find((r) => r.isDefault === true)?.code ?? resumes[0]?.code ?? null));
          })
          .catch((error) => {
            if (error.name === 'AbortError') return;
            setState((prev) => ({ ...prev, loading: false, error: error instanceof Error ? error.message : String(error) }));
          });
        return () => controller.abort();
      }, []);

      const notify = (msg) => setState((prev) => ({ ...prev, notice: msg }));

      const generate = async () => {
        if (selectedCode == null) return;
        setGenBusy(true);
        try {
          const response = await fetch(INTERVIEWS_GENERATE_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ resumeCode: selectedCode }),
          });
          const body = await response.json().catch(() => null);
          if (!response.ok || body === null || body.ok !== true) {
            throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
          }
          setState((prev) => ({ ...prev, interviews: [body.interview, ...prev.interviews], notice: t('mock.generate.done') }));
          setGenOpen(false);
        } catch (err) {
          setState((prev) => ({ ...prev, notice: err instanceof Error ? err.message : String(err) }));
        } finally {
          setGenBusy(false);
        }
      };

      const head = h(
        'div',
        { className: 'ia-mock-head' },
        h('span', { className: 'ia-mock-head-title' }, t('mock.title')),
        h('button', { type: 'button', className: 'ia-button', onClick: () => setGenOpen((v) => !v) }, t('mock.generate')),
      );

      const dropdown = !genOpen
        ? null
        : h(
            'div',
            { className: 'ia-mock-generate' },
            h('span', { className: 'ia-mock-generate-title' }, t('mock.generate.title')),
            h('span', { className: 'ia-field-hint' }, t('mock.generate.pick')),
            state.resumes.length === 0
              ? h('div', { className: 'ia-resume-empty' }, t('mock.generate.empty'))
              : h(
                  'div',
                  { className: 'ia-mock-generate-list' },
                  state.resumes.map((r) =>
                    h(
                      'label',
                      { className: 'ia-radio', key: r.code },
                      h('input', { type: 'radio', name: 'ia-mock-resume', checked: selectedCode === r.code, onChange: () => setSelectedCode(r.code) }),
                      h('span', null, `${r.name}${r.isDefault === true ? ` · ${t('resume.default')}` : ''}`),
                    ),
                  ),
                ),
            h(
              'div',
              { className: 'ia-form-actions' },
              h('button', { type: 'button', className: 'ia-button', onClick: generate, disabled: genBusy || selectedCode == null }, t('mock.generate.confirm')),
              h('button', { type: 'button', className: 'ia-button is-ghost', onClick: () => setGenOpen(false) }, t('mock.generate.cancel')),
            ),
          );

      const columnRow = h(
        'div',
        { className: 'ia-mock-row ia-mock-row-head' },
        h('span', { className: 'ia-mock-index' }, t('mock.col.index')),
        h('span', { className: 'ia-mock-resume' }, t('mock.col.resume')),
        h('span', { className: 'ia-mock-difficulty' }, t('mock.col.difficulty')),
        h('span', { className: 'ia-mock-score' }, t('mock.col.score')),
        h('span', { className: 'ia-mock-actions' }, t('mock.col.actions')),
      );

      const rows = state.interviews.map((iv, index) =>
        h(
          'div',
          { className: 'ia-mock-row', key: iv.id ?? index },
          h('span', { className: 'ia-mock-index' }, String(index + 1)),
          h('span', { className: 'ia-mock-resume', title: iv.resumeName ?? '' }, iv.resumeName ?? '—'),
          h('span', { className: 'ia-mock-difficulty' }, h(Stars, { level: iv.difficulty })),
          h('span', { className: 'ia-mock-score' }, iv.score == null ? t('mock.score.none') : String(iv.score)),
          h(
            'span',
            { className: 'ia-mock-actions' },
            h('button', { type: 'button', className: 'ia-mini-button', onClick: () => notify(t('mock.todo')) }, t('mock.preview')),
            h('button', { type: 'button', className: 'ia-mini-button', onClick: () => notify(t('mock.todo')) }, t('mock.voice')),
          ),
        ),
      );

      const body = state.loading
        ? h('div', { className: 'ia-resume-empty' }, t('mock.loading'))
        : state.error !== null
          ? h('div', { className: 'ia-resume-empty' }, `${t('mock.error')}：${state.error}`)
          : state.interviews.length === 0
            ? h('div', { className: 'ia-resume-empty' }, t('mock.empty'))
            : h('div', { className: 'ia-mock-table' }, columnRow, rows);

      return h('div', { className: 'ia-mock' }, head, dropdown, body, state.notice !== '' ? h('div', { className: 'ia-form-status' }, state.notice) : null);
    }

    /** 简历投递 module: job board with filter, batch apply, detail and single apply. */
    function JobList({ t }) {
      const [state, setState] = React.useState({ jobs: [], loading: true, error: null, notice: '' });
      const [filter, setFilter] = React.useState(null);
      const [filterOpen, setFilterOpen] = React.useState(false);
      const [batchOpen, setBatchOpen] = React.useState(false);
      const [batchSelected, setBatchSelected] = React.useState(new Set());
      const [batchAll, setBatchAll] = React.useState(false);
      const [detailJob, setDetailJob] = React.useState(null);
      const [busy, setBusy] = React.useState(false);

      React.useEffect(() => {
        const controller = new AbortController();
        fetch(JOBS_ROUTE, { signal: controller.signal, headers: { accept: 'application/json' }, cache: 'no-store' })
          .then((r) => r.json().then((b) => ({ r, b })))
          .then(({ r, b }) => {
            if (!r.ok || b === null || b.ok !== true) throw new Error(b !== null && typeof b.error === 'string' ? b.error : `HTTP ${r.status}`);
            setState((prev) => ({ ...prev, jobs: Array.isArray(b.jobs) ? b.jobs : [], loading: false, error: null }));
          })
          .catch((error) => {
            if (error.name === 'AbortError') return;
            setState((prev) => ({ ...prev, loading: false, error: error instanceof Error ? error.message : String(error) }));
          });
        return () => controller.abort();
      }, []);

      const notify = (msg) => setState((prev) => ({ ...prev, notice: msg }));

      const positions = [...new Set(state.jobs.map((j) => j.position))];
      const filtered = filter === null ? state.jobs : state.jobs.filter((j) => j.position === filter);
      const unapplied = state.jobs.filter((j) => j.appliedAt == null);

      const apply = async (jobIds) => {
        if (jobIds.length === 0) return;
        setBusy(true);
        try {
          const response = await fetch(JOBS_APPLY_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ jobIds }),
          });
          const body = await response.json().catch(() => null);
          if (!response.ok || body === null || body.ok !== true) throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
          setState((prev) => ({ ...prev, jobs: Array.isArray(body.jobs) ? body.jobs : prev.jobs, notice: t('job.apply.done') }));
          setBatchSelected(new Set());
          setBatchAll(false);
          setBatchOpen(false);
        } catch (err) {
          setState((prev) => ({ ...prev, notice: err instanceof Error ? err.message : String(err) }));
        } finally {
          setBusy(false);
        }
      };

      const toggleBatch = (id) => {
        setBatchSelected((prev) => {
          const next = new Set(prev);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return next;
        });
      };

      const toggleAll = () => {
        if (batchAll) {
          setBatchSelected(new Set());
          setBatchAll(false);
        } else {
          setBatchSelected(new Set(unapplied.map((j) => j.id)));
          setBatchAll(true);
        }
      };

      const head = h(
        'div',
        { className: 'ia-job-head' },
        h('span', { className: 'ia-job-head-title' }, t('job.title')),
        h(
          'div',
          { className: 'ia-job-tools' },
          h('button', { type: 'button', className: 'ia-button is-ghost', onClick: () => { setFilterOpen((v) => !v); setBatchOpen(false); } }, t('job.filter')),
          h('button', { type: 'button', className: 'ia-button', onClick: () => { setBatchOpen((v) => !v); setFilterOpen(false); } }, t('job.batch')),
        ),
      );

      const filterDropdown = !filterOpen
        ? null
        : h(
            'div',
            { className: 'ia-job-dropdown' },
            h('span', { className: 'ia-mock-generate-title' }, t('job.filter')),
            h(
              'div',
              { className: 'ia-mock-generate-list' },
              h('button', { type: 'button', className: `ia-dropdown-item${filter === null ? ' is-active' : ''}`, onClick: () => { setFilter(null); setFilterOpen(false); } }, t('job.filter.all')),
              positions.map((p) =>
                h('button', { type: 'button', key: p, className: `ia-dropdown-item${filter === p ? ' is-active' : ''}`, onClick: () => { setFilter(p); setFilterOpen(false); } }, p),
              ),
            ),
          );

      const batchDropdown = !batchOpen
        ? null
        : h(
            'div',
            { className: 'ia-job-dropdown' },
            h('span', { className: 'ia-mock-generate-title' }, t('job.batch.title')),
            h('span', { className: 'ia-field-hint' }, t('job.batch.pick')),
            unapplied.length === 0
              ? h('div', { className: 'ia-resume-empty' }, t('job.batch.empty'))
              : h(
                  React.Fragment,
                  null,
                  h(
                    'label',
                    { className: 'ia-radio' },
                    h('input', { type: 'checkbox', checked: batchAll, onChange: toggleAll }),
                    h('span', null, t('job.batch.selectAll')),
                  ),
                  h(
                    'div',
                    { className: 'ia-mock-generate-list' },
                    unapplied.map((j) =>
                      h(
                        'label',
                        { className: 'ia-radio', key: j.id },
                        h('input', { type: 'checkbox', checked: batchSelected.has(j.id), onChange: () => toggleBatch(j.id) }),
                        h('span', null, `${j.position} · ${j.company}`),
                      ),
                    ),
                  ),
                  h(
                    'div',
                    { className: 'ia-form-actions' },
                    h('button', { type: 'button', className: 'ia-button', onClick: () => apply([...batchSelected]), disabled: busy || batchSelected.size === 0 }, t('job.batch.confirm')),
                    h('button', { type: 'button', className: 'ia-button is-ghost', onClick: () => setBatchOpen(false) }, t('job.batch.cancel')),
                  ),
                ),
          );

      const columnRow = h(
        'div',
        { className: 'ia-job-row ia-job-row-head' },
        h('span', { className: 'ia-job-index' }, t('job.col.index')),
        h('span', { className: 'ia-job-company' }, t('job.col.company')),
        h('span', { className: 'ia-job-size' }, t('job.col.size')),
        h('span', { className: 'ia-job-position' }, t('job.col.position')),
        h('span', { className: 'ia-job-years' }, t('job.col.years')),
        h('span', { className: 'ia-job-salary' }, t('job.col.salary')),
        h('span', { className: 'ia-job-district' }, t('job.col.district')),
        h('span', { className: 'ia-job-status' }, t('job.col.status')),
        h('span', { className: 'ia-job-time' }, t('job.col.filteredAt')),
        h('span', { className: 'ia-job-time' }, t('job.col.appliedAt')),
        h('span', { className: 'ia-job-actions' }, t('job.col.actions')),
      );

      const rows = filtered.map((job, index) =>
        h(
          'div',
          { className: 'ia-job-row', key: job.id },
          h('span', { className: 'ia-job-index' }, String(index + 1)),
          h('span', { className: 'ia-job-company', title: job.company }, job.company),
          h('span', { className: 'ia-job-size' }, job.companySize),
          h('span', { className: 'ia-job-position', title: job.position }, job.position),
          h('span', { className: 'ia-job-years' }, job.years),
          h('span', { className: 'ia-job-salary' }, job.salary),
          h('span', { className: 'ia-job-district' }, job.district),
          h('span', { className: `ia-job-status ia-status ${statusClass(job.status)}` }, t(STATUS_LOCALE[job.status] ?? 'job.status.pending')),
          h('span', { className: 'ia-job-time' }, formatDateTime(job.filteredAt)),
          h('span', { className: 'ia-job-time' }, formatDateTime(job.appliedAt)),
          h(
            'span',
            { className: 'ia-job-actions' },
            h('button', { type: 'button', className: 'ia-mini-button', onClick: () => setDetailJob(job) }, t('job.detail')),
            job.appliedAt == null
              ? h('button', { type: 'button', className: 'ia-mini-button', onClick: () => apply([job.id]), disabled: busy }, t('job.apply'))
              : null,
          ),
        ),
      );

      const body = state.loading
        ? h('div', { className: 'ia-resume-empty' }, t('job.loading'))
        : state.error !== null
          ? h('div', { className: 'ia-resume-empty' }, `${t('job.error')}：${state.error}`)
          : filtered.length === 0
            ? h('div', { className: 'ia-resume-empty' }, t('job.empty'))
            : h('div', { className: 'ia-job-table' }, columnRow, rows);

      const modal = detailJob === null
        ? null
        : h(
            'div',
            { className: 'ia-modal-overlay', onClick: (e) => { if (e.target === e.currentTarget) setDetailJob(null); } },
            h(
              'div',
              { className: 'ia-modal' },
              h(
                'div',
                { className: 'ia-modal-head' },
                h('span', { className: 'ia-modal-title' }, t('job.detail.title')),
                h('button', { type: 'button', className: 'ia-mini-button', onClick: () => setDetailJob(null) }, t('job.detail.close')),
              ),
              h('div', { className: 'ia-detail-row' }, h('span', { className: 'k' }, t('job.detail.position')), h('span', { className: 'v' }, detailJob.position)),
              h('div', { className: 'ia-detail-row' }, h('span', { className: 'k' }, t('job.detail.company')), h('span', { className: 'v' }, `${detailJob.company}（${detailJob.companySize}）`)),
              h('div', { className: 'ia-detail-row' }, h('span', { className: 'k' }, t('job.detail.salary')), h('span', { className: 'v' }, detailJob.salary)),
              h('div', { className: 'ia-detail-row' }, h('span', { className: 'k' }, t('job.detail.years')), h('span', { className: 'v' }, detailJob.years)),
              h('div', { className: 'ia-detail-row' }, h('span', { className: 'k' }, t('job.detail.district')), h('span', { className: 'v' }, detailJob.district)),
              h('div', { className: 'ia-detail-row' }, h('span', { className: 'k' }, t('job.detail.description')), h('span', { className: 'v' }, detailJob.description)),
            ),
          );

      return h(
        'div',
        { className: 'ia-job' },
        head,
        filterDropdown,
        batchDropdown,
        body,
        state.notice !== '' ? h('div', { className: 'ia-form-status' }, state.notice) : null,
        modal,
      );
    }

    /** 设置 module: scheduled résumé screening config. */
    function SettingsView({ t, sessionId }) {
      const [form, setForm] = React.useState(null);
      const [loading, setLoading] = React.useState(true);
      const [notice, setNotice] = React.useState('');
      const [error, setError] = React.useState('');
      const [busy, setBusy] = React.useState(false);
      const [editing, setEditing] = React.useState(false);
      const inputRef = React.useRef(null);
      const [cosRegion, setCosRegion] = React.useState('');
      const [cosBucket, setCosBucket] = React.useState('');
      const [cosSecretId, setCosSecretId] = React.useState('');
      const [cosSecretKey, setCosSecretKey] = React.useState('');
      const [cosAuto, setCosAuto] = React.useState({ enabled: false, naturalLanguage: '', cron: '' });
      const [cosEditing, setCosEditing] = React.useState(false);
      const cosInputRef = React.useRef(null);

      React.useEffect(() => {
        const controller = new AbortController();
        fetch(SETTINGS_ROUTE, { signal: controller.signal, headers: { accept: 'application/json' }, cache: 'no-store' })
          .then((r) => r.json().then((b) => ({ r, b })))
          .then(({ r, b }) => {
            if (!r.ok || b === null || b.ok !== true) throw new Error(b !== null && typeof b.error === 'string' ? b.error : `HTTP ${r.status}`);
            const s = b.settings && b.settings.autoScreen ? b.settings.autoScreen : { enabled: false, naturalLanguage: '', cron: '' };
            setForm({ ...s });
            if (b.settings && b.settings.cosSync) {
              const cs = b.settings.cosSync;
              if (typeof cs.region === 'string') setCosRegion(cs.region);
              if (typeof cs.bucket === 'string') setCosBucket(cs.bucket);
              if (typeof cs.secretId === 'string') setCosSecretId(cs.secretId);
              if (typeof cs.secretKey === 'string') setCosSecretKey(cs.secretKey);
              if (cs.autoSync) {
                setCosAuto({
                  enabled: cs.autoSync.enabled === true,
                  naturalLanguage: typeof cs.autoSync.naturalLanguage === 'string' ? cs.autoSync.naturalLanguage : '',
                  cron: typeof cs.autoSync.cron === 'string' ? cs.autoSync.cron : '',
                });
              }
            }
            setLoading(false);
          })
          .catch((err) => {
            if (err.name === 'AbortError') return;
            setError(err instanceof Error ? err.message : String(err));
            setLoading(false);
          });
        return () => controller.abort();
      }, []);

      React.useEffect(() => {
        if (editing && inputRef.current) inputRef.current.focus();
      }, [editing]);

      React.useEffect(() => {
        if (cosEditing && cosInputRef.current) cosInputRef.current.focus();
      }, [cosEditing]);

      const persist = async (next) => {
        setError('');
        try {
          const response = await fetch(SETTINGS_SAVE_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ autoScreen: next }),
          });
          const body = await response.json().catch(() => null);
          if (!response.ok || body === null || body.ok !== true) throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
          const s = body.settings && body.settings.autoScreen ? body.settings.autoScreen : next;
          setForm({ ...s });
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        }
      };

      const parseCron = async (naturalLanguage) => {
        const response = await fetch(SETTINGS_PARSE_ROUTE, {
          method: 'POST',
          headers: { accept: 'application/json', 'content-type': 'application/json' },
          cache: 'no-store',
          body: JSON.stringify({ naturalLanguage }),
        });
        const body = await response.json().catch(() => null);
        if (!response.ok || body === null || body.ok !== true) throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
        return typeof body.cron === 'string' ? body.cron : '';
      };

      const toggle = async (enabled) => {
        if (form === null) return;
        setError('');
        const next = { ...form, enabled };
        setForm(next);
        await persist(next);
      };

      /** Enter edit mode and focus the natural-language input. */
      const startEditing = () => {
        if (busy) return;
        setNotice('');
        if (form !== null && form.naturalLanguage.trim() === '') {
          setForm((prev) => (prev === null ? prev : { ...prev, naturalLanguage: t('settings.auto.placeholder') }));
        }
        setEditing(true);
        requestAnimationFrame(() => inputRef.current?.focus());
      };

      /** Convert the natural-language text and show the cron expression beside it. */
      const confirmNaturalLanguage = async () => {
        if (form === null || busy) return;
        const naturalLanguage = form.naturalLanguage.trim();
        if (naturalLanguage === '') {
          setError(t('settings.auto.empty'));
          return;
        }
        setError('');
        setNotice('');
        setBusy(true);
        try {
          const cron = await parseCron(naturalLanguage);
          const withCron = { ...form, naturalLanguage, cron };
          setForm(withCron);
          setEditing(false);
          setNotice(t('settings.convert.done'));
          await persist(withCron);
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        } finally {
          setBusy(false);
        }
      };

      const syncCos = async () => {
        setError('');
        setNotice('');
        try {
          const response = await fetch(COS_SYNC_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ region: cosRegion, bucket: cosBucket, secretId: cosSecretId, secretKey: cosSecretKey, ...(sessionId ? { sessionId } : {}) }),
          });
          const resBody = await response.json().catch(() => null);
          if (!response.ok || resBody === null || resBody.ok !== true) {
            throw new Error(resBody !== null && typeof resBody.error === 'string' ? resBody.error : `HTTP ${response.status}`);
          }
          setNotice(t('settings.cos.done'));
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        }
      };

      /** Save the COS address/key through the settings route; returns false when it failed. */
      const persistCos = async () => {
        setError('');
        setNotice('');
        setBusy(true);
        try {
          const response = await fetch(SETTINGS_SAVE_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ cosSync: { region: cosRegion, bucket: cosBucket, secretId: cosSecretId, secretKey: cosSecretKey } }),
          });
          const body = await response.json().catch(() => null);
          if (!response.ok || body === null || body.ok !== true) {
            throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
          }
          if (body.settings && body.settings.cosSync) {
            const s = body.settings.cosSync;
            if (typeof s.region === 'string') setCosRegion(s.region);
            if (typeof s.bucket === 'string') setCosBucket(s.bucket);
            if (typeof s.secretId === 'string') setCosSecretId(s.secretId);
            if (typeof s.secretKey === 'string') setCosSecretKey(s.secretKey);
          }
          setNotice(t('settings.saved'));
          return true;
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
          return false;
        } finally {
          setBusy(false);
        }
      };

      const testConnection = async () => {
        setError('');
        setNotice('');
        try {
          const response = await fetch(COS_TEST_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ region: cosRegion, bucket: cosBucket, secretId: cosSecretId, secretKey: cosSecretKey }),
          });
          const resBody = await response.json().catch(() => null);
          if (response.ok && resBody !== null && resBody.ok === true) {
            setNotice(t('settings.cos.test.ok'));
          } else {
            setError(resBody !== null && typeof resBody.error === 'string' ? resBody.error : `HTTP ${response.status}`);
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        }
      };

      const persistCosAuto = async (next) => {
        setError('');
        try {
          const response = await fetch(SETTINGS_SAVE_ROUTE, {
            method: 'POST',
            headers: { accept: 'application/json', 'content-type': 'application/json' },
            cache: 'no-store',
            body: JSON.stringify({ cosSync: { autoSync: next } }),
          });
          const body = await response.json().catch(() => null);
          if (!response.ok || body === null || body.ok !== true) throw new Error(body !== null && typeof body.error === 'string' ? body.error : `HTTP ${response.status}`);
          if (body.settings && body.settings.cosSync && body.settings.cosSync.autoSync) {
            const s = body.settings.cosSync.autoSync;
            setCosAuto({ enabled: s.enabled === true, naturalLanguage: s.naturalLanguage || '', cron: s.cron || '' });
          }
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        }
      };

      const cosToggle = (enabled) => {
        const next = { ...cosAuto, enabled };
        setCosAuto(next);
        void persistCosAuto(next);
      };

      const cosStartEditing = () => {
        if (busy) return;
        setNotice('');
        if (cosAuto.naturalLanguage.trim() === '') {
          setCosAuto((prev) => ({ ...prev, naturalLanguage: t('settings.cos.auto.placeholder') }));
        }
        setCosEditing(true);
        requestAnimationFrame(() => cosInputRef.current?.focus());
      };

      const cosConfirmLanguage = async () => {
        if (busy) return;
        const naturalLanguage = cosAuto.naturalLanguage.trim();
        if (naturalLanguage === '') {
          setError(t('settings.auto.empty'));
          return;
        }
        setError('');
        setNotice('');
        setBusy(true);
        try {
          const cron = await parseCron(naturalLanguage);
          const next = { ...cosAuto, naturalLanguage, cron };
          setCosAuto(next);
          setCosEditing(false);
          setNotice(t('settings.convert.done'));
          await persistCosAuto(next);
        } catch (err) {
          setError(err instanceof Error ? err.message : String(err));
        } finally {
          setBusy(false);
        }
      };

      const body = loading
        ? h('div', { className: 'ia-resume-empty' }, t('settings.saving'))
        : form === null
          ? h('div', { className: 'ia-resume-empty' }, error || t('settings.error'))
          : h(
              'div',
              { className: 'ia-settings' },
              h(
                'div',
                { className: 'ia-config-card' },
                h(
                  'div',
                  { className: 'ia-config-row' },
                  h('span', { className: 'ia-config-title' }, t('settings.auto.label')),
                  h(
                    'div',
                    { className: `ia-schedule${editing ? ' is-editing' : ''}` },
                    h(
                      'div',
                      { className: 'ia-schedule-half ia-schedule-input-half' },
                      h('input', {
                        ref: inputRef,
                        className: 'ia-input ia-schedule-input',
                        value: form.naturalLanguage,
                        placeholder: t('settings.auto.placeholder'),
                        readOnly: !editing,
                        onChange: (e) => setForm((prev) => (prev === null ? prev : { ...prev, naturalLanguage: e.target.value })),
                        onKeyDown: (e) => {
                          if (editing && e.key === 'Enter') {
                            e.preventDefault();
                            void confirmNaturalLanguage();
                          }
                        },
                      }),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: `ia-icon-button${editing ? ' is-active' : ''}`,
                          title: t('settings.auto.edit'),
                          'aria-label': t('settings.auto.edit'),
                          disabled: busy,
                          onClick: startEditing,
                        },
                        h(PencilGlyph, { size: 14 }),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'ia-icon-button',
                          title: t('settings.auto.confirm'),
                          'aria-label': t('settings.auto.confirm'),
                          disabled: busy || !editing,
                          onClick: () => {
                            void confirmNaturalLanguage();
                          },
                        },
                        h(CheckGlyph, { size: 14 }),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'ia-schedule-half ia-schedule-cron-half', title: t('settings.cron.hint') },
                      busy ? t('settings.parsing') : form.cron !== '' ? h('code', { className: 'ia-cron' }, form.cron) : t('settings.auto.cronEmpty'),
                    ),
                  ),
                  h(
                    'label',
                    { className: 'ia-switch', title: t('settings.auto.enable') },
                    h('input', { type: 'checkbox', checked: form.enabled === true, onChange: (e) => toggle(e.target.checked) }),
                    h('span', { className: 'ia-switch-track' }),
                    h('span', { className: 'ia-switch-knob' }),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'ia-config-card ia-cos-card' },
                h('span', { className: 'ia-config-title' }, t('settings.cos.title')),
                h(
                  'div',
                  { className: 'ia-cos-row' },
                  h(IconInput, {
                    t,
                    label: t('settings.cos.region.label'),
                    value: cosRegion,
                    placeholder: t('settings.cos.region.placeholder'),
                    onChange: setCosRegion,
                    onConfirm: persistCos,
                    busy,
                  }),
                  h(IconInput, {
                    t,
                    label: t('settings.cos.bucket.label'),
                    value: cosBucket,
                    placeholder: t('settings.cos.bucket.placeholder'),
                    onChange: setCosBucket,
                    onConfirm: persistCos,
                    busy,
                  }),
                ),
                h(
                  'div',
                  { className: 'ia-cos-row' },
                  h(IconInput, {
                    t,
                    label: t('settings.cos.secretId.label'),
                    value: cosSecretId,
                    placeholder: t('settings.cos.secretId.placeholder'),
                    onChange: setCosSecretId,
                    onConfirm: persistCos,
                    busy,
                  }),
                  h(IconInput, {
                    t,
                    label: t('settings.cos.secretKey.label'),
                    value: cosSecretKey,
                    mask: true,
                    placeholder: t('settings.cos.secretKey.placeholder'),
                    onChange: setCosSecretKey,
                    onConfirm: persistCos,
                    busy,
                  }),
                ),
                h(
                  'div',
                  { className: 'ia-cos-row' },
                  h(
                    'div',
                    { className: `ia-schedule${cosEditing ? ' is-editing' : ''}` },
                    h(
                      'div',
                      { className: 'ia-schedule-half ia-schedule-input-half' },
                      h('input', {
                        ref: cosInputRef,
                        className: 'ia-input ia-schedule-input',
                        value: cosAuto.naturalLanguage,
                        placeholder: t('settings.cos.auto.placeholder'),
                        readOnly: !cosEditing,
                        onChange: (e) => setCosAuto((prev) => ({ ...prev, naturalLanguage: e.target.value })),
                        onKeyDown: (e) => {
                          if (cosEditing && e.key === 'Enter') {
                            e.preventDefault();
                            void cosConfirmLanguage();
                          }
                        },
                      }),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: `ia-icon-button${cosEditing ? ' is-active' : ''}`,
                          title: t('settings.auto.edit'),
                          'aria-label': t('settings.auto.edit'),
                          disabled: busy,
                          onClick: cosStartEditing,
                        },
                        h(PencilGlyph, { size: 14 }),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'ia-icon-button',
                          title: t('settings.auto.confirm'),
                          'aria-label': t('settings.auto.confirm'),
                          disabled: busy || !cosEditing,
                          onClick: () => {
                            void cosConfirmLanguage();
                          },
                        },
                        h(CheckGlyph, { size: 14 }),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'ia-schedule-half ia-schedule-cron-half', title: t('settings.cron.hint') },
                      busy ? t('settings.parsing') : cosAuto.cron !== '' ? h('code', { className: 'ia-cron' }, cosAuto.cron) : t('settings.auto.cronEmpty'),
                    ),
                  ),
                  h(
                    'label',
                    { className: 'ia-switch', title: t('settings.cos.auto.enable') },
                    h('input', { type: 'checkbox', checked: cosAuto.enabled === true, onChange: (e) => cosToggle(e.target.checked) }),
                    h('span', { className: 'ia-switch-track' }),
                    h('span', { className: 'ia-switch-knob' }),
                  ),
                  h('button', { type: 'button', className: 'ia-button is-ghost', onClick: testConnection }, t('settings.cos.test')),
                  h('button', { type: 'button', className: 'ia-button', onClick: syncCos }, t('settings.cos.sync')),
                ),
              ),
            );

      return h(
        'div',
        { className: 'ia-module' },
        body,
        error !== '' ? h('div', { className: 'ia-form-status is-error' }, `${t('settings.error')}：${error}`) : null,
        notice !== '' ? h('div', { className: 'ia-form-status is-done' }, notice) : null,
      );
    }

    /** Detect a line that starts a new Markdown block (not part of a paragraph). */
    function isMdBlockStart(line) {
      return (
        /^\s*```/.test(line) ||
        /^\s*#{1,6}\s/.test(line) ||
        /^\s*[-*+]\s+/.test(line) ||
        /^\s*\d+\.\s+/.test(line) ||
        /^\s*>\s?/.test(line) ||
        /^\s*([-*_])\s*\1\s*\1\s*$/.test(line)
      );
    }

    /** Render inline Markdown: `code`, **bold**, *italic* and plain text. */
    function renderMdInline(text) {
      const nodes = [];
      const re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
      let last = 0;
      let m;
      while ((m = re.exec(text)) !== null) {
        if (m.index > last) nodes.push(text.slice(last, m.index));
        const token = m[0];
        if (token.startsWith('`')) nodes.push(h('code', { className: 'ia-md-code-inline' }, token.slice(1, -1)));
        else if (token.startsWith('**')) nodes.push(h('strong', null, token.slice(2, -2)));
        else nodes.push(h('em', null, token.slice(1, -1)));
        last = m.index + token.length;
      }
      if (last < text.length) nodes.push(text.slice(last));
      return nodes;
    }

    /** Minimal Markdown renderer: headings, lists, code fences, quotes, paragraphs. */
    function renderMarkdown(md) {
      const lines = String(md ?? '').split(/\r?\n/);
      const blocks = [];
      let i = 0;
      while (i < lines.length) {
        const line = lines[i];
        if (/^\s*```/.test(line)) {
          const code = [];
          i += 1;
          while (i < lines.length && !/^\s*```/.test(lines[i])) {
            code.push(lines[i]);
            i += 1;
          }
          i += 1;
          blocks.push(h('pre', { className: 'ia-md-code' }, h('code', null, code.join('\n'))));
          continue;
        }
        const heading = line.match(/^\s*(#{1,6})\s+(.*)$/);
        if (heading) {
          const level = Math.min(heading[1].length + 1, 6);
          blocks.push(h(`h${level}`, { className: 'ia-md-heading' }, renderMdInline(heading[2])));
          i += 1;
          continue;
        }
        if (line.trim() === '') {
          i += 1;
          continue;
        }
        if (/^\s*([-*_])\s*\1\s*\1\s*$/.test(line)) {
          blocks.push(h('hr', { className: 'ia-md-hr' }));
          i += 1;
          continue;
        }
        if (/^\s*[-*+]\s+/.test(line)) {
          const items = [];
          while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
            items.push(h('li', null, renderMdInline(lines[i].replace(/^\s*[-*+]\s+/, ''))));
            i += 1;
          }
          blocks.push(h('ul', { className: 'ia-md-list' }, items));
          continue;
        }
        if (/^\s*\d+\.\s+/.test(line)) {
          const items = [];
          while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
            items.push(h('li', null, renderMdInline(lines[i].replace(/^\s*\d+\.\s+/, ''))));
            i += 1;
          }
          blocks.push(h('ol', { className: 'ia-md-list' }, items));
          continue;
        }
        if (/^\s*>\s?/.test(line)) {
          const quote = [];
          while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
            quote.push(lines[i].replace(/^\s*>\s?/, ''));
            i += 1;
          }
          blocks.push(h('blockquote', { className: 'ia-md-quote' }, renderMdInline(quote.join(' '))));
          continue;
        }
        const para = [];
        while (i < lines.length && lines[i].trim() !== '' && !isMdBlockStart(lines[i])) {
          para.push(lines[i].trim());
          i += 1;
        }
        if (para.length > 0) blocks.push(h('p', { className: 'ia-md-p' }, renderMdInline(para.join(' '))));
      }
      return h('div', { className: 'ia-md' }, blocks);
    }

    /** E-book reader: TOC on the right, Markdown content on the left. */
    function KnowledgeReader({ topic, t, onBack }) {
      const [active, setActive] = React.useState(topic.sections[0]?.id ?? null);
      const section = topic.sections.find((s) => s.id === active) ?? topic.sections[0];
      return h(
        'div',
        { className: 'ia-module' },
        h(
          'div',
          { className: 'ia-book-head' },
          h(
            'button',
            { type: 'button', className: 'ia-back', onClick: onBack },
            h(BackGlyph, { size: 12 }),
            h('span', null, t('knowledge.back')),
          ),
          h('span', { className: 'ia-book-title' }, topic.title),
        ),
        h(
          'div',
          { className: 'ia-book-body' },
          h(
            'nav',
            { className: 'ia-book-toc', 'aria-label': t('knowledge.toc') },
            h('span', { className: 'ia-book-toc-title' }, t('knowledge.toc')),
            topic.sections.map((s) =>
              h('button', { type: 'button', key: s.id, className: `ia-toc-item${s.id === active ? ' is-active' : ''}`, onClick: () => setActive(s.id) }, s.title),
            ),
          ),
          h('div', { className: 'ia-book-content' }, section !== undefined ? renderMarkdown(section.content) : null),
        ),
      );
    }

    /** 知识回顾 module: three topic cards, each opening an e-book reader. */
    function KnowledgeModule({ t }) {
      const [topics, setTopics] = React.useState(null);
      const [loading, setLoading] = React.useState(true);
      const [error, setError] = React.useState('');
      const [open, setOpen] = React.useState(null);

      React.useEffect(() => {
        const controller = new AbortController();
        fetch(KNOWLEDGE_ROUTE, { signal: controller.signal, headers: { accept: 'application/json' }, cache: 'no-store' })
          .then((r) => r.json().then((b) => ({ r, b })))
          .then(({ r, b }) => {
            if (!r.ok || b === null || b.ok !== true) throw new Error(b !== null && typeof b.error === 'string' ? b.error : `HTTP ${r.status}`);
            setTopics(Array.isArray(b.knowledge) ? b.knowledge : []);
            setLoading(false);
          })
          .catch((err) => {
            if (err.name === 'AbortError') return;
            setError(err instanceof Error ? err.message : String(err));
            setLoading(false);
          });
        return () => controller.abort();
      }, []);

      if (open !== null && topics !== null) {
        const topic = topics.find((tp) => tp.id === open);
        if (topic !== undefined) return h(KnowledgeReader, { topic, t, onBack: () => setOpen(null) });
      }

      const body = loading
        ? h('div', { className: 'ia-resume-empty' }, t('knowledge.loading'))
        : error !== ''
          ? h('div', { className: 'ia-resume-empty' }, `${t('knowledge.error')}：${error}`)
          : topics === null || topics.length === 0
            ? h('div', { className: 'ia-resume-empty' }, t('knowledge.error'))
            : h(
                'div',
                { className: 'ia-cards' },
                topics.map((tp) =>
                  h(
                    'button',
                    { type: 'button', className: 'ia-card', key: tp.id, onClick: () => setOpen(tp.id) },
                    h('span', { className: 'ia-card-icon', 'aria-hidden': 'true' }, h(BookGlyph, { size: 20 })),
                    h(
                      'span',
                      { className: 'ia-card-text' },
                      h('span', { className: 'ia-card-title' }, tp.title),
                      h('span', { className: 'ia-card-desc' }, tp.description),
                    ),
                    h('span', { className: 'ia-card-arrow', 'aria-hidden': 'true' }, h(ChevronGlyph, { size: 14 })),
                  ),
                ),
              );

      return h('div', { className: 'ia-module' }, body);
    }

    /** The shared view behind the right-sidebar tab and the left-sidebar panel. */
    function InterviewView({ t, variant, sessionId }) {
      const isPage = variant === 'page';
      const [view, setView] = React.useState(MODULES[0].id);
      const tabs = MODULES.map((m) => ({ id: m.id, label: t(`mod.${m.id}.title`) }));
      const activeIndex = MODULES.findIndex((m) => m.id === view);
      const activeModule = MODULES[activeIndex] ?? MODULES[0];

      return h(
        'div',
        { className: isPage ? 'ia-panel' : 'ia-root' },
        h(
          'div',
          { className: isPage ? 'ia-panel-inner' : 'ia-scroll' },
          isPage
            ? h(
                'header',
                { className: 'ia-page-head' },
                h(
                  'div',
                  null,
                  h('h1', { className: 'ia-page-title' }, t('tab.title')),
                  h('p', { className: 'ia-page-sub' }, t('page.subtitle')),
                ),
              )
            : null,
          h(SubTabs, {
            tabs,
            active: view,
            onSelect: setView,
            variant: isPage ? 'page' : 'tab',
            label: t('tab.title'),
          }),
          activeModule.id === 'resume'
            ? h(ResumeModule, { sessionId, t })
            : activeModule.id === 'knowledge'
              ? h(KnowledgeModule, { t })
              : activeModule.id === 'mock'
                ? h(InterviewList, { t })
              : activeModule.id === 'apply'
                ? h(JobList, { t })
                : activeModule.id === 'settings'
                  ? h(SettingsView, { t, sessionId })
                  : h(ModulePlaceholder, { module: activeModule, index: activeIndex, t }),
        ),
      );
    }

    /** The right-sidebar tab body: binds the view to its tab occurrence. */
    function InterviewBody({ useTabInfo, t, sessionId }) {
      const { tab } = useTabInfo();
      return h(InterviewView, { t, variant: 'tab', sessionId, key: tab.id });
    }

    /** The left-sidebar panel page: the same view at full width with its own heading. */
    function InterviewPanelPage({ t }) {
      return h(InterviewView, { t, variant: 'page', sessionId: null });
    }

    /** The left-sidebar panel glyph. */
    function InterviewPanelIcon({ size }) {
      return h(AppGlyph, { size });
    }

    /** The chip title: the tab's own glyph followed by its captured title. */
    function InterviewTitle({ useTabInfo }) {
      const { tab } = useTabInfo();
      return h(
        React.Fragment,
        null,
        h(AppGlyph, { size: 14, className: 'ia-title-icon' }),
        h('span', { className: 'ia-title-text' }, tab.title),
      );
    }

    /** The start-page card: one click opens this tab type over the guide. */
    function InterviewGuide({ title, description, kind, useTabInfo, openTab }) {
      const { tab } = useTabInfo();
      return h(
        'button',
        {
          type: 'button',
          className: 'ia-guide-card',
          'data-sidebar-right-guide-entry': kind,
          onClick: () => openTab({ replaceTab: tab.id }),
        },
        h(
          'span',
          { className: 'ia-guide-icon', 'aria-hidden': 'true' },
          h(AppGlyph, { size: 22 }),
        ),
        h(
          'span',
          { className: 'ia-guide-text' },
          h('span', { className: 'ia-guide-title' }, title),
          h('span', { className: 'ia-guide-desc' }, description),
        ),
      );
    }

    const CSS = `
.ia-root { display: flex; flex-direction: column; height: 100%; min-height: 100%; color: var(--dsw-alias-label-primary); font-size: 12px; }
.ia-subtabs { display: flex; align-items: center; gap: 4px; padding: 4px 8px 0; border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; overflow-x: auto; }
.ia-subtab { appearance: none; border: 0; border-bottom: 2px solid transparent; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; line-height: 1.4; padding: 5px 8px 4px; cursor: pointer; border-radius: 6px 6px 0 0; white-space: nowrap; }
.ia-subtab:hover { color: var(--dsw-alias-label-primary); }
.ia-subtab.is-active { color: var(--dsw-alias-label-primary); border-bottom-color: var(--dsw-alias-brand-primary); }
.ia-scroll { flex: 1; min-height: 0; overflow: auto; padding: 10px; display: flex; flex-direction: column; gap: 12px; }
.ia-panel { height: 100%; overflow: auto; color: var(--dsw-alias-label-primary); font-size: 12px; }
.ia-panel-inner { box-sizing: border-box; max-width: 1040px; margin: 0 auto; padding: 24px 28px 40px; display: flex; flex-direction: column; gap: 16px; }
.ia-page-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.ia-page-title { margin: 0; font-size: 18px; font-weight: 600; line-height: 1.4; color: var(--dsw-alias-label-primary); }
.ia-page-sub { margin: 2px 0 0; font-size: 12px; line-height: 1.4; color: var(--dsw-alias-label-secondary); }
.ia-page-tabs { display: flex; align-items: center; gap: 4px; border-bottom: 1px solid var(--dsw-alias-border-l1); flex-wrap: wrap; }
.ia-page-tab { appearance: none; border: 0; border-bottom: 2px solid transparent; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; line-height: 1.4; padding: 6px 12px; margin-bottom: -1px; cursor: pointer; border-radius: 6px 6px 0 0; }
.ia-page-tab:hover { color: var(--dsw-alias-label-primary); }
.ia-page-tab.is-active { color: var(--dsw-alias-label-primary); border-bottom-color: var(--dsw-alias-brand-primary); }
.ia-module { display: flex; flex-direction: column; gap: 12px; }
.ia-module-head { display: flex; align-items: flex-start; gap: 10px; padding: 12px 14px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.ia-module-icon { width: 36px; height: 36px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary); }
.ia-module-titlewrap { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.ia-module-title { margin: 0; font-size: 14px; font-weight: 600; line-height: 1.4; color: var(--dsw-alias-label-primary); }
.ia-module-desc { margin: 0; font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.ia-module-step { margin-left: 8px; flex: none; align-self: center; font-size: 11px; color: var(--dsw-alias-label-secondary); padding: 3px 8px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); white-space: nowrap; }
.ia-placeholder { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 40px 16px; text-align: center; color: var(--dsw-alias-label-secondary); border: 0.5px dashed var(--dsw-alias-border-l1); border-radius: 12px; }
.ia-placeholder-glyph { color: var(--dsw-alias-label-secondary); opacity: .55; }
.ia-placeholder-title { font-size: 13px; color: var(--dsw-alias-label-primary); margin-top: 4px; }
.ia-placeholder-hint { font-size: 11px; max-width: 320px; line-height: 1.5; }
.ia-title-icon { color: var(--dsw-alias-label-tertiary); flex: none; }
.ia-title-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-guide-card { box-sizing: border-box; width: 380px; max-width: 100%; min-height: 56px; display: flex; align-items: center; gap: 14px; padding: 14px 20px; text-align: left; font: inherit; color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); border: 0.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); border-radius: 12px; cursor: pointer; }
.ia-guide-card:hover { background: var(--dsw-alias-bg-layer-2); }
.ia-guide-icon { width: 26px; height: 26px; flex: none; display: flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-secondary); }
.ia-guide-text { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
.ia-guide-title { font-size: 14px; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-guide-desc { font-size: 11px; line-height: 1.4; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-form { display: flex; flex-direction: column; gap: 12px; padding: 12px 14px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.ia-field { display: flex; flex-direction: column; gap: 5px; }
.ia-field-label { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.ia-field-hint { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.ia-input, .ia-textarea { box-sizing: border-box; width: 100%; padding: 7px 9px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-overlay, transparent); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; line-height: 1.5; }
.ia-textarea { resize: vertical; }
.ia-input:focus, .ia-textarea:focus { outline: none; border-color: var(--dsw-alias-brand-primary); }
.ia-file-row { display: flex; align-items: center; gap: 8px; }
.ia-file-button { display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 8px; border: 0.5px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-size: 12px; cursor: pointer; }
.ia-file-button:hover { opacity: .9; }
.ia-file-chosen { font-size: 11px; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-radio { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.ia-radio input { margin: 0; }
.ia-form-actions { display: flex; align-items: center; gap: 8px; margin-top: 2px; }
.ia-button { display: inline-flex; align-items: center; justify-content: center; height: 28px; padding: 0 14px; border-radius: 8px; border: 0.5px solid transparent; background: var(--dsw-alias-brand-primary); color: #fff; font: inherit; font-size: 12px; cursor: pointer; }
.ia-button:hover { opacity: .92; }
.ia-button:disabled { opacity: .55; cursor: default; }
.ia-form-status { padding: 8px 10px; border-radius: 8px; font-size: 12px; line-height: 1.5; background: var(--dsw-alias-bg-layer-2); }
.ia-form-status.is-done { color: var(--dsw-alias-state-success-primary); }
.ia-form-status.is-error { color: var(--dsw-alias-state-error-primary); }
.ia-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; }
.ia-card { box-sizing: border-box; min-height: 102px; display: flex; align-items: center; gap: 12px; padding: 14px 16px; text-align: left; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); cursor: pointer; font: inherit; }
.ia-card:hover { background: var(--dsw-alias-bg-layer-2); border-color: var(--dsw-alias-brand-primary); }
.ia-card-icon { width: 40px; height: 40px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary); }
.ia-card-text { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
.ia-card-title { font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.ia-card-desc { font-size: 11px; line-height: 1.4; color: var(--dsw-alias-label-secondary); }
.ia-card-arrow { flex: none; color: var(--dsw-alias-label-tertiary); }
.ia-back { display: inline-flex; align-items: center; gap: 5px; align-self: flex-start; height: 26px; padding: 0 8px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; }
.ia-back:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.ia-resume { display: flex; flex-direction: column; gap: 10px; }
.ia-resume-head { display: flex; align-items: baseline; gap: 8px; }
.ia-resume-head-title { font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.ia-resume-head-count { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.ia-resume-table { display: flex; flex-direction: column; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); overflow-x: auto; }
.ia-resume-row { display: grid; grid-template-columns: 64px minmax(0, 1fr) 44px 44px 176px; align-items: center; gap: 10px; padding: 10px 12px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); min-width: 560px; }
.ia-resume-row:last-child { border-bottom: 0; }
.ia-resume-row-head { background: var(--dsw-alias-bg-layer-2); font-size: 11px; color: var(--dsw-alias-label-secondary); }
.ia-resume-code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.ia-resume-name { font-size: 12px; color: var(--dsw-alias-label-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-resume-num { font-size: 12px; text-align: center; color: var(--dsw-alias-label-primary); font-variant-numeric: tabular-nums; }
.ia-resume-actions { display: flex; align-items: center; gap: 6px; justify-content: flex-end; }
.ia-mini-button { display: inline-flex; align-items: center; height: 24px; padding: 0 8px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11px; cursor: pointer; }
.ia-mini-button:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.ia-resume-empty { padding: 22px 12px; text-align: center; font-size: 12px; color: var(--dsw-alias-label-secondary); border: 0.5px dashed var(--dsw-alias-border-l1); border-radius: 12px; }
.ia-mock { display: flex; flex-direction: column; gap: 10px; }
.ia-mock-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.ia-mock-head-title { font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.ia-mock-generate { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.ia-mock-generate-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.ia-mock-generate-list { display: flex; flex-direction: column; gap: 6px; max-height: 200px; overflow: auto; }
.ia-mock-table { display: flex; flex-direction: column; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); overflow-x: auto; }
.ia-mock-row { display: grid; grid-template-columns: 40px minmax(0, 1fr) 100px 60px 112px; align-items: center; gap: 10px; padding: 10px 12px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); min-width: 460px; }
.ia-mock-row:last-child { border-bottom: 0; }
.ia-mock-row-head { background: var(--dsw-alias-bg-layer-2); font-size: 11px; color: var(--dsw-alias-label-secondary); }
.ia-mock-index { font-size: 12px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.ia-mock-resume { font-size: 12px; color: var(--dsw-alias-label-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-mock-difficulty { font-size: 12px; color: var(--dsw-alias-label-primary); }
.ia-mock-score { font-size: 12px; color: var(--dsw-alias-label-primary); font-variant-numeric: tabular-nums; }
.ia-mock-actions { display: flex; align-items: center; gap: 6px; justify-content: flex-end; }
.ia-stars { display: inline-flex; gap: 1px; }
.ia-star { color: var(--dsw-alias-label-tertiary); }
.ia-star.is-on { color: var(--dsw-alias-state-warn-primary); }
.ia-badge { display: inline-flex; align-items: center; height: 16px; padding: 0 6px; margin-left: 6px; border-radius: 999px; background: var(--dsw-alias-brand-primary); color: #fff; font-size: 10px; vertical-align: middle; }
.ia-button.is-ghost { background: transparent; color: var(--dsw-alias-label-secondary); border-color: var(--dsw-alias-border-l1); }
.ia-button.is-ghost:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.ia-job { display: flex; flex-direction: column; gap: 10px; }
.ia-job-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.ia-job-head-title { font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.ia-job-tools { display: flex; align-items: center; gap: 6px; }
.ia-job-dropdown { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.ia-dropdown-item { display: block; width: 100%; padding: 6px 8px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
.ia-dropdown-item:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.ia-dropdown-item.is-active { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary); }
.ia-job-table { display: flex; flex-direction: column; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); overflow-x: auto; }
.ia-job-row { display: grid; grid-template-columns: 40px minmax(90px, 1fr) 76px minmax(110px, 1.3fr) 66px 86px 72px 64px 96px 96px 96px; align-items: center; gap: 10px; padding: 10px 12px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); min-width: 1000px; }
.ia-job-row:last-child { border-bottom: 0; }
.ia-job-row-head { background: var(--dsw-alias-bg-layer-2); font-size: 11px; color: var(--dsw-alias-label-secondary); }
.ia-job-index { font-size: 12px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.ia-job-company, .ia-job-position { font-size: 12px; color: var(--dsw-alias-label-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-job-size, .ia-job-years, .ia-job-salary, .ia-job-district { font-size: 12px; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.ia-job-salary { color: var(--dsw-alias-state-warn-primary); }
.ia-job-actions { display: flex; align-items: center; gap: 6px; justify-content: flex-end; }
.ia-job-applied { font-size: 11px; color: var(--dsw-alias-state-success-primary); white-space: nowrap; }
.ia-job-status { font-size: 12px; white-space: nowrap; }
.ia-status.is-pending { color: var(--dsw-alias-label-secondary); }
.ia-status.is-applied { color: var(--dsw-alias-brand-primary); }
.ia-status.is-rejected { color: var(--dsw-alias-state-error-primary); }
.ia-status.is-success { color: var(--dsw-alias-state-success-primary); }
.ia-job-time { font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ia-modal-overlay { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; padding: 24px; background: rgba(0, 0, 0, .28); }
.ia-modal { width: min(480px, 100%); max-height: 70vh; overflow: auto; display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 14px; border: 0.5px solid var(--dsw-alias-border-l2, var(--dsw-alias-border-l1)); background: var(--dsw-alias-bg-layer-1); box-shadow: 0 18px 48px rgba(0, 0, 0, .25); }
.ia-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ia-modal-title { font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.ia-detail-row { display: flex; gap: 8px; font-size: 12px; line-height: 1.5; }
.ia-detail-row .k { width: 72px; flex: none; color: var(--dsw-alias-label-secondary); }
.ia-detail-row .v { flex: 1; color: var(--dsw-alias-label-primary); }
.ia-settings { display: flex; flex-direction: column; gap: 10px; }
.ia-config-card { display: flex; padding: 10px 12px; border: 1px solid var(--dsw-alias-border-l2, var(--dsw-alias-border-l1)); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); overflow-x: auto; }
.ia-config-row { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
.ia-config-title { flex: none; font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.ia-config-row > .ia-schedule { flex: 1 1 0; }
.ia-schedule { flex: 1; min-width: 0; display: flex; align-items: stretch; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 8px; background: transparent; overflow: hidden; }
.ia-schedule.is-editing { border-color: var(--dsw-alias-brand-primary); }
.ia-schedule-half { display: flex; align-items: center; min-width: 0; }
.ia-schedule-input-half { flex: 1 1 50%; padding: 2px 2px 2px 0; }
.ia-schedule-input { flex: 1 1 auto; width: auto; min-width: 0; padding: 6px 9px; border: 0; border-radius: 0; background: transparent; }
.ia-schedule-input:focus { border: 0; }
.ia-schedule:not(.is-editing) .ia-schedule-input { cursor: pointer; }
.ia-schedule-cron-half { flex: 1 1 50%; padding: 0 9px; border-left: 0.5px solid var(--dsw-alias-border-l1); font-size: 12px; line-height: 1.5; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ia-schedule.is-editing .ia-schedule-cron-half { color: var(--dsw-alias-label-tertiary); }
.ia-icon-button { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; padding: 0; margin-right: 2px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.ia-icon-button:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.ia-icon-button.is-active { color: var(--dsw-alias-brand-primary); }
.ia-icon-button:disabled { opacity: .4; background: transparent; cursor: default; }
.ia-switch { position: relative; display: inline-flex; width: 40px; height: 22px; flex: none; cursor: pointer; }
.ia-switch > input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.ia-switch-track { position: absolute; inset: 0; border-radius: 999px; background: var(--dsw-alias-label-tertiary); background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 50%, transparent); border: 0.5px solid transparent; transition: background .15s, border-color .15s; }
.ia-switch-knob { position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(0, 0, 0, .2); transition: transform .15s; }
.ia-switch > input:checked ~ .ia-switch-track { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.ia-switch > input:checked ~ .ia-switch-knob { transform: translateX(18px); }
.ia-cron { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; color: var(--dsw-alias-brand-primary); }
.ia-config-row > .ia-icon-input { flex: 1 1 0; }
.ia-icon-input { display: flex; align-items: center; min-width: 0; padding: 2px 2px 2px 0; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 8px; background: transparent; }
.ia-icon-input.is-editing { border-color: var(--dsw-alias-brand-primary); }
.ia-icon-input-label { flex: none; padding: 0 2px 0 9px; font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.ia-icon-input-control { flex: 1 1 auto; width: auto; min-width: 0; padding: 6px 4px 6px 6px; border: 0; border-radius: 0; background: transparent; }
.ia-icon-input-control:focus { border: 0; }
.ia-icon-input:not(.is-editing) .ia-icon-input-control { cursor: pointer; }
.ia-cos-card { flex-direction: column; align-items: stretch; gap: 10px; }
.ia-cos-row { display: flex; align-items: center; gap: 10px; }
.ia-cos-row .ia-icon-input { flex: 1 1 0; min-width: 0; }
.ia-cos-row > .ia-schedule { flex: 1 1 0; min-width: 0; }
.ia-cos-actions { display: flex; align-items: center; gap: 8px; }
.ia-book-head { display: flex; align-items: center; gap: 10px; }
.ia-book-title { font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.ia-book-body { display: flex; gap: 16px; align-items: flex-start; }
.ia-book-content { flex: 1; min-width: 0; padding: 16px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.ia-book-toc { width: 200px; flex: none; display: flex; flex-direction: column; gap: 2px; padding: 12px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); position: sticky; top: 0; max-height: 70vh; overflow: auto; }
.ia-book-toc-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary); margin-bottom: 4px; }
.ia-toc-item { display: block; width: 100%; padding: 6px 8px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; text-align: left; cursor: pointer; }
.ia-toc-item:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.ia-toc-item.is-active { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-brand-primary); }
.ia-md { display: flex; flex-direction: column; gap: 8px; font-size: 13px; line-height: 1.7; color: var(--dsw-alias-label-primary); }
.ia-md-heading { margin: 4px 0 2px; font-weight: 600; line-height: 1.4; }
.ia-md-p { margin: 0; }
.ia-md-list { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 4px; }
.ia-md-code { margin: 0; padding: 10px 12px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); overflow-x: auto; font-size: 12px; line-height: 1.5; }
.ia-md-code-inline { padding: 1px 5px; border-radius: 5px; background: var(--dsw-alias-bg-layer-2); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; }
.ia-md-quote { margin: 0; padding: 6px 10px; border-left: 3px solid var(--dsw-alias-border-l2, var(--dsw-alias-border-l1)); color: var(--dsw-alias-label-secondary); }
.ia-md-hr { border: 0; border-top: 0.5px solid var(--dsw-alias-border-l1); margin: 4px 0; }
`;

    /* ------------------------------------------------------------------ */
    /*                              plugin body                            */
    /* ------------------------------------------------------------------ */

    return {
      inject: ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);

        ctx.effect(
          () => ctx.locale.register(NS, { zh, en }),
          'interview-assistant: dictionaries',
        );

        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.plugin = TYPE_ID;
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        }, 'interview-assistant: styles');

        ctx.effect(
          () =>
            ctx.sidebarRightTabs.register({
              id: TYPE_ID,
              kind: KIND,
              title: () => t('tab.title'),
              guide: [
                {
                  id: 'interview-assistant',
                  order: 41,
                  title: () => t('guide.title'),
                  description: () => t('guide.description'),
                  icon: AppGlyph,
                },
              ],
            }),
          'interview-assistant: tab type',
        );

        ctx.effect(
          () =>
            ctx.slots.inject('sidebar.right.tab.guide.entry', () =>
              ctx.slots.register(
                {
                  name: 'sidebar.right.tab.guide.entry',
                  key: TYPE_ID,
                  locale: NS,
                  inject: () => ({
                    openTab: (options) => ctx.sidebarRight.openTab(KIND, options),
                  }),
                },
                InterviewGuide,
              ),
            ),
          'interview-assistant: start-page entry',
        );

        ctx.effect(
          () =>
            ctx.slots.inject('sidebar.right.pane.tab', () =>
              ctx.slots.register(
                { name: 'sidebar.right.pane.tab', key: TYPE_ID, locale: NS },
                InterviewBody,
              ),
            ),
          'interview-assistant: tab body',
        );

        ctx.effect(
          () =>
            ctx.slots.inject('sidebar.right.pane.tab.title', () =>
              ctx.slots.register(
                { name: 'sidebar.right.pane.tab.title', key: TYPE_ID, locale: NS },
                InterviewTitle,
              ),
            ),
          'interview-assistant: tab title',
        );

        ctx.effect(
          () =>
            ctx.slots.inject('sidebar.panellist', () =>
              ctx.slots.register(
                {
                  name: 'sidebar.panellist',
                  id: PANEL_ID,
                  order: 21,
                  locale: NS,
                  label: () => t('panel.label'),
                },
                InterviewPanelIcon,
              ),
            ),
          'interview-assistant: sidebar panel entry',
        );

        ctx.effect(
          () =>
            ctx.slots.inject('main', () =>
              ctx.slots.register(
                { name: 'main', key: PANEL_ID, locale: NS },
                InterviewPanelPage,
              ),
            ),
          'interview-assistant: main panel page',
        );
      },
    };
  },
});
