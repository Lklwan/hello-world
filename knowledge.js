// 智识壁纸 - 知识数据库
// 涵盖计算机科学、网络、人工智能底层原理与最佳实践

const KNOWLEDGE_DB = [
  // ===== 计算机科学基础 =====
  {
    category: "计算机科学",
    icon: "💻",
    title: "冯·诺依曼架构",
    content: "现代计算机五大组件：运算器、控制器、存储器、输入设备、输出设备。核心思想：程序和数据都以二进制存储在同一内存中，按地址顺序执行指令。",
    keyPoint: "存储程序 = 数据与指令统一编址",
    source: "John von Neumann, 1945"
  },
  {
    category: "计算机科学",
    icon: "💻",
    title: "时间复杂度速查",
    content: "O(1) 哈希表查找\nO(log n) 二分查找\nO(n) 线性遍历\nO(n log n) 归并/快速排序\nO(n²) 冒泡/插入排序\nO(2ⁿ) 递归斐波那契",
    keyPoint: "优化算法的第一步：识别瓶颈复杂度",
    source: "Algorithm Design Manual"
  },
  {
    category: "计算机科学",
    icon: "💻",
    title: "进程 vs 线程 vs 协程",
    content: "进程：独立内存空间，系统资源分配单位\n线程：共享进程内存，CPU调度基本单位\n协程：用户态轻量级线程，主动让出执行权",
    keyPoint: "进程隔离安全，线程共享高效，协程轻量灵活",
    source: "Operating System Concepts"
  },
  {
    category: "计算机科学",
    icon: "💻",
    title: "缓存的三大问题",
    content: "缓存穿透：查询不存在的数据→布隆过滤器\n缓存击穿：热点key过期→互斥锁/永不过期\n缓存雪崩：大批key同时过期→随机过期时间",
    keyPoint: "缓存是性能银弹，但需要应对边界情况",
    source: "系统设计最佳实践"
  },
  {
    category: "计算机科学",
    icon: "💻",
    title: "SOLID 设计原则",
    content: "S - 单一职责：一个类只做一件事\nO - 开闭原则：对扩展开放，对修改关闭\nL - 里氏替换：子类可替换父类\nI - 接口隔离：细粒度接口优于大接口\nD - 依赖倒置：依赖抽象而非具体",
    keyPoint: "写出可维护代码的五条黄金法则",
    source: "Robert C. Martin"
  },
  {
    category: "计算机科学",
    icon: "💻",
    title: "死锁的四个条件",
    content: "1. 互斥：资源只能被一个进程持有\n2. 持有并等待：持有资源同时请求新资源\n3. 不可剥夺：已分配资源不能被强行收回\n4. 循环等待：进程间形成环形等待链",
    keyPoint: "破坏任一条件即可避免死锁",
    source: "Coffman et al. 1971"
  },
  {
    category: "计算机科学",
    icon: "💻",
    title: "哈希表原理",
    content: "通过哈希函数将 key 映射到数组下标，实现 O(1) 查找。冲突解决：链地址法（链表）或开放寻址法（线性探测）。负载因子超过阈值时需要扩容 rehash。",
    keyPoint: "空间换时间的经典范例",
    source: "数据结构基础"
  },
  {
    category: "计算机科学",
    icon: "💻",
    title: "编译器工作流程",
    content: "源代码 → 词法分析(Token)\n→ 语法分析(AST)\n→ 语义分析(类型检查)\n→ 中间代码生成(IR)\n→ 优化\n→ 目标代码生成",
    keyPoint: "理解编译流程让你写出更高效的代码",
    source: "Dragon Book"
  },

  // ===== 网络协议 =====
  {
    category: "网络协议",
    icon: "🌐",
    title: "TCP 三次握手",
    content: "客户端 → SYN → 服务端\n服务端 → SYN+ACK → 客户端\n客户端 → ACK → 服务端\n\n为什么不是两次？防止已失效的连接请求到达服务器造成资源浪费。",
    keyPoint: "三次握手的本质：确认双方收发能力正常",
    source: "RFC 793 - TCP"
  },
  {
    category: "网络协议",
    icon: "🌐",
    title: "HTTP/1.1 vs HTTP/2 vs HTTP/3",
    content: "HTTP/1.1：文本协议，队头阻塞\nHTTP/2：二进制帧，多路复用，头部压缩，服务器推送\nHTTP/3：基于QUIC(UDP)，解决TCP队头阻塞，0-RTT连接",
    keyPoint: "每一代都在解决上一代的性能瓶颈",
    source: "Web 协议演进史"
  },
  {
    category: "网络协议",
    icon: "🌐",
    title: "DNS 解析全过程",
    content: "浏览器缓存 → 系统缓存 → 路由器缓存\n→ 本地DNS服务器 → 根域名服务器\n→ 顶级域名服务器(.com)\n→ 权威域名服务器\n→ 返回IP地址并缓存",
    keyPoint: "一次DNS查询可能经过多级缓存和递归",
    source: "RFC 1034/1035"
  },
  {
    category: "网络协议",
    icon: "🌐",
    title: "HTTPS 加密原理",
    content: "1. 客户端发送支持的加密套件列表\n2. 服务端返回证书+选定加密套件\n3. 客户端验证证书（CA信任链）\n4. 通过非对称加密交换对称密钥\n5. 后续通信使用对称加密（AES等）",
    keyPoint: "非对称加密交换密钥 + 对称加密传输数据",
    source: "TLS 1.3 / RFC 8446"
  },
  {
    category: "网络协议",
    icon: "🌐",
    title: "OSI 七层模型",
    content: "7.应用层 → HTTP/FTP/SMTP\n6.表示层 → 加密/压缩/编码\n5.会话层 → 建立/管理会话\n4.传输层 → TCP/UDP\n3.网络层 → IP/路由\n2.数据链路层 → MAC/以太网\n1.物理层 → 电信号/光纤",
    keyPoint: "实际中常用TCP/IP四层模型：应用/传输/网络/链路",
    source: "ISO 7498"
  },
  {
    category: "网络协议",
    icon: "🌐",
    title: "WebSocket 协议",
    content: "基于HTTP升级的全双工通信协议。\n握手：HTTP Upgrade请求 → 101切换协议\n特点：持久连接、双向实时通信、低开销帧格式\n适用：聊天、实时通知、在线游戏、股票行情",
    keyPoint: "HTTP轮询的终极替代方案",
    source: "RFC 6455"
  },
  {
    category: "网络协议",
    icon: "🌐",
    title: "CDN 加速原理",
    content: "用户请求 → DNS智能解析\n→ 返回最近边缘节点IP\n→ 边缘节点有缓存？直接返回\n→ 无缓存？回源获取并缓存\n\n关键技术：DNS负载均衡、边缘缓存、内容预热",
    keyPoint: "让内容离用户更近 = 更快的访问速度",
    source: "CDN架构设计"
  },
  {
    category: "网络协议",
    icon: "🌐",
    title: "TCP 拥塞控制",
    content: "慢启动：窗口指数增长\n拥塞避免：窗口线性增长\n快重传：3次重复ACK立即重传\n快恢复：窗口减半而非归零\n\n现代算法：BBR基于带宽和RTT估算",
    keyPoint: "TCP的艺术：既要跑满带宽又不能拥塞",
    source: "RFC 5681 / Google BBR"
  },

  // ===== 人工智能 =====
  {
    category: "人工智能",
    icon: "🤖",
    title: "Transformer 架构核心",
    content: "自注意力机制：Q·K转置/√dk → Softmax → ×V\n\n每个token能\"看到\"序列中所有其他token的信息。多头注意力让模型从不同子空间学习不同模式。位置编码弥补无序性。",
    keyPoint: "Attention Is All You Need — 一切始于注意力",
    source: "Vaswani et al. 2017"
  },
  {
    category: "人工智能",
    icon: "🤖",
    title: "反向传播算法",
    content: "前向传播：输入→隐藏层→输出→计算损失\n反向传播：损失→链式法则逐层求梯度\n参数更新：θ = θ - lr × ∂Loss/∂θ\n\n本质：用微积分链式法则高效计算所有参数的梯度",
    keyPoint: "深度学习训练的数学基石",
    source: "Rumelhart et al. 1986"
  },
  {
    category: "人工智能",
    icon: "🤖",
    title: "大语言模型(LLM)原理",
    content: "训练过程：\n1. 预训练：大规模语料上预测下一个token\n2. SFT：用指令数据监督微调\n3. RLHF：人类反馈强化学习对齐价值观\n\n推理：自回归逐token生成，每次预测最可能的下一个词",
    keyPoint: "LLM本质是超大规模的条件概率模型",
    source: "GPT/Claude/LLaMA系列"
  },
  {
    category: "人工智能",
    icon: "🤖",
    title: "梯度下降三兄弟",
    content: "BGD(批量)：全部数据算一次梯度，精确但慢\nSGD(随机)：单样本更新，快但震荡\nMini-batch：折中方案，实践中最常用\n\n优化器进化：SGD → Momentum → Adam",
    keyPoint: "Adam = 自适应学习率 + 动量，几乎是默认选择",
    source: "Deep Learning优化"
  },
  {
    category: "人工智能",
    icon: "🤖",
    title: "卷积神经网络(CNN)",
    content: "卷积层：局部感受野+权值共享→提取特征\n池化层：下采样→减少参数+防止过拟合\n全连接层：高级特征→分类结果\n\n设计思想：局部连接 → 平移不变性",
    keyPoint: "图像识别的基石：从像素到语义的层级抽象",
    source: "LeCun et al. / AlexNet"
  },
  {
    category: "人工智能",
    icon: "🤖",
    title: "RAG 检索增强生成",
    content: "问题 → Embedding向量化\n→ 向量数据库检索相关文档\n→ 将检索结果作为上下文\n→ LLM基于上下文生成回答\n\n优势：减少幻觉、知识可更新、可溯源",
    keyPoint: "让LLM拥有实时知识的最实用方案",
    source: "Lewis et al. 2020"
  },
  {
    category: "人工智能",
    icon: "🤖",
    title: "注意力机制直觉理解",
    content: "Query：\"我在找什么？\"\nKey：\"我有什么信息？\"\nValue：\"我的具体内容是什么？\"\n\n相似度高的K-V对获得更高权重。\n就像在图书馆搜索(Q)书目(K)取书(V)。",
    keyPoint: "注意力 = 加权求和，权重由相关性决定",
    source: "Attention机制详解"
  },
  {
    category: "人工智能",
    icon: "🤖",
    title: "过拟合 vs 欠拟合",
    content: "欠拟合：模型太简单→训练和测试都差\n过拟合：模型太复杂→训练好测试差\n\n解决过拟合：正则化(L1/L2)、Dropout、数据增强、早停、减小模型\n解决欠拟合：增大模型、增加特征、减少正则化",
    keyPoint: "机器学习的核心挑战：泛化能力",
    source: "统计学习理论"
  },

  // ===== 最佳实践 =====
  {
    category: "最佳实践",
    icon: "⚡",
    title: "Git 工作流最佳实践",
    content: "• main 永远可部署\n• feature分支开发新功能\n• 提交信息：type(scope): description\n• 小而频繁地提交，每个提交做一件事\n• PR前rebase保持线性历史\n• Code Review是质量的最后防线",
    keyPoint: "好的Git习惯 = 团队协作的基石",
    source: "Git Flow / GitHub Flow"
  },
  {
    category: "最佳实践",
    icon: "⚡",
    title: "API 设计黄金法则",
    content: "• 使用名词而非动词：/users 而非 /getUsers\n• 版本控制：/api/v1/resources\n• 合理使用HTTP状态码(200/201/400/404/500)\n• 分页：limit + offset 或 cursor\n• 幂等性：相同请求产生相同结果",
    keyPoint: "好的API像好的笑话——不需要解释",
    source: "RESTful API 设计指南"
  },
  {
    category: "最佳实践",
    icon: "⚡",
    title: "数据库索引原则",
    content: "• 在WHERE/JOIN/ORDER BY的列上建索引\n• 联合索引遵循最左前缀原则\n• 区分度高的列更适合索引\n• 避免在索引列上使用函数\n• 覆盖索引避免回表\n• 定期分析慢查询日志",
    keyPoint: "索引不是越多越好——写入性能是代价",
    source: "High Performance MySQL"
  },
  {
    category: "最佳实践",
    icon: "⚡",
    title: "安全编码十诫",
    content: "1. 永远不信任用户输入\n2. 使用参数化查询防SQL注入\n3. 转义输出防XSS\n4. 密码用bcrypt/argon2哈希\n5. HTTPS everywhere\n6. 最小权限原则\n7. 不在前端存敏感数据",
    keyPoint: "安全不是功能，是每一行代码的习惯",
    source: "OWASP Top 10"
  },
  {
    category: "最佳实践",
    icon: "⚡",
    title: "微服务设计原则",
    content: "• 单一职责：一个服务只做一件事\n• 独立部署：服务间松耦合\n• 去中心化治理：每个服务选合适的技术栈\n• 容错设计：熔断/限流/降级\n• 可观测性：日志/指标/链路追踪",
    keyPoint: "微服务不是目标，解决复杂度才是",
    source: "Building Microservices"
  },
  {
    category: "最佳实践",
    icon: "⚡",
    title: "代码审查 Checklist",
    content: "✓ 代码是否清晰可读？\n✓ 是否有明显的bug或边界情况？\n✓ 是否有安全隐患？\n✓ 性能是否可接受？\n✓ 测试覆盖是否充分？\n✓ 是否符合团队编码规范？\n✓ 变更范围是否合理？",
    keyPoint: "Code Review不是找茬，是知识共享",
    source: "Google Engineering Practices"
  },
  {
    category: "最佳实践",
    icon: "⚡",
    title: "系统设计面试框架",
    content: "1. 需求澄清（功能+非功能）\n2. 容量估算（QPS/存储/带宽）\n3. 高层架构设计\n4. 核心组件详细设计\n5. 扩展性讨论（缓存/分片/CDN）\n6. 监控告警方案",
    keyPoint: "先宏观再微观，先核心再边缘",
    source: "System Design Interview"
  },
  {
    category: "最佳实践",
    icon: "⚡",
    title: "Docker 最佳实践",
    content: "• 使用多阶段构建减小镜像体积\n• 一个容器只运行一个进程\n• 利用构建缓存：不变层在前\n• 使用.dockerignore排除无关文件\n• 不以root运行应用\n• 固定基础镜像版本标签",
    keyPoint: "小镜像 + 少层数 + 非root = 安全高效",
    source: "Docker Official Docs"
  },

  // ===== 操作系统 =====
  {
    category: "操作系统",
    icon: "🖥️",
    title: "虚拟内存机制",
    content: "每个进程拥有独立的虚拟地址空间。\n页表：虚拟页号 → 物理帧号\n缺页中断：访问未在内存的页→从磁盘加载\nTLB：页表缓存，加速地址翻译\n\n页面置换：LRU/FIFO/Clock算法",
    keyPoint: "让每个进程以为自己独占全部内存",
    source: "CSAPP 第9章"
  },
  {
    category: "操作系统",
    icon: "🖥️",
    title: "Linux 文件系统层次",
    content: "/ ─ 根目录\n├─ /bin  基本命令\n├─ /etc  配置文件\n├─ /home 用户目录\n├─ /var  可变数据(日志)\n├─ /proc 进程信息(虚拟)\n├─ /dev  设备文件\n└─ /tmp  临时文件",
    keyPoint: "Linux哲学：一切皆文件",
    source: "FHS标准"
  },

  // ===== 数据库 =====
  {
    category: "数据库",
    icon: "🗄️",
    title: "事务ACID特性",
    content: "A-原子性：全部成功或全部回滚\nC-一致性：事务前后数据状态合法\nI-隔离性：并发事务互不干扰\nD-持久性：提交后数据永久保存\n\n隔离级别：读未提交<读已提交<可重复读<串行化",
    keyPoint: "ACID是关系数据库的可靠性基石",
    source: "Database System Concepts"
  },
  {
    category: "数据库",
    icon: "🗄️",
    title: "SQL vs NoSQL 选择指南",
    content: "选SQL：强一致性、复杂查询、事务支持\n→ MySQL, PostgreSQL\n\n选NoSQL：高扩展性、灵活schema、海量数据\n→ MongoDB(文档), Redis(KV)\n→ Cassandra(列), Neo4j(图)",
    keyPoint: "没有银弹，根据数据模型和查询模式选择",
    source: "数据库选型指南"
  },

  // ===== 分布式系统 =====
  {
    category: "分布式系统",
    icon: "🔗",
    title: "CAP 定理",
    content: "分布式系统最多同时满足两个：\nC-一致性：所有节点数据相同\nA-可用性：每个请求都能得到响应\nP-分区容忍性：网络分区时仍能运行\n\n实际中P必须保证，所以是CP或AP的选择",
    keyPoint: "CA/CP/AP — 不可能三角的工程取舍",
    source: "Eric Brewer, 2000"
  },
  {
    category: "分布式系统",
    icon: "🔗",
    title: "一致性哈希",
    content: "将哈希空间组织成环形。\n节点和数据都映射到环上。\n数据归属：顺时针找到的第一个节点。\n\n增删节点只影响相邻区间，而非全部重新映射。虚拟节点解决数据倾斜。",
    keyPoint: "分布式缓存扩缩容的优雅方案",
    source: "Karger et al. 1997"
  },

  // ===== 前端 =====
  {
    category: "前端开发",
    icon: "🎨",
    title: "浏览器渲染流水线",
    content: "HTML → DOM树\nCSS → CSSOM树\nDOM + CSSOM → 渲染树\n→ 布局(Layout/Reflow)\n→ 绘制(Paint)\n→ 合成(Composite)\n\n性能关键：减少重排重绘，利用GPU合成",
    keyPoint: "理解渲染流水线是前端性能优化的基础",
    source: "Chrome DevTools文档"
  },
  {
    category: "前端开发",
    icon: "🎨",
    title: "React 核心原理",
    content: "虚拟DOM：JS对象描述UI树\nDiff算法：O(n)对比新旧虚拟DOM\n调和(Reconciliation)：最小化真实DOM操作\nFiber架构：可中断的异步渲染\nHooks：函数组件的状态管理",
    keyPoint: "声明式UI + 高效更新 = React的制胜之道",
    source: "React Official Docs"
  }
];

// 配色方案
const COLOR_THEMES = [
  { bg: "#0a0a1a", primary: "#00d4ff", secondary: "#0099cc", accent: "#00ffaa", text: "#e0f0ff", name: "深海蓝" },
  { bg: "#0d1117", primary: "#58a6ff", secondary: "#388bfd", accent: "#3fb950", text: "#c9d1d9", name: "GitHub暗夜" },
  { bg: "#1a0a2e", primary: "#a855f7", secondary: "#7c3aed", accent: "#f472b6", text: "#e8d5f5", name: "星空紫" },
  { bg: "#0a192f", primary: "#64ffda", secondary: "#00bcd4", accent: "#ffd54f", text: "#ccd6f6", name: "极客绿" },
  { bg: "#1c1c1e", primary: "#ff6b6b", secondary: "#ee5a24", accent: "#feca57", text: "#f0e6d3", name: "暖橙" },
  { bg: "#0f0f0f", primary: "#e2e8f0", secondary: "#a0aec0", accent: "#f6ad55", text: "#edf2f7", name: "极简黑" },
  { bg: "#172554", primary: "#60a5fa", secondary: "#3b82f6", accent: "#fbbf24", text: "#dbeafe", name: "午夜蓝" },
  { bg: "#1a1a2e", primary: "#e94560", secondary: "#c23152", accent: "#00fff5", text: "#eaeaea", name: "赛博朋克" },
];

if (typeof module !== 'undefined') module.exports = { KNOWLEDGE_DB, COLOR_THEMES };
