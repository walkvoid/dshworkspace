/**
 * Knowledge-review content for the 面试助手 plugin.
 *
 * Each topic is a mini "e-book": a list of sections whose `content` is
 * Markdown. The client renders it with its own lightweight Markdown renderer,
 * so no third-party parser is needed.
 */

export const KNOWLEDGE = {
  network: {
    id: 'network',
    title: '网络知识',
    description: '计算机网络核心概念与常见面试题',
    sections: [
      {
        id: 'layers',
        title: '网络分层模型',
        content: `## OSI 七层模型

从上到下依次是：

- 应用层：为应用提供网络服务（HTTP、DNS、FTP）
- 表示层：数据格式转换、加密、压缩
- 会话层：建立、管理、终止会话
- 传输层：端到端的数据传输（TCP、UDP）
- 网络层：寻址与路由（IP、ICMP）
- 数据链路层：帧的传输与差错控制（MAC）
- 物理层：比特流的传输介质与信号

## TCP/IP 四层模型

- 应用层（对应 OSI 应用/表示/会话层）
- 传输层（对应 OSI 传输层）
- 网际层（对应 OSI 网络层）
- 网络接口层（对应 OSI 数据链路层与物理层）

面试常问：为什么 TCP/IP 模型比 OSI 更实用？因为 OSI 层次划分过细、实现复杂，而 TCP/IP 更贴近实际协议栈，且已成为事实标准。`,
      },
      {
        id: 'tcp-handshake',
        title: 'TCP 三次握手与四次挥手',
        content: `## 三次握手

1. 客户端发送 SYN（同步序列号）
2. 服务端回复 SYN + ACK
3. 客户端回复 ACK，连接建立

为什么是三次而不是两次？两次握手无法确认双方的收发能力，也无法防止旧的重复连接请求导致服务端资源被错误占用。

## 四次挥手

1. 主动方发送 FIN
2. 被动方回复 ACK（此时被动方仍可继续发送数据）
3. 被动方发送 FIN
4. 主动方回复 ACK，进入 TIME_WAIT

TIME_WAIT 状态等待 2MSL 的作用：确保最后一个 ACK 能到达对端，且让本连接内所有报文在网络中消失，避免影响下一个使用相同端口的新连接。`,
      },
      {
        id: 'tcp-vs-udp',
        title: 'TCP 与 UDP',
        content: `## TCP

- 面向连接、可靠传输
- 有序、有流量控制与拥塞控制
- 面向字节流
- 开销较大，适用于文件传输、HTTP、数据库连接

## UDP

- 无连接、尽力而为
- 不保证可靠与有序
- 面向报文，保留消息边界
- 开销小、延迟低，适用于音视频通话、DNS、广播

补充：QUIC 基于 UDP，在应用层实现了可靠传输与拥塞控制，兼顾了 UDP 的低延迟与 TCP 的可靠性。`,
      },
      {
        id: 'http-https',
        title: 'HTTP 与 HTTPS',
        content: `## HTTP

- 无状态协议，请求/响应模型
- 常见方法：GET、POST、PUT、DELETE、PATCH、HEAD、OPTIONS
- 常见状态码：
  - 2xx 成功（200、201、204）
  - 3xx 重定向（301 永久、302 临时、304 未修改）
  - 4xx 客户端错误（400、401、403、404）
  - 5xx 服务端错误（500、502、503）

## HTTPS

HTTP + TLS/SSL，提供加密、身份认证与数据完整性。

简要握手过程：客户端发送 ClientHello → 服务端返回证书与 ServerHello → 双方协商密钥（RSA 或 ECDHE）→ 之后用对称密钥加密通信。

## HTTP/1.1 与 HTTP/2

HTTP/1.1 支持持久连接与管道化，但存在队头阻塞；HTTP/2 引入多路复用、头部压缩（HPACK）、二进制分帧与服务器推送。`,
      },
      {
        id: 'troubleshoot',
        title: '常用网络排查命令',
        content: `## 常见命令

- **ping**：测试连通性与往返时延（ICMP）
- **traceroute / tracert**：追踪数据包经过的路由节点
- **netstat**：查看网络连接、路由表、端口占用
- **ss**：比 netstat 更快的 socket 统计工具
- **curl**：发送 HTTP 请求，查看响应头与内容
- **dig / nslookup**：DNS 解析查询
- **tcpdump**：抓包分析

## 排查思路

先确认是否连通（ping），再确认端口是否可达（telnet/nc），再确认应用层协议是否正确（curl），最后用抓包定位细节。`,
      },
    ],
  },
  java: {
    id: 'java',
    title: 'Java 并发编程',
    description: 'Java 多线程、锁与并发工具',
    sections: [
      {
        id: 'thread-basics',
        title: '线程基础',
        content: `## 线程与进程

进程是资源分配的基本单位，线程是 CPU 调度的基本单位。一个进程可以包含多个线程，线程间共享进程的堆与方法区，各自拥有独立的栈与程序计数器。

## 创建线程的方式

- 继承 Thread 并重写 run()
- 实现 Runnable 接口
- 实现 Callable 接口，配合 FutureTask 获取返回值
- 使用线程池

推荐使用实现接口的方式，避免单继承限制，且任务与线程解耦。

## 线程状态

NEW → RUNNABLE → BLOCKED / WAITING / TIMED_WAITING → TERMINATED。

**start()** 用于启动线程（进入就绪态），**run()** 只是普通方法调用；**sleep()** 不释放锁，**wait()** 会释放锁。`,
      },
      {
        id: 'synchronized',
        title: 'synchronized 与锁',
        content: `## synchronized

- 修饰方法：锁住当前实例（this）或 Class 对象（静态方法）
- 修饰代码块：锁住指定对象
- 可重入：同一线程可重复获取同一把锁

## 锁升级（JDK 6 之后）

无锁 → 偏向锁 → 轻量级锁（CAS 自旋）→ 重量级锁（操作系统互斥量）。

## 与 Lock 的区别

- synchronized 是 JVM 层面的隐式锁，自动加锁/释放；Lock 是 API 层显式锁
- Lock 支持可中断获取、超时获取、公平锁、多个条件队列
- ReentrantLock 需要手动 unlock（一般放 finally 中）

## 死锁

四个必要条件：互斥、请求与保持、不可剥夺、循环等待。破坏其中一个即可避免死锁。`,
      },
      {
        id: 'volatile',
        title: 'volatile 与内存模型',
        content: `## 可见性与有序性

volatile 保证：

- 可见性：一个线程对 volatile 变量的修改，对其他线程立即可见
- 有序性：禁止指令重排序（通过内存屏障）

注意：volatile **不保证原子性**（如 i++ 不是原子操作）。

## JMM（Java 内存模型）

每个线程有自己的工作内存，主内存是共享的。变量读写在主内存与工作内存之间同步。volatile 通过写后刷新到主内存、读前从主内存读取来保证可见性。

## happens-before 原则

- 程序次序规则：同一线程内，前面的操作先行发生于后面的操作
- volatile 规则：写操作先行发生于后续的读操作
- 锁规则：解锁先行发生于之后的加锁
- 传递性：A 先行于 B，B 先行于 C，则 A 先行于 C`,
      },
      {
        id: 'juc',
        title: 'JUC 并发工具',
        content: `## 常用工具

- **原子类**：AtomicInteger、AtomicReference 等，基于 CAS 实现无锁更新
- **线程池**：ThreadPoolExecutor，核心参数有核心线程数、最大线程数、存活时间、工作队列、拒绝策略
- **CountDownLatch**：等待一组任务完成
- **CyclicBarrier**：一组线程互相等待到同一屏障点
- **Semaphore**：控制同时访问资源的线程数
- **ConcurrentHashMap**：分段锁 / CAS 实现的高并发 Map
- **AQS**：AbstractQueuedSynchronizer，ReentrantLock、Semaphore 等的底层框架

## CAS

Compare-And-Swap：比较并交换，CPU 层面的原子指令。缺点是 ABA 问题与自旋开销。`,
      },
      {
        id: 'concurrency-issues',
        title: '并发问题与排查',
        content: `## 常见问题

- 竞态条件：结果依赖线程执行顺序
- 死锁：互相等待对方持有的锁
- 活锁：线程不断改变状态，但无法推进
- 饥饿：低优先级线程长期得不到执行

## 排查手段

- jstack：打印线程堆栈，分析死锁与阻塞
- jps：查看 Java 进程
- jstat：查看 GC 与内存
- jmap：导出堆内存
- jconsole / VisualVM / Arthas：可视化监控与诊断

## 避免并发问题的建议

缩小锁范围、尽量使用不可变对象、优先使用并发容器与原子类、避免在锁内做耗时操作。`,
      },
    ],
  },
  mysql: {
    id: 'mysql',
    title: 'MySQL 数据库',
    description: '存储引擎、索引、事务与优化',
    sections: [
      {
        id: 'innodb',
        title: '存储引擎与 InnoDB',
        content: `## 常见存储引擎

- **InnoDB**：默认引擎，支持事务、行级锁、外键、MVCC
- **MyISAM**：不支持事务，表级锁，适合只读场景
- **Memory**：数据存内存，重启丢失

## InnoDB 特点

- 数据以聚簇索引组织（主键叶子节点存整行数据）
- 支持事务与崩溃恢复（redo log、undo log、doublewrite）
- 行级锁，并发性能好

## 页与 Buffer Pool

数据按页（默认 16KB）读取，Buffer Pool 缓存热点页，通过脏页刷盘机制写回磁盘。`,
      },
      {
        id: 'index',
        title: '索引与 B+ 树',
        content: `## 索引类型

- 主键索引（聚簇索引）
- 唯一索引、普通索引
- 联合索引
- 全文索引、空间索引

## B+ 树

非叶子节点只存键与指针，叶子节点存完整数据且通过链表相连。特点是：

- 每个节点能存更多键，树更矮，磁盘 IO 次数少
- 范围查询只需遍历叶子链表，效率高

## 联合索引与最左前缀

联合索引 (a, b, c) 只有在查询条件包含最左列（a）时才能命中；范围查询会中断后续列的使用。

## 回表与覆盖索引

二级索引叶子节点存主键，若查询需要其它列，需要回表查主键索引；若查询列都在索引中（覆盖索引），则无需回表。`,
      },
      {
        id: 'transaction',
        title: '事务与隔离级别',
        content: `## ACID

- 原子性（Atomicity）
- 一致性（Consistency）
- 隔离性（Isolation）
- 持久性（Durability）

## 隔离级别

- 读未提交：出现脏读
- 读已提交：解决脏读，出现不可重复读
- 可重复读（InnoDB 默认）：解决不可重复读，可能出现幻读
- 串行化：最高隔离级别，性能最差

## 并发问题

脏读、不可重复读、幻读。InnoDB 通过 MVCC + 间隙锁（Next-Key Lock）在可重复读下基本解决了幻读。`,
      },
      {
        id: 'mvcc',
        title: 'MVCC 与锁',
        content: `## MVCC

多版本并发控制：通过隐藏列（事务 id、回滚指针）与 undo log 保存行的多个版本。读操作不加锁，读到的是符合事务隔离级别的快照版本。

## 锁的类型

- 共享锁（S）：读锁，可多个事务同时持有
- 排他锁（X）：写锁，互斥
- 记录锁：锁单行
- 间隙锁：锁区间，防止插入（解决幻读）
- Next-Key Lock：记录锁 + 间隙锁

## 乐观锁与悲观锁

悲观锁：加锁后操作（如 select ... for update）；乐观锁：先不加锁，提交时校验版本号（CAS 思想）。`,
      },
      {
        id: 'optimize',
        title: '慢查询与优化',
        content: `## 定位慢查询

- 开启慢查询日志，设置 long_query_time
- 使用 EXPLAIN 分析执行计划，关注 type、key、rows、Extra

## 常见优化

- 避免 select *，只查需要的列
- 为高频查询条件建索引
- 避免在索引列上使用函数或隐式类型转换
- 分页深翻页使用延迟关联或游标
- 大表考虑分区或分库分表
- 合理设置 Buffer Pool、连接池与连接超时

## EXPLAIN 关注点

type 从好到差：system > const > eq_ref > ref > range > index > ALL。出现 Using filesort、Using temporary 时需重点优化。`,
      },
    ],
  },
  redis: {
    id: 'redis',
    title: 'Redis 缓存',
    description: 'Redis 数据结构、缓存问题与持久化',
    sections: [
      {
        id: 'redis-basics',
        title: '基础与数据结构',
        content: `## 是什么

Redis 是一个基于内存的键值存储数据库，支持多种数据结构，常用于缓存、分布式锁、排行榜、消息队列等场景。

## 常用数据结构

- 字符串 String：缓存、计数器
- 哈希 Hash：对象存储
- 列表 List：消息队列、最新列表
- 集合 Set：去重、交并集
- 有序集合 ZSet：排行榜、延迟队列
- 其它：Bitmap、HyperLogLog、Geo、Stream

## 为什么快

基于内存操作、高效的数据结构、IO 多路复用；6.0 之前网络 IO 为单线程，避免锁竞争。`,
      },
      {
        id: 'cache-problems',
        title: '缓存穿透、击穿、雪崩',
        content: `## 缓存穿透

查询一个根本不存在的数据，请求穿过缓存直达数据库。

解决：缓存空值（设短过期）、布隆过滤器、参数校验。

## 缓存击穿

某个热点 key 过期瞬间，大量请求同时打到数据库。

解决：互斥锁重建缓存、热点 key 永不过期（逻辑过期）。

## 缓存雪崩

大量 key 同时过期，或 Redis 宕机，导致请求全部打到数据库。

解决：过期时间加随机值、集群高可用、多级缓存、限流降级。`,
      },
      {
        id: 'cache-consistency',
        title: '缓存一致性',
        content: `## 常见方案

- 先更新数据库，再删除缓存（推荐）
- 延迟双删：先删缓存 → 更新数据库 → 延迟再删一次
- 先更新数据库，再更新缓存（并发下容易不一致）

## 兜底手段

- 设置缓存过期时间
- 消息队列异步重试删除
- 订阅数据库 binlog（如 Canal）异步更新缓存

## 一致性权衡

强一致性难保证，通常追求最终一致，用短过期 + 主动失效兜底。`,
      },
      {
        id: 'persistence',
        title: '持久化 RDB 与 AOF',
        content: `## RDB

快照方式，把某个时刻的内存数据写到磁盘。文件小、恢复快，但可能丢失最后一次快照之后的数据。

触发：save / bgsave、配置 save 规则、shutdown。

## AOF

追加写命令日志。数据更完整（可配置 everysec 每秒刷盘），但文件更大、恢复较慢。

AOF 重写：压缩历史命令，减少文件体积。

## 选择

- 对数据完整性要求高：RDB + AOF 混合（默认）
- 只做缓存、允许丢失：可关闭持久化`,
      },
      {
        id: 'expire-evict',
        title: '过期策略与内存淘汰',
        content: `## 过期删除策略

- 惰性删除：访问 key 时才检查是否过期
- 定期删除：周期性抽样检查并删除过期 key

两者结合使用，在 CPU 与内存之间做平衡。

## 内存淘汰策略（maxmemory-policy）

- noeviction：不淘汰，写入报错
- allkeys-lru：对所有 key 淘汰最近最少使用
- volatile-lru：只对设置了过期的 key 做 LRU
- allkeys-lfu / volatile-lfu：基于使用频率
- allkeys-random / volatile-random
- volatile-ttl：优先淘汰剩余过期时间短的 key

## 建议

缓存场景常用 allkeys-lru 或 allkeys-lfu。`,
      },
    ],
  },
  springboot: {
    id: 'springboot',
    title: 'Spring Boot',
    description: '自动配置、启动流程与常用注解',
    sections: [
      {
        id: 'autoconfig',
        title: '自动配置原理',
        content: `## 原理

核心是 @SpringBootApplication 里的 @EnableAutoConfiguration，配合 spring-boot-autoconfigure 模块，根据 classpath 与配置自动装配 Bean。

## 关键机制

- AutoConfiguration.imports 注册自动配置类
- @Conditional 系列注解按条件生效（@ConditionalOnClass、@ConditionalOnMissingBean、@ConditionalOnProperty）
- 外部化配置：application.yml / properties，通过 @ConfigurationProperties 绑定

## 自定义 starter

编写自动配置类 + 元数据配置 + 配置属性类，实现按需装配。`,
      },
      {
        id: 'startup',
        title: '启动流程',
        content: `## 大致流程

1. 创建 SpringApplication，推断应用类型
2. 加载 ApplicationListener 与 ApplicationContextInitializer
3. 准备 Environment
4. 创建 ApplicationContext
5. 执行 prepareContext（加载 bean 定义、执行初始化器）
6. refreshContext（核心：实例化 Bean、自动装配、启动内嵌容器）
7. afterRefresh 并发布就绪事件`,
      },
      {
        id: 'annotations',
        title: '常用注解',
        content: `## 核心注解

- @SpringBootApplication = @SpringBootConfiguration + @EnableAutoConfiguration + @ComponentScan
- @RestController = @Controller + @ResponseBody
- @ConfigurationProperties：绑定配置
- @Value：注入单个配置值
- @ConditionalOn*：条件装配
- @Async、@Scheduled：异步与定时任务

## 依赖注入

@Autowired、@Resource 按类型/名称注入；构造器注入更推荐。`,
      },
      {
        id: 'config',
        title: '配置文件与多环境',
        content: `## 配置优先级

命令行参数 > 环境变量 > application-{profile}.yml > application.yml > 默认值。

## 多环境

使用 spring.profiles.active 指定生效环境，或用 spring.profiles.include 引入。

## 常用配置

- server.port：端口
- spring.datasource.*：数据源
- spring.redis.*：Redis
- logging.level.*：日志级别`,
      },
      {
        id: 'container',
        title: '内嵌容器与打包部署',
        content: `## 内嵌容器

默认内嵌 Tomcat，也支持 Jetty、Undertow。通过 spring-boot-starter-web 引入。

## 打包

- jar 包：包含内嵌容器，java -jar 直接运行（默认）
- war 包：部署到外部容器

## 常用命令

- java -jar app.jar
- 指定参数：--server.port=8080
- spring-boot-maven-plugin 的 repackage 目标生成可执行 jar`,
      },
    ],
  },
};

export const KNOWLEDGE_LIST = [KNOWLEDGE.network, KNOWLEDGE.java, KNOWLEDGE.mysql, KNOWLEDGE.redis, KNOWLEDGE.springboot];
