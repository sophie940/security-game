// NovaCorp CTO V2.4 - 9 大清晰架构风险挑战（100% 完整中英双语 + 零剧透卡片 + 严格贴合课件）

window.UI_TEXT = {
  zh: {
    appTitle: "NovaCorp CTO · 信息安全架构决策树",
    appSubtitle: "扮演初创公司 CTO · 应对 9 大真实企业安全风险，先实操、再答辩、后上线验收",
    resolvedLabel: "已化解风险",
    securityScore: "架构防御度",
    roadmapBtn: "全景知识树",
    calcDrillBtn: "核心计算练兵",
    missionListTitle: "9 大企业安全风险挑战",
    missionListHint: "覆盖 Ch 1–11 全部考点，每关按真实工程步骤决策",
    welcomeTitle: "欢迎上任 CTO！请逐一排查并化解公司 9 大真实安全风险",
    welcomeDesc: "拒绝平铺刷题与提前剧透！每一关都按真实职场场景展开：先基于客观机制做选型，接着亲手完成互动实操，再接受同事原理追问，最后点击【上线应对风险】检验防线成败！",
    startM1: "开始挑战 1：防止 10GB 财务流水泄密",
    pathLabel: "决策路径：",
    tabLab: "1. 互动实操",
    tabQA: "2. 同事请教答辩",
    tabAttack: "3. 上线应对风险",
    stepBack: "← 退回上一层",
    nextMission: "下一项风险挑战 →",
    roadmapTitle: "COMP607 完整 9 大架构全景树（Ch 1–11）",
    drillTitle: "核心手算训练营（Caesar / Vigenère / DH / RSA / RAID 5 / RPO·RTO）",
    guideTitle: "CTO 决策树玩法攻略",
    selectedBranch: "已选分支：",
    prosTitle: "✅ 特点与优势 (Pros)",
    consTitle: "⚠️ 局限 / 注意事项 (Cons)",
    decisionLayer: "决策层",
    leafLayer: "落地选项",
    nextToQA: "下一步：2. 进入同事请教答辩 →",
    nextToRisk: "下一步：3. 上线应对风险 →",
    nextStageBtn: "继续下一环节：",
    deployPrompt: "完成互动实操与同事答辩后，点击下方按钮正式上线，检验它能否化解现实风险！",
    deployBtn: "⚡ 正式上线 · 检验能否应对风险",
    reviewTitle: "📊 上线复盘：",
    blockedTag: "🛡 已化解",
    breachedTag: "💥 失守暴露",
    resolvedTag: "✓ 风险已化解",
    scorePrefix: "当前评分",
    doneShort: "✓ 已达标",
    ranks: ["实习 CTO", "战术安全工程师", "技术主管 (Tech Lead)", "首席安全官 (CISO)"]
  },
  en: {
    appTitle: "NovaCorp CTO · Security Architecture Tree",
    appSubtitle: "Play as Startup CTO · Resolve 9 enterprise security risks via hands-on labs & live tests",
    resolvedLabel: "Risks Resolved",
    securityScore: "Defense Rating",
    roadmapBtn: "Full Mindmap",
    calcDrillBtn: "Calc Drills",
    missionListTitle: "9 Enterprise Security Risks",
    missionListHint: "Full Ch 1–11 syllabus · Clean staged workflows",
    welcomeTitle: "Welcome, CTO! Resolve All 9 Enterprise Security Risks",
    welcomeDesc: "No spoilers! Pick architectures based on objective mechanisms, complete interactive labs, answer colleague What & Why questions, then deploy to face live risks!",
    startM1: "Start M1: Protect 10GB Financial Logs",
    pathLabel: "Decision Path:",
    tabLab: "1. Interactive Lab",
    tabQA: "2. Colleague Q&A",
    tabAttack: "3. Deploy & Face Risk",
    stepBack: "← Step Back",
    nextMission: "Next Risk Mission →",
    roadmapTitle: "COMP607 Complete 9-Mission Architecture Map (Ch 1–11)",
    drillTitle: "Hands-on Calculation Drills (Caesar / Vigenère / DH / RSA / RAID 5 / RPO·RTO)",
    guideTitle: "How to Play",
    selectedBranch: "Selected Branch:",
    prosTitle: "✅ Strengths (Pros)",
    consTitle: "⚠️ Limitations / Risks (Cons)",
    decisionLayer: "Decision",
    leafLayer: "Solution",
    nextToQA: "Next: 2. Colleague Q&A →",
    nextToRisk: "Next: 3. Deploy & Face Risk →",
    nextStageBtn: "Continue to Next Step: ",
    deployPrompt: "After completing the lab and colleague Q&A, deploy this architecture to test it against real-world risks!",
    deployBtn: "⚡ Deploy Live · Test Against Risks",
    reviewTitle: "📊 Deployment Review: ",
    blockedTag: "🛡 MITIGATED",
    breachedTag: "💥 BREACHED",
    resolvedTag: "✓ Risk Mitigated",
    scorePrefix: "Score",
    doneShort: "✓ Passed",
    ranks: ["Intern CTO", "Tactical SecOps", "Tech Lead", "Chief InfoSec Officer (CISO)"]
  }
};

// =========================================================================
// 同事请教答辩题库（100% 完整双语，提交前隐藏要点，提交后揭晓）
// =========================================================================
window.QA_BANK = {
  caesar_mono: {
    speaker: { zh: "运维实习生小周", en: "Ops Intern Zhou" },
    question: {
      zh: "请教一下：什么是单表替换密码 (Mono-alphabetic Substitution)？它为什么容易被暴力破解 (Brute Force) 和频率分析 (Frequency Analysis) 攻破？",
      en: "What is a mono-alphabetic substitution cipher? How can it be broken by Brute Force and Frequency Analysis?"
    },
    keywords: [
      { label: { zh: "固定一对一字母映射", en: "Fixed one-to-one letter mapping" }, match: ["固定", "一一", "映射", "替换", "fixed", "one-to-one", "mono", "substitute"] },
      { label: { zh: "频率分析统计高频字母破译", en: "Frequency analysis matches common letters (E/T/A)" }, match: ["频率", "统计", "frequency", "letter", "common"] },
      { label: { zh: "暴力破解逐一尝试所有密钥", en: "Brute force tries every possible key" }, match: ["暴力", "穷举", "所有", "密钥", "brute", "every", "all", "25"] }
    ],
    refZh: "单表替换密码用固定映射表把每个明文字母替换为唯一密文字母（如 Caesar 移位仅 25 个有效密钥）。暴力破解是穷举所有可能密钥直到读出有意义明文；而单表替换保留了英文自然字母频率（如 E/T/A 最高），攻击者只需足够密文做频率分析即可破译。",
    refEn: "A mono-alphabetic substitution cipher maps each plaintext letter to one fixed ciphertext letter (Caesar has only 25 shift keys). Brute force tries every key until readable plaintext appears. Because natural letter frequencies (E/T/A) are preserved, an attacker with enough ciphertext breaks it via frequency analysis."
  },
  sub_vs_trans: {
    speaker: { zh: "运维实习生小周", en: "Ops Intern Zhou" },
    question: {
      zh: "维吉尼亚 (Vigenère) 和栅栏密码 (Rail Fence) 分别属于替换 (Substitution) 还是换位 (Transposition)？哪个能打散单字母频率？顺便解释 Kerckhoffs 原则。",
      en: "Are Vigenère and Rail Fence Substitution or Transposition ciphers? Which flattens single-letter frequencies, and what is Kerckhoffs's Principle?"
    },
    keywords: [
      { label: { zh: "维吉尼亚是多表替换(改字母、打散单字母频率)", en: "Vigenère is poly-alphabetic substitution (flattens frequencies)" }, match: ["多表", "替换", "打散", "poly", "vigenere", "substitution", "flatten"] },
      { label: { zh: "栅栏是换位(仅重排位置，字母频率完全不变)", en: "Rail Fence is transposition (rearranges order; frequencies unchanged)" }, match: ["换位", "置换", "顺序", "位置", "频率不变", "transposition", "rearrange", "order"] },
      { label: { zh: "Kerckhoffs 原则(安全依赖密钥而非算法保密)", en: "Kerckhoffs's Principle (security relies on key secrecy, not algorithm)" }, match: ["kerckhoffs", "柯克", "算法", "密钥", "secret key", "algorithm"] }
    ],
    refZh: "Vigenère 与 Caesar 同属替换密码 (Substitution)，其中 Vigenère 是多表替换，能打散单字母频率；Rail Fence 属于换位密码 (Transposition)，只按折线重排字母位置而不改变字母本身，所以密文字母频率与明文完全一致。根据 Kerckhoffs's Principle，密码安全应依赖密钥保密而非算法保密。",
    refEn: "Vigenère (like Caesar) is a Substitution cipher—specifically poly-alphabetic, flattening single-letter frequencies. Rail Fence is a Transposition cipher that only rearranges letter positions (preserving exact letter frequencies). Per Kerckhoffs's Principle, security relies on key secrecy, not algorithm secrecy."
  },
  otp_stream: {
    speaker: { zh: "研发架构师老李", en: "Lead Architect Li" },
    question: {
      zh: "流密码和分组密码的核心区别是什么？OTP 为什么号称绝对安全却极少用于 10GB 业务？如果重用密钥流会发生什么？",
      en: "What is the core difference between a Stream Cipher and a Block Cipher? Why is OTP impractical for 10GB data, and what happens if a keystream is reused?"
    },
    keywords: [
      { label: { zh: "流密码逐位/逐字节 XOR，分组切固定块", en: "Stream encrypts bit/byte via XOR; Block uses fixed-size blocks" }, match: ["逐位", "逐字节", "固定", "块", "分组", "bit", "byte", "block", "fixed"] },
      { label: { zh: "OTP 密钥等长/真随机/仅用一次，分发难", en: "OTP needs truly random, message-length, single-use key (hard distribution)" }, match: ["等长", "一次", "分发", "长度", "same length", "once", "distribute"] },
      { label: { zh: "密钥重用导致 C1⊕C2 = M1⊕M2", en: "Keystream reuse leaks C1⊕C2 = M1⊕M2" }, match: ["重用", "xor", "异或", "c1", "m1", "reuse"] }
    ],
    refZh: "流密码逐位/逐字节生成密钥流与明文 XOR；分组密码切分固定块（DES 64-bit，AES 128-bit）逐块加密。OTP 要求密钥真随机、与明文等长且仅用一次，10GB 数据分发 10GB 密钥极不现实；若重用密钥流，两段密文异或即抵消密钥得到 C1⊕C2 = M1⊕M2。",
    refEn: "A stream cipher XORs bit-by-bit/byte-by-byte with a keystream; a block cipher splits plaintext into fixed blocks (64-bit DES, 128-bit AES). OTP requires a truly random one-time key as long as the message (impractical key distribution); reusing a keystream leaks C1⊕C2 = M1⊕M2."
  },
  sym_des_2des_3des: {
    speaker: { zh: "财务总监 Sarah", en: "Finance Director Sarah" },
    question: {
      zh: "为什么 DES 和 AES 叫对称加密？DES 的致命弱点是什么？为什么不直接用 2DES，而要做成 2-Key 3DES？",
      en: "Why are DES and AES called symmetric algorithms? What is DES's critical weakness, why does 2DES fail, and how does 2-Key 3DES work?"
    },
    keywords: [
      { label: { zh: "对称加密：加解密共享同一把密钥", en: "Symmetric: same shared key for encrypt & decrypt" }, match: ["同一", "相同", "共享", "same", "shared"] },
      { label: { zh: "DES 弱点：56-bit 密钥太短易暴力破解", en: "DES weakness: short 56-bit key vulnerable to brute force" }, match: ["56", "短", "暴力", "short", "brute"] },
      { label: { zh: "2DES 易受中间相遇攻击 (2^57)", en: "2DES falls to Meet-in-the-Middle (2^57)" }, match: ["中间相遇", "2^57", "meet", "57"] },
      { label: { zh: "2-Key 3DES: E(Ks1)-D(Ks2)-E(Ks1) 达 112-bit", en: "2-Key 3DES uses E(Ks1)-D(Ks2)-E(Ks1) for 112-bit strength" }, match: ["e-d-e", "112", "ks1", "ks2", "3des"] }
    ],
    refZh: "DES/AES 加解密用同一把共享密钥故称对称加密。DES 致命弱点是有效密钥仅 56-bit，易被暴力穷举；2DES 易遭中间相遇攻击 (复杂度仅 2^57)；2-Key 3DES 采用 C = E(Ks1, D(Ks2, E(Ks1, P))) 达到 112-bit 强度，且 Ks1=Ks2 时兼容单 DES。",
    refEn: "DES and AES are symmetric because the same shared key is used for encryption and decryption. DES's critical weakness is its short 56-bit key (brute-forceable). 2DES falls to Meet-in-the-Middle (2^57), so 2-Key 3DES applies C = E(Ks1, D(Ks2, E(Ks1, P))) for 112-bit strength and backwards compatibility."
  },
  conf_diff_modes: {
    speaker: { zh: "财务部数据主管", en: "Finance Data Lead" },
    question: {
      zh: "分组密码里的混淆 (Confusion) 和扩散 (Diffusion) 分别指什么？为什么不能用 ECB 模式，而应该用 CBC / CTR？",
      en: "What are Confusion and Diffusion in block ciphers? Why is ECB unsafe compared to CBC / CTR?"
    },
    keywords: [
      { label: { zh: "混淆隐藏密钥与密文关系；扩散分散明文改动", en: "Confusion obscures key-ciphertext link; Diffusion spreads plaintext changes" }, match: ["混淆", "扩散", "密钥", "分散", "confusion", "diffusion", "spread", "obscure"] },
      { label: { zh: "ECB 相同明文块输出相同密文块，暴露规律", en: "ECB encrypts identical blocks identically, leaking patterns" }, match: ["相同", "规律", "重复", "ecb", "identical", "pattern"] },
      { label: { zh: "CBC/CFB/OFB/CTR 引入随机 IV 隐藏规律", en: "CBC/CFB/OFB/CTR use random IV/nonce to hide patterns" }, match: ["iv", "cbc", "ctr", "异或", "随机", "random", "nonce"] }
    ],
    refZh: "混淆让密钥与密文关系复杂化；扩散让明文 1-bit 改动影响大量密文位。ECB 独立加密每块，相同明文块必得相同密文块，暴露数据规律；CBC 靠随机 IV 链式异或，CFB/OFB/CTR 将分组密码改造成流式模式（CTR 支持并行），彻底隐藏规律。",
    refEn: "Confusion obscures the relationship between key and ciphertext; Diffusion spreads a single plaintext bit change across many ciphertext bits. ECB leaks repeated-block patterns, whereas CBC chains with a random IV and CFB/OFB/CTR operate in stream-like modes (CTR enables parallelism)."
  },
  hash_integrity: {
    speaker: { zh: "客户端开发小陈", en: "Client Engineer Chen" },
    question: {
      zh: "官网提供文件下载时，管理员应额外提供什么？用户怎么验完整性？安全哈希需满足哪三大抗性、雪崩效应与生日攻击复杂度？",
      en: "What must an admin publish with a downloadable file, and how does the user verify integrity? State the 3 hash resistances, Avalanche Effect, and Birthday Attack complexity."
    },
    keywords: [
      { label: { zh: "管理员公布文件 + Hash；用户本地重算并比对", en: "Admin publishes file + hash; user recomputes locally and compares" }, match: ["摘要", "hash", "本地", "比对", "recompute", "compare", "digest"] },
      { label: { zh: "三大抗性：抗第一原像/抗第二原像/抗碰撞", en: "Pre-image, Second Pre-image, and Collision resistance" }, match: ["单向", "原像", "第二", "碰撞", "pre-image", "second", "collision", "one-way"] },
      { label: { zh: "雪崩效应 & 生日攻击 2^(n/2)", en: "Avalanche Effect & Birthday Attack 2^(n/2)" }, match: ["雪崩", "生日", "avalanche", "birthday", "n/2"] }
    ],
    refZh: "管理员需公布文件及其加密哈希（如 SHA-256）；用户下载后本地重算哈希并比对，一致则无篡改/误码。安全哈希需抗第一原像(单向)、抗第二原像、抗碰撞并具雪崩效应；生日攻击将碰撞复杂度降至 2^(n/2)，故 MD5/SHA-1 已淘汰。",
    refEn: "The admin publishes the file's hash digest (e.g., SHA-256). The user computes the hash locally after downloading and compares it. Secure hashes require Pre-image, Second Pre-image, and Collision resistance plus Avalanche Effect. Birthday Attack cuts collision effort to 2^(n/2)."
  },
  salt_stretch: {
    speaker: { zh: "后端工程师大卫", en: "Backend Engineer David" },
    question: {
      zh: "两个员工设了完全一样的密码，服务器怎么存才能让库里密文完全不同？密钥拉伸 (Key Stretching) 迭代 10 万次到底起了什么作用？",
      en: "How does a server store identical passwords from two users so their stored values differ? What does Key Stretching (100,000 iterations) achieve?"
    },
    keywords: [
      { label: { zh: "每用户唯一随机 Salt 与密码拼接后哈希", en: "Unique random Salt per user combined with password before hashing" }, match: ["盐", "随机", "唯一", "salt", "random", "unique"] },
      { label: { zh: "防彩虹表与同密码碰撞", en: "Defeats Rainbow Tables and identical-password matching" }, match: ["彩虹表", "不同", "rainbow", "different"] },
      { label: { zh: "密钥拉伸重复迭代哈希大幅拖慢离线暴力破解", en: "Key Stretching iterates hashing to dramatically slow offline brute force" }, match: ["拉伸", "迭代", "慢", "暴力", "stretch", "slow", "iteration"] }
    ],
    refZh: "服务器为每位用户生成独立随机盐 (Salt)，与密码拼接后哈希并存储 (Salt, Hash)，相同密码也会存出不同结果，彻底废掉彩虹表。密钥拉伸（把哈希套娃迭代 10 万次）对正常用户登录仅增加 0.1 秒无感，却让黑客离线猜库的算力成本暴涨 10 万倍。",
    refEn: "The server generates a unique random Salt per user, hashes (Salt + password), and stores (Salt, Hash) so identical passwords look completely different, defeating Rainbow Tables. Key Stretching repeats hashing 100,000+ times—barely noticeable at login, yet crippling offline brute-force attacks."
  },
  mac_hmac: {
    speaker: { zh: "支付接口负责人", en: "Payment API Lead" },
    question: {
      zh: "MAC 和 HMAC 是什么关系？带密钥的 MAC/HMAC 相比纯哈希多了什么能力？为什么它仍无法提供不可否认性？",
      en: "How do MAC and HMAC relate? What does HMAC provide over a plain hash, and why can't it guarantee Non-repudiation?"
    },
    keywords: [
      { label: { zh: "MAC 是消息认证码大类，HMAC 是基于哈希的常用实现", en: "MAC is the category; HMAC is its hash-based implementation" }, match: ["大类", "实现", "基于哈希", "hash-based", "hmac", "mac"] },
      { label: { zh: "引入共享密钥，同时提供完整性 + 真实性", en: "Shared key guarantees both Integrity and Authenticity" }, match: ["共享密钥", "完整性", "真实性", "shared", "integrity", "authenticity"] },
      { label: { zh: "双方共享同一密钥，都能伪造故不防赖账", en: "Both parties hold the same key, so no Non-repudiation" }, match: ["不可否认", "赖账", "双方", "non-repudiation", "both"] }
    ],
    refZh: "MAC（消息认证码）是大类概念，HMAC 是基于哈希函数（如 SHA-256）最常用的具体实现。纯哈希无密钥防不了双改；HMAC 引入共享密钥同时保障完整性 (I) 与真实性 (Au)。但因收发双方共享同一密钥都能算出相同标签，无法提供不可否认性。",
    refEn: "MAC is the general category of keyed authentication tags; HMAC is its widely used hash-based implementation. Unlike plain hashes, HMAC uses a shared secret key for Integrity + Authenticity—but since both parties share the key, it cannot provide Non-repudiation."
  },
  pkc_all_qa: {
    speaker: { zh: "架构与法务评审官", en: "Architecture & Legal Reviewer" },
    question: {
      zh: "请区分 RSA、DH、ECDH 和 DSA/ECDSA 各自的数学难题与用途；为什么需要 CA 信任链？数字签名为何要先哈希再签名？SET 协议当年为何失败？",
      en: "Distinguish RSA, DH, ECDH, and DSA/ECDSA by math problem and purpose. Why is a CA Chain of Trust needed, why hash-then-sign, and why did SET fail?"
    },
    keywords: [
      { label: { zh: "RSA 大数分解(加密+签名)；DH DLP / ECDH ECDLP(换密钥)；DSA/ECDSA(专职签名)", en: "RSA factorization; DH DLP / ECDH ECDLP (key exchange); DSA/ECDSA (signing only)" }, match: ["大数分解", "dlp", "ecdlp", "factor", "key exchange", "sign"] },
      { label: { zh: "CA X.509 信任链防公钥掉包 MiTM；先哈希再签名提速+防赖账", en: "CA Chain of Trust stops MiTM; hash-then-sign speeds up & gives Non-repudiation" }, match: ["ca", "信任链", "mitm", "先哈希", "不可否认", "chain", "non-repudiation"] },
      { label: { zh: "SET 失败：低效 + 强制每位买家办个人证书", en: "SET failed: slow + required personal certs for every consumer" }, match: ["set", "低效", "买家", "证书", "slow", "consumer"] }
    ],
    refZh: "RSA 靠大数分解（加密短密钥+签名）；DH 靠 DLP、ECDH 靠 ECDLP（密钥更短更快，专职换密钥）；DSA/ECDSA 专职签名。公网需 CA 签发 X.509 证书沿信任链防 MiTM 冒充。数字签名用先哈希再私钥签名，提速且唯一提供不可否认性。SET 因低效且强迫每个买家申请证书而失败。",
    refEn: "RSA uses integer factorization (encrypt short keys + sign); DH uses DLP & ECDH uses ECDLP (shorter/faster keys for key exchange); DSA/ECDSA are signing-only. CA-signed X.509 certs prevent MiTM key spoofing. Hash-then-sign speeds up signing and provides Non-repudiation. SET failed due to slowness and forcing every consumer to get a certificate."
  },
  vuln_threat_qa: {
    speaker: { zh: "SOC 安全运营总监", en: "SOC Director" },
    question: {
      zh: "请区分 5 种社工骗局 (Phishing/Spear/Whaling/Pharming/Image Spam)，用“是否需宿主/是否复制”梳理恶意软件，并总结四代杀软、DDoS 三防线与 DOLLS 五原则！",
      en: "Distinguish the 5 social engineering types, classify malware by host/replication axes (including Fileless/Polymorphic), and summarize 4-Gen AV, DDoS 3 defenses, and DOLLS!"
    },
    keywords: [
      { label: { zh: "Phishing/Spear/Whaling/Pharming(DNS)/Image Spam", en: "Phishing / Spear / Whaling / Pharming (DNS) / Image Spam" }, match: ["phishing", "whaling", "pharming", "dns", "image", "钓鱼", "鲸钓", "域欺骗"] },
      { label: { zh: "需宿主 vs 独立；会复制 vs 不复制；Fileless 驻 RAM；Polymorphic 需沙箱", en: "Host vs Independent; Replicates vs Not; Fileless in RAM; Polymorphic needs Sandboxing" }, match: ["宿主", "复制", "沙箱", "内存", "host", "replicate", "sandbox", "ram", "fileless", "polymorphic"] },
      { label: { zh: "DDoS 事前/事中/事后 + DOLLS 五原则", en: "DDoS Before/During/After + DOLLS 5 principles" }, match: ["ddos", "dolls", "纵深", "最小权限", "before", "during", "after", "defense", "least"] }
    ],
    refZh: "社工：Phishing 广撒网、Spear 定向、Whaling 钓高管、Pharming 改 DNS 使手动输对网址也跳假站、Image Spam 用图片绕过过滤。恶意软件两把尺子：需宿主(病毒/木马/逻辑炸弹/后门) vs 独立(蠕虫/僵尸)；会复制(病毒/蠕虫/僵尸) vs 不复制。Fileless 驻 RAM、Polymorphic 需 4th Gen 杀软+Sandboxing、硬件键盘记录器靠物理巡检。DDoS 靠事前防/事中滤/事后追；DOLLS = Defense in depth / Obscurity / Least privilege / Limiting / Simplicity。",
    refEn: "SocEng: Phishing, Spear, Whaling (executives), Pharming (DNS hijack even on typed URLs), Image Spam. Malware axes: Host (Virus/Trojan/Logic Bomb/Backdoor) vs Independent (Worm/Botnet); Replicates vs Not. Fileless lives in RAM; Polymorphic needs 4th-Gen AV + Sandboxing; hardware keyloggers need physical checks. DDoS: prevent before, filter during, trace after. DOLLS: Defense in depth, Obscurity, Least privilege, Limiting, Simplicity."
  },
  ch8_auth_qa: {
    speaker: { zh: "IT 运维经理", en: "IT Ops Manager" },
    question: {
      zh: "三大认证因素是什么？纯密码有哪些攻击面？生物识别 1:N vs 1:1、FRR (Type I) vs FAR (Type II) 哪个风险大？电子护照无源 RFID 怎么防偷读？",
      en: "State the 3 authentication factors and password attack surfaces. Contrast 1:N vs 1:1, FRR (Type I) vs FAR (Type II), and how e-Passport passive RFID prevents skimming."
    },
    keywords: [
      { label: { zh: "Know / Have / Are；MFA 组合≥2 种不同类别", en: "Know / Have / Are; MFA combines ≥2 distinct categories" }, match: ["know", "have", "are", "mfa", "不同", "distinct"] },
      { label: { zh: "1:N 查全库 vs 1:1 核模板；FAR (Type II 认假) 风险最大", en: "1:N Identification vs 1:1 Verification; FAR (Type II) is highest risk" }, match: ["1:n", "1:1", "frr", "far", "type ii", "认假"] },
      { label: { zh: "无源 RFID 靠光学扫描 MRZ/OCR 解锁防偷读", en: "Passive RFID uses optical MRZ/OCR scan to unlock" }, match: ["mrz", "ocr", "无源", "passive", "rfid"] }
    ],
    refZh: "三因素：Know（密码）、Have（令牌/智能卡/RFID）、Are（生物识别），MFA 必须组合 ≥2 种不同类别。密码面临静止/传输/使用/用户四攻击面与复用风险。生物识别中 1:N (Identification) 查全库耗算力，1:1 (Verification) 核模板省算力；FRR (Type I) 拒真，FAR (Type II) 认假安全风险最大。电子护照无源 RFID 必须先翻开光学扫描 MRZ/OCR 算出密钥才能读取。",
    refEn: "Three factors: Know, Have, Are; MFA requires ≥2 distinct categories. Passwords face 4 attack surfaces (at rest, in transit, in use, user). Biometrics: 1:N Identification vs 1:1 Verification; FRR (Type I) vs FAR (Type II, highest security risk). e-Passports use Passive RFID unlocked via optical MRZ/OCR scanning."
  },
  ch9_remote_aaa_ac: {
    speaker: { zh: "企业基础架构总监", en: "Enterprise Infra Director" },
    question: {
      zh: "请对比 PAP/CHAP/MS-CHAP v2、RADIUS (UDP) vs TACACS+ (TCP)、KDC/Kerberos (M1/M2)、AAA 三要素含义，以及 DAC/MAC (Bell-LaPadula)/RBAC/Rule-based 四大访问控制模型！",
      en: "Compare PAP/CHAP/MS-CHAP v2, RADIUS (UDP) vs TACACS+ (TCP), KDC/Kerberos (M1/M2), AAA components, and DAC/MAC (Bell-LaPadula)/RBAC/Rule-based models!"
    },
    keywords: [
      { label: { zh: "PAP 明文；CHAP 密码不上网；MS-CHAP v2 双向认证", en: "PAP plaintext; CHAP hashed challenge; MS-CHAP v2 mutual auth" }, match: ["pap", "chap", "ms-chap", "明文", "双向", "mutual"] },
      { label: { zh: "AAA 认证/授权/记账；RADIUS UDP只加密密码 vs TACACS+ TCP全加密；KDC M1/M2", en: "AAA; RADIUS UDP pwd-only vs TACACS+ TCP full-enc; KDC M1/M2" }, match: ["aaa", "udp", "tcp", "radius", "tacacs", "kdc", "kerberos", "m1", "m2"] },
      { label: { zh: "DAC 自主 / MAC 不向上读不向下写 / RBAC 角色 / Rule 规则", en: "DAC owner / MAC No Read Up & No Write Down / RBAC role / Rule-based" }, match: ["dac", "mac", "bell", "rbac", "rule", "不向上读", "read up", "write down"] }
    ],
    refZh: "远程认证：PAP 明文传密码，CHAP 三次握手密码不上网（单向），MS-CHAP v2 双向认证。AAA = Authentication / Authorization / Accounting（审计/计费/排障/容量规划）。RADIUS 走 UDP 只加密密码，TACACS+ 走 TCP 全加密且三 A 分离，KDC 纯对称加密发 M1(TGT)/M2(服务票据)。访问控制：DAC 拥有者自主、MAC 强制遵循 Bell-LaPadula（不向上读/不向下写）、RBAC 按岗位角色、Rule-based 按时间/IP 规则。",
    refEn: "Remote: PAP (plaintext), CHAP (1-way hashed challenge), MS-CHAP v2 (mutual). AAA = Authentication, Authorization, Accounting (audit, billing, troubleshooting, capacity planning). RADIUS uses UDP (pwd-only encrypted); TACACS+ uses TCP (full packet encrypted, separate A/A/A); KDC uses symmetric crypto for M1/M2 tickets. Access Control: DAC (owner), MAC Bell-LaPadula (No Read Up, No Write Down), RBAC (roles), Rule-based (conditions)."
  },
  ch10_pre_qa: {
    speaker: { zh: "机房基础设施主管", en: "Data Center Infra Lead" },
    question: {
      zh: "对比 RAID 0/1/5/0+1 的盘数、容量与容错；机房物理四防分别怎么防？为什么绝不能用干粉灭火器？",
      en: "Compare RAID 0/1/5/0+1 (min disks, capacity, fault tolerance). Explain the 4 physical facility defenses and why dry powder extinguishers must never be used."
    },
    keywords: [
      { label: { zh: "RAID 0 无容错 / RAID 1 镜像 50% / RAID 5 ≥3盘 XOR (N-1)/N / RAID 0+1 ≥4盘", en: "RAID 0 none / RAID 1 50% / RAID 5 ≥3 XOR (N-1)/N / RAID 0+1 ≥4" }, match: ["raid 0", "raid 1", "raid 5", "xor", "0+1", "mirror", "parity"] },
      { label: { zh: "UPS 有序关机 / Class C 用 FM-200(干粉腐蚀电路) / 法拉第笼防范艾克 / HVAC 防 ESD", en: "UPS orderly shutdown / Class C FM-200 (not corrosive dry powder) / Faraday vs Van Eck / HVAC vs ESD" }, match: ["ups", "fm-200", "干粉", "腐蚀", "法拉第", "tempest", "hvac", "esd", "corrosive", "van eck"] }
    ],
    refZh: "RAID 0 (≥2盘) 条带零容错；RAID 1 (≥2盘) 镜像 50%；RAID 5 (≥3盘) 分布式 XOR 奇偶校验，容坏 1 盘，容量 (N-1)/N；RAID 0+1 (≥4盘) 高吞吐+容错但贵。机房四防：UPS 有序关机；Class C 电气火用 FM-200/CO₂（忌水与腐蚀主板的干粉）；法拉第笼/TEMPEST 防 Van Eck 电磁窃听；HVAC 控湿防 ESD 静电。",
    refEn: "RAID 0 (≥2): striping, 0 tolerance; RAID 1 (≥2): mirroring, 50%; RAID 5 (≥3): distributed XOR parity, survives 1 disk, (N-1)/N; RAID 0+1 (≥4): fast+mirrored, costly. Facility 4 defenses: UPS (orderly shutdown), Class C fire uses FM-200/CO2 (dry powder corrodes circuits), Faraday/TEMPEST vs Van Eck phreaking, HVAC vs ESD."
  },
  ch10_post_qa: {
    speaker: { zh: "COO 与法务取证官", en: "COO & Forensics Counsel" },
    question: {
      zh: "精准对比 Cold / Warm（注意网络！）/ Hot Site、RPO/RTO 与 4 种备份存档位 (Archive Bit) 口诀；并背出数字取证法定顺序及 Memory Slack vs Drive Slack！",
      en: "Compare Cold / Warm (note network!) / Hot sites, RPO/RTO, Archive Bit rules, and the exact legal forensics order plus Memory Slack vs Drive Slack!"
    },
    keywords: [
      { label: { zh: "Cold 空房 / Warm 有硬件无活跃网络无新数据 / Hot 全齐", en: "Cold empty / Warm hardware but NO active net/data / Hot live sync" }, match: ["cold", "warm", "hot", "无活跃", "no active", "实时"] },
      { label: { zh: "Full & Incremental 清零(0)；Differential & Copy 不清零(1)", en: "Full & Incremental CLEAR bit; Differential & Copy DO NOT clear" }, match: ["full", "inc", "diff", "copy", "清零", "clear"] },
      { label: { zh: "先拍照贴签 → 先抓 RAM → 硬盘镜像 → 监管链 → Memory/Drive Slack", en: "Photo/labels → RAM first → disk image → Chain of Custody → Memory/Drive Slack" }, match: ["拍照", "ram", "镜像", "监管链", "slack", "photo", "chain of custody"] }
    ],
    refZh: "Cold Site 空场地电力最慢最便宜；Warm Site 有硬件但【无活跃互联网/电信线路、无最新数据】；Hot Site 全齐分钟接管。RPO=最多丢多久数据，RTO=恢复花多久。存档位：Full & Incremental 清零 (0)，Differential & Copy 不清零 (1)。取证铁律：先拍照贴线签 → 先抓易失性 RAM → 做硬盘全扇区镜像 → 严守监管链 → 查 Memory Slack（本次开机残余）与 Drive Slack（已删文件残骸）。",
    refEn: "Cold Site: empty space/power. Warm Site: hardware installed, NO active Internet/telecom, NO latest data. Hot Site: full real-time sync. RPO = max data loss; RTO = recovery time. Archive Bit: Full & Incremental CLEAR; Differential & Copy DO NOT. Forensics: photo/label cables → capture RAM first → bit-level disk image → Chain of Custody → inspect Memory Slack (current boot) & Drive Slack (deleted files)."
  },
  ch11_wifi_qa: {
    speaker: { zh: "IT 与无线安全总监", en: "IT & Wireless Director" },
    question: {
      zh: "家庭网与企业网分别首选什么认证、为什么？对比 WEP / WPA / WPA2 / WPA3 (Personal SAE vs Enterprise 192-bit vs Open OWE)，企业无线四件套，以及 Bluejacking vs Bluesnarfing！",
      en: "Which Wi-Fi auth fits Home vs Enterprise and why? Compare WEP/WPA/WPA2/WPA3 (SAE / 192-bit / OWE), the 4 enterprise Wi-Fi controls, and Bluejacking vs Bluesnarfing!"
    },
    keywords: [
      { label: { zh: "家庭 PSK(简单省钱无服务器) vs 企业 802.1X+RADIUS(独立凭证一键吊销)", en: "Home PSK (simple/cheap/no server) vs Enterprise 802.1X+RADIUS (per-user/instant revoke)" }, match: ["家庭", "psk", "企业", "radius", "802.1x", "home", "enterprise", "revoke"] },
      { label: { zh: "WEP 24-bit IV / WPA TKIP+MIC / WPA2 AES-CCMP / WPA3 SAE·192-bit·OWE", en: "WEP 24-bit IV / WPA TKIP+MIC / WPA2 AES-CCMP / WPA3 SAE·192-bit·OWE" }, match: ["24", "iv", "tkip", "aes", "ccmp", "sae", "192", "owe"] },
      { label: { zh: "Thin AP / VLAN / Probes / Captive Portal + Bluejacking 骚扰 vs Bluesnarfing 偷数", en: "Thin AP / VLAN / Probes / Portal + Bluejacking spam vs Bluesnarfing theft" }, match: ["thin ap", "vlan", "probe", "bluejacking", "bluesnarfing", "骚扰", "偷", "spam", "steal"] }
    ],
    refZh: "家庭选 PSK（简单省钱无服务器）；企业选 802.1X+EAP+RADIUS（独立凭证、离职一键吊销）。演进：WEP 死在 RC4+24-bit IV 复用 → WPA 用 TKIP+MIC → WPA2 用 AES-CCMP → WPA3 分 Personal SAE 前向保密、Enterprise 192-bit（500人企业首选）、Open OWE（公共热点但仍防不住 MiTM）。企业四件套：Thin AP+无线交换机、Wireless VLANs、Wireless Probes 抓流氓 AP、Captive Portal。蓝牙：Bluejacking 发垃圾消息骚扰，Bluesnarfing 未授权偷取数据。",
    refEn: "Home: PSK (simple, cheap, no server). Enterprise: 802.1X+EAP+RADIUS (per-user creds, instant revocation). Evolution: WEP (24-bit IV reuse) → WPA (TKIP+MIC) → WPA2 (AES-CCMP) → WPA3 (Personal SAE forward secrecy, Enterprise 192-bit for 500-staff orgs, Open OWE for public Wi-Fi but still vulnerable to MiTM). Enterprise stack: Thin AP+Switch, Wireless VLANs, Wireless Probes, Captive Portal. Bluetooth: Bluejacking (spam) vs Bluesnarfing (data theft)."
  }
};

// =========================================================================
// 9 大清晰架构风险挑战（M1–M9）
// =========================================================================
window.MISSIONS = [
  // M1: Ch 1–2 对称与古典/现代密码（古典明确拆出 Substitution vs Transposition！）
  {
    id: "M1",
    short: { zh: "防 10GB 财务流水泄密", en: "Protect 10GB Financial Logs" },
    title: { zh: "挑战 1 · 防止 10GB 财务交易流水泄密", en: "M1 · Protect 10GB Financial Logs" },
    dept: { zh: "🏢 财务结算部", en: "🏢 Finance" },
    props: ["C", "F"],
    maxScore: 15,
    req: {
      zh: "【周一 02:00 · 财务结算机房】NovaCorp 每晚需归档 10GB 含大量重复金额字段的工资与结算流水。审计查出旧系统明文存盘，CFO 要求明早对账前既要极速加密又要抗现代破解！",
      en: "[Mon 02:00 · Finance DC] Archive 10GB of nightly payroll logs containing repeated fields. Must decrypt quickly for morning reconciliation and resist modern attacks."
    },
    root: {
      prompt: { zh: "第 1 层决策：请选择底层加密体制：", en: "Layer 1: Select the cryptographic family:" },
      options: [
        {
          id: "m1_sym", tag: "Symmetric",
          label: { zh: "对称加密 (Symmetric Cryptography)", en: "Symmetric Cryptography" },
          what: { zh: "加密和解密过程使用同一把共享密钥。", en: "Uses the same shared secret key for encryption and decryption." },
          pros: { zh: ["加解密运算极快，适合批量数据加密"], en: ["Very fast; ideal for bulk data encryption"] },
          cons: { zh: ["需要提前安全分发共享密钥"], en: ["Requires secure distribution of the shared key"] },
          next: {
            prompt: { zh: "第 2 层决策：选择古典密码还是现代对称密码？", en: "Layer 2: Classical or Modern symmetric cipher?" },
            options: [
              {
                id: "m1_cls", tag: "Classical · Ch 1",
                label: { zh: "古典字符密码 (Classical Ciphers)", en: "Classical Ciphers" },
                what: { zh: "对英文字母进行替换或位置重排的历史密码。", en: "Historical character substitution or transposition ciphers." },
                pros: { zh: ["手算直观，便于理解替换与换位原理"], en: ["Easy by hand; teaches substitution vs transposition"] },
                cons: { zh: ["密钥空间小或保留统计规律，难以抵御现代算力"], en: ["Easily broken by modern computers"] },
                next: {
                  prompt: { zh: "第 3 层决策：选替换密码 (Substitution) 还是换位密码 (Transposition)？", en: "Layer 3: Substitution or Transposition cipher?" },
                  options: [
                    {
                      id: "m1_sub", tag: "Substitution",
                      label: { zh: "替换密码 (Substitution · 改字母、位置不变)", en: "Substitution (Change Letters, Keep Order)" },
                      what: { zh: "将明文字母按映射表替换为其他字母（含单表 Caesar 与多表 Vigenère）。", en: "Replaces plaintext letters with other letters (Caesar & Vigenère)." },
                      pros: { zh: ["改变字符本身"], en: ["Transforms the actual characters"] },
                      cons: { zh: ["单表保留频率，多表周期重复仍可分析"], en: ["Mono preserves frequencies; poly leaks periodic key length"] },
                      next: {
                        prompt: { zh: "第 4 层决策：单表替换 (Caesar) 还是多表替换 (Vigenère)？", en: "Layer 4: Mono-alphabetic (Caesar) or Poly-alphabetic (Vigenère)?" },
                        options: [
                          {
                            id: "m1_caesar", tag: "Mono-alphabetic",
                            label: { zh: "凯撒密码 (Caesar Cipher)", en: "Caesar Cipher (Mono-alphabetic)" },
                            what: { zh: "每个字母按固定偏移量 k 循环移位替换。", en: "Shifts every letter by a fixed key k." },
                            pros: { zh: ["实现极简"], en: ["Simplest to implement"] },
                            cons: { zh: ["仅 25 个有效密钥，暴力与频率分析秒破"], en: ["Only 25 keys; broken instantly by brute force & frequency analysis"] },
                            leaf: {
                              score: 3, labId: "caesar", qas: ["caesar_mono"],
                              waves: [
                                { name: { zh: "暴力破解 (25 keys)", en: "Brute Force (25 keys)" }, blocked: false, detail: { zh: "遍历 1~25 移位，0.01 秒还原明文。", en: "Trying all 25 shifts recovers plaintext in milliseconds." } },
                                { name: { zh: "频率分析 (Frequency Analysis)", en: "Frequency Analysis" }, blocked: false, detail: { zh: "高频密文字母直接暴露偏移量。", en: "Highest-frequency ciphertext letter instantly reveals the shift." } }
                              ]
                            }
                          },
                          {
                            id: "m1_vig", tag: "Poly-alphabetic",
                            label: { zh: "维吉尼亚密码 (Vigenère Cipher)", en: "Vigenère Cipher (Poly-alphabetic)" },
                            what: { zh: "使用循环关键词逐位相加模 26 替换。", en: "Uses a repeating keyword to shift each position differently." },
                            pros: { zh: ["打散单字母频率特征，抗基础单表分析"], en: ["Flattens single-letter frequencies"] },
                            cons: { zh: ["关键词周期重复仍会被分组频率分析攻破"], en: ["Periodic key repetition leaks key length"] },
                            leaf: {
                              score: 5, labId: "vigenere", qas: ["sub_vs_trans"],
                              waves: [
                                { name: { zh: "基础单表频率分析", en: "Single-Letter Frequency Analysis" }, blocked: true, detail: { zh: "同一明文字母映射成不同密文，单表分析失效。", en: "Same plaintext letter encrypts differently, flattening peaks." } },
                                { name: { zh: "周期分组频率分析", en: "Periodic Key-Length Analysis" }, blocked: false, detail: { zh: "测出关键词周期后分组破译，流水泄露。", en: "Determining keyword period breaks it into Caesar shifts." } }
                              ]
                            }
                          }
                        ]
                      }
                    },
                    {
                      id: "m1_rail", tag: "Transposition",
                      label: { zh: "换位密码：栅栏密码 (Rail Fence · 改位置、字母不变)", en: "Transposition: Rail Fence (Reorder Only)" },
                      what: { zh: "不改变字母本身，仅按折线轨道重排字母顺序。", en: "Keeps the exact same letters; rearranges positions in a zigzag." },
                      pros: { zh: ["打乱相邻字母组合"], en: ["Scrambles adjacent letter pairs"] },
                      cons: { zh: ["密文字母频次与明文 100% 相同，轨道数极少易穷举"], en: ["Exact letter frequencies preserved; trivial to brute-force rails"] },
                      leaf: {
                        score: 3, labId: "railfence", qas: ["sub_vs_trans"],
                        waves: [
                          { name: { zh: "字母频率检测", en: "Letter Frequency Check" }, blocked: false, detail: { zh: "密文字母频次与明文 100% 一致，立刻暴露是换位密码。", en: "Identical letter counts immediately expose a transposition cipher." } },
                          { name: { zh: "轨道数穷举", en: "Brute-Force Rail Count" }, blocked: false, detail: { zh: "穷举 2~10 轨瞬间还原交易文本。", en: "Testing 2–10 rails instantly reconstructs the plaintext." } }
                        ]
                      }
                    }
                  ]
                }
              },
              {
                id: "m1_mod_s", tag: "Modern Stream",
                label: { zh: "现代流密码 (Stream Cipher)", en: "Modern Stream Cipher" },
                what: { zh: "逐位或逐字节生成密钥流，与明文执行 XOR 异或运算。", en: "Generates a keystream XORed bit-by-bit or byte-by-byte." },
                pros: { zh: ["逐位实时处理，低延迟"], en: ["Low-latency bit/byte encryption"] },
                cons: { zh: ["绝对禁止重用密钥流，否则 C1⊕C2 = M1⊕M2"], en: ["Keystream reuse leaks C1⊕C2 = M1⊕M2"] },
                next: {
                  prompt: { zh: "第 3 层决策：选择哪一种流密码？", en: "Layer 3: Select a stream cipher:" },
                  options: [
                    {
                      id: "m1_otp", tag: "One-Time Pad",
                      label: { zh: "一次性密码本 (OTP)", en: "One-Time Pad (OTP)" },
                      what: { zh: "使用与明文等长的真随机密钥逐位异或。", en: "XORs plaintext with a truly random key of equal length." },
                      pros: { zh: ["严格单次使用时理论绝对不可破"], en: ["Theoretically unbreakable if strictly single-use"] },
                      cons: { zh: ["10GB 流水需安全分发 10GB 密钥；重用即触发 C1⊕C2=M1⊕M2 崩盘"], en: ["Impractical 10GB key distribution; reuse breaks security instantly"] },
                      leaf: {
                        score: 7, labId: "otp_lab", qas: ["otp_stream"],
                        waves: [
                          { name: { zh: "单次真随机密钥数学破译", en: "Cryptanalysis (Single-Use)" }, blocked: true, detail: { zh: "严格不重用时理论无解。", en: "Unbreakable when key is truly random and used once." } },
                          { name: { zh: "密钥分发难题 & 密钥重用攻击 (C1⊕C2=M1⊕M2)", en: "Key Distribution & Reuse (C1⊕C2=M1⊕M2)" }, blocked: false, detail: { zh: "10GB 密钥分发失败，运维复用同一密钥 K 后，黑客异或两份密文直接抵消 K 还原 M1⊕M2！", en: "Reusing K across two logs cancels K via C1⊕C2 = M1⊕M2!" } }
                        ]
                      }
                    },
                    {
                      id: "m1_rc4", tag: "Stream PRNG",
                      label: { zh: "RC4 流密码", en: "RC4 Stream Cipher" },
                      what: { zh: "由短密钥种子生成伪随机字节流并与明文异或。", en: "Generates a pseudorandom byte stream from a short key." },
                      pros: { zh: ["软件实现速度快、代码短小"], en: ["Fast and simple in software"] },
                      cons: { zh: ["早期输出字节存在统计偏差，已不再安全"], en: ["Biased early keystream bytes; deprecated"] },
                      leaf: {
                        score: 5, labId: "rc4_lab", qas: ["otp_stream"],
                        waves: [{ name: { zh: "RC4 初始字节统计偏差攻击", en: "RC4 Keystream Bias Attack" }, blocked: false, detail: { zh: "捕获海量密文后利用统计偏差还原关键交易明文。", en: "Statistical biases in early RC4 bytes leak plaintext." } }]
                      }
                    }
                  ]
                }
              },
              {
                id: "m1_mod_b", tag: "Modern Block",
                label: { zh: "现代分组密码 (Block Cipher)", en: "Modern Block Cipher" },
                what: { zh: "将明文切分为固定长度的数据块逐块加密。", en: "Splits plaintext into fixed-size blocks for encryption." },
                pros: { zh: ["非常适合数据库与大文件存盘加密"], en: ["Well-suited for databases and bulk file encryption"] },
                cons: { zh: ["需同时选对强密钥算法与安全工作模式"], en: ["Requires strong key size and secure mode of operation"] },
                next: {
                  prompt: { zh: "第 3 层决策：选择哪一种分组加密算法？", en: "Layer 3: Select the block cipher algorithm:" },
                  options: [
                    {
                      id: "m1_des", tag: "64-bit Block",
                      label: { zh: "单 DES (56-bit 有效密钥)", en: "Single DES (56-bit Key)" },
                      what: { zh: "64-bit 分组，去除校验位后有效密钥长度为 56-bit。", en: "64-bit block cipher with a 56-bit effective key." },
                      pros: { zh: ["抗常规数学分析较稳健"], en: ["Resists known analytical attacks"] },
                      cons: { zh: ["56-bit 密钥空间仅 2^56，现代算力几小时暴力破解"], en: ["56-bit key easily brute-forced today"] },
                      leaf: {
                        score: 6, labId: "des_lab", qas: ["sym_des_2des_3des"],
                        waves: [
                          { name: { zh: "常规数学分析", en: "Analytical Attack" }, blocked: true, detail: { zh: "内部多轮混淆扩散抗常规数学分析。", en: "Internal rounds resist standard analytical attacks." } },
                          { name: { zh: "2^56 暴力穷举攻击", en: "2^56 Brute Force" }, blocked: false, detail: { zh: "GPU 集群几小时内遍历 2^56 密钥空间，流水全部解密！", en: "GPU clusters exhaust all 2^56 keys in hours!" } }
                        ]
                      }
                    },
                    {
                      id: "m1_2des", tag: "Two Keys",
                      label: { zh: "双倍 DES (2DES · K1 + K2)", en: "Double DES (2DES)" },
                      what: { zh: "用两把 56-bit 密钥连续执行两次加密 E(K2, E(K1, P))。", en: "Encrypts twice sequentially with K1 and K2." },
                      pros: { zh: ["使用两把 56-bit 密钥"], en: ["Uses two 56-bit keys"] },
                      cons: { zh: ["遭中间相遇攻击，实际破解复杂度仅 2^57！"], en: ["Broken by Meet-in-the-Middle in only 2^57 steps!"] },
                      leaf: {
                        score: 7, labId: "des2_lab", qas: ["sym_des_2des_3des"],
                        waves: [{ name: { zh: "中间相遇攻击 (2^57)", en: "Meet-in-the-Middle (2^57)" }, blocked: false, detail: { zh: "从明文加密、从密文解密在中间查表碰头，2^57 步击穿 2DES！", en: "Meeting in the middle breaks 2DES in only 2^57 operations!" } }]
                      }
                    },
                    {
                      id: "m1_3des", tag: "E-D-E · 112-bit",
                      label: { zh: "2-Key 3DES (E-D-E 流水线)", en: "2-Key 3DES (E-D-E)" },
                      what: { zh: "执行 E(Ks1) → D(Ks2) → E(Ks1) 三阶段变换。", en: "Applies E(Ks1) → D(Ks2) → E(Ks1)." },
                      pros: { zh: ["有效密钥 112-bit 抗暴力，Ks1=Ks2 时兼容老 DES"], en: ["112-bit strength; backwards compatible when Ks1=Ks2"] },
                      cons: { zh: ["3 倍计算耗时，吞吐明显慢于 AES"], en: ["3x slower than DES; slower than AES"] },
                      leaf: {
                        score: 12, labId: "des3_lab", qas: ["sym_des_2des_3des"],
                        waves: [{ name: { zh: "暴力穷举攻击", en: "Brute Force Attack" }, blocked: true, detail: { zh: "112-bit 有效强度成功阻断暴力破解！", en: "112-bit effective key strength stops brute force!" } }]
                      }
                    },
                    {
                      id: "m1_aes", tag: "128-bit Block",
                      label: { zh: "AES (128/192/256-bit 密钥)", en: "AES (128/192/256-bit)" },
                      what: { zh: "128-bit 分组长度，支持 128/192/256-bit 密钥长度。", en: "128-bit block cipher with 128/192/256-bit keys." },
                      pros: { zh: ["硬件加速极快、抗暴力能力极强"], en: ["Fast hardware acceleration & brute-force resistant"] },
                      cons: { zh: ["仍需选对分组工作模式以隐藏重复明文规律"], en: ["Must pair with a secure block mode"] },
                      next: {
                        prompt: { zh: "第 4 层决策：为 AES 选择哪一种分组工作模式？", en: "Layer 4: Choose AES mode of operation:" },
                        options: [
                          {
                            id: "m1_ecb", tag: "Independent Blocks",
                            label: { zh: "ECB (电子密码本模式)", en: "ECB Mode" },
                            what: { zh: "每个明文块各自独立加密，不使用随机 IV。", en: "Encrypts each block independently without an IV." },
                            pros: { zh: ["结构简单可并行"], en: ["Simple and parallelizable"] },
                            cons: { zh: ["相同明文块输出相同密文块，暴露财务重复规律！"], en: ["Identical plaintext blocks leak identical ciphertext patterns!"] },
                            leaf: {
                              score: 9, labId: "aes_ecb_lab", qas: ["conf_diff_modes"],
                              waves: [
                                { name: { zh: "密钥暴力破解", en: "Key Brute Force" }, blocked: true, detail: { zh: "AES 密钥安全。", en: "AES key resists brute force." } },
                                { name: { zh: "重复金额块模式分析", en: "ECB Pattern Leak" }, blocked: false, detail: { zh: "密文块反复出现，黑客精准推断出固定薪资与大额规律！", en: "Repeated ciphertext blocks expose recurring financial amounts!" } }
                              ]
                            }
                          },
                          {
                            id: "m1_cbc", tag: "Random IV · Chained",
                            label: { zh: "CBC (密码块链接模式)", en: "CBC Mode" },
                            what: { zh: "每块先与前块密文（首块与随机 IV）异或后再加密。", en: "XORs each block with previous ciphertext (or random IV)." },
                            pros: { zh: ["彻底隐藏相同明文规律"], en: ["Hides repeated plaintext patterns"] },
                            cons: { zh: ["加密阶段需串行链式执行"], en: ["Sequential encryption"] },
                            leaf: {
                              score: 15, labId: "aes_cbc_lab", qas: ["conf_diff_modes"],
                              waves: [{ name: { zh: "暴力破解 & 重复块模式分析", en: "Brute Force & Pattern Analysis" }, blocked: true, detail: { zh: "AES + 随机 IV 链式异或，彻底隐匿所有交易规律！", en: "Random IV chaining completely hides repeated plaintext blocks!" } }]
                            }
                          },
                          {
                            id: "m1_ctr", tag: "CFB / OFB / CTR",
                            label: { zh: "CFB / OFB / CTR (流式/计数器模式)", en: "CFB / OFB / CTR Modes" },
                            what: { zh: "将分组密码改造成流式模式；CTR 对递增计数器加密后异或。", en: "Turns block cipher into stream-like mode; CTR encrypts counters." },
                            pros: { zh: ["隐藏规律、无需填充，CTR 支持多核高速并行"], en: ["Hides patterns; CTR supports full parallel throughput"] },
                            cons: { zh: ["同一密钥下 Nonce/计数器绝不可重复"], en: ["Nonce/counter must never repeat under same key"] },
                            leaf: {
                              score: 15, labId: "aes_stream_mode_lab", qas: ["conf_diff_modes"],
                              waves: [{ name: { zh: "10GB 吞吐压测 & 模式分析", en: "10GB Throughput & Pattern Test" }, blocked: true, detail: { zh: "CTR 多核并行极速完成 10GB 加密，且密文毫无统计规律！", en: "Parallel CTR encrypts 10GB rapidly with zero pattern leakage!" } }]
                            }
                          }
                        ]
                      }
                    }
                  ]
                }
              }
            ]
          }
        },
        {
          id: "m1_asym", tag: "Asymmetric / PKC",
          label: { zh: "非对称加密 (Asymmetric / PKC)", en: "Asymmetric / PKC" },
          what: { zh: "使用公钥和私钥成对进行大整数模幂运算加解密。", en: "Uses a public/private key pair via modular exponentiation." },
          pros: { zh: ["无需预先共享密钥，适合公网换密钥与签名"], en: ["No pre-shared key; ideal for key exchange & signing"] },
          cons: { zh: ["比对称慢上千倍，绝不能直接批量加密 10GB 流水"], en: ["~1000x slower; unsuitable for 10GB bulk encryption"] },
          leaf: {
            score: 4, labId: "pkc_slow_lab", qas: ["pkc_all_qa"],
            waves: [{ name: { zh: "10GB 夜间批处理超时风险", en: "10GB Nightly Batch Timeout" }, blocked: false, detail: { zh: "RSA 直接加密 10GB 耗时超 4.5 小时，次日财务对账彻底瘫痪！", en: "Direct RSA encryption of 10GB takes 4.5+ hours, breaking nightly ops!" } }]
          }
        }
      ]
    }
  },

  // M2: Ch 3 防文件篡改、防拖库、防接口双改
  {
    id: "M2",
    short: { zh: "新版本发布防篡改与防拖库", en: "Release Day Tamper & DB Leak" },
    title: { zh: "挑战 2 · 新版本发布日：防安装包篡改、口令拖库与接口伪造", en: "M2 · Release Day: Anti-Tamper, DB & API Auth" },
    dept: { zh: "🏢 后端与安全组", en: "🏢 Backend & SecOps" },
    props: ["I", "Au"],
    maxScore: 15,
    req: {
      zh: "【周二 10:00 · 新版本发布日】官网刚上线 NovaApp v3.0 就疑似被植木马，同时员工口令库怕拖库、支付回调接口遭中间人改金额！请分 3 步逐一化解。",
      en: "[Tue 10:00 · Release Day] Trojanized app downloads, password DB exposure risk, and tampered payment callbacks! Resolve all 3 steps."
    },
    stages: [
      {
        id: "m2_s1",
        title: { zh: "第 1 步：防下载包篡改", en: "Step 1: File Download" },
        root: {
          prompt: { zh: "官网发布客户端下载时，管理员应配合哪种哈希算法供用户校验完整性？", en: "Which hash algorithm should the admin publish for download verification?" },
          options: [
            {
              id: "m2_md5", tag: "128-bit",
              label: { zh: "MD5 / SHA-1 哈希摘要", en: "MD5 / SHA-1 Digest" },
              what: { zh: "输出 128-bit (MD5) 或 160-bit (SHA-1) 定长指纹。", en: "Outputs 128-bit (MD5) or 160-bit (SHA-1) digest." },
              pros: { zh: ["计算极快"], en: ["Very fast"] },
              cons: { zh: ["已被生日攻击 (2^(n/2)) 与实用碰撞攻破"], en: ["Broken by collision & Birthday Attack (2^(n/2))"] },
              leaf: {
                score: 2, labId: "hash_md5_lab", qas: ["hash_integrity"],
                waves: [{ name: { zh: "生日攻击 (2^64) 与木马包碰撞伪造", en: "Birthday Attack (2^64) & Trojan Collision" }, blocked: false, detail: { zh: "黑客造出与官网 MD5 完全一致的木马安装包，用户验签被骗！", en: "Attacker crafted a trojanized binary with the exact same MD5 digest!" } }]
              }
            },
            {
              id: "m2_sha256", tag: "256-bit",
              label: { zh: "SHA-256 哈希摘要", en: "SHA-256 Digest" },
              what: { zh: "输出 256-bit 定长指纹，用户下载后本地重算比对。", en: "256-bit digest; users recompute locally and compare." },
              pros: { zh: ["满足三大安全抗性与雪崩效应，抗生日攻击"], en: ["Satisfies 3 hash resistances + Avalanche Effect"] },
              cons: { zh: ["本身无密钥，不防无认证信道的双改"], en: ["Keyless; does not authenticate sender"] },
              leaf: {
                score: 5, labId: "hash_sha256_lab", qas: ["hash_integrity"],
                waves: [{ name: { zh: "安装包被篡改 1 bit 检测", en: "1-Bit Tamper Detection" }, blocked: true, detail: { zh: "雪崩效应让摘要面目全非，用户本地比对立刻拦截木马！", en: "Avalanche Effect alters the digest completely; tampering caught instantly!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m2_s2",
        title: { zh: "第 2 步：防口令库拖库", en: "Step 2: Password DB" },
        root: {
          prompt: { zh: "员工密码存入数据库时，采用哪种存储机制？", en: "How should user passwords be stored in the database?" },
          options: [
            {
              id: "m2_nosalt", tag: "Direct Hash",
              label: { zh: "直接存 SHA-256(密码)（无盐）", en: "Plain SHA-256(Password) (Unsalted)" },
              what: { zh: "把用户密码直接做一次哈希存库。", en: "Hashes the password once without salt." },
              pros: { zh: ["实现最简单"], en: ["Simplest to implement"] },
              cons: { zh: ["同密码存出相同密文，怕预计算彩虹表与 GPU 秒破"], en: ["Identical passwords match; vulnerable to Rainbow Tables & GPU"] },
              leaf: {
                score: 2, labId: "pwd_nosalt_lab", qas: ["salt_stretch"],
                waves: [{ name: { zh: "拖库后彩虹表碰撞攻击", en: "Rainbow Table Lookup" }, blocked: false, detail: { zh: "黑客用彩虹表 3 秒反查出全部弱口令，且一眼看出谁和谁密码相同！", en: "Rainbow tables crack weak passwords in seconds and expose identical ones!" } }]
              }
            },
            {
              id: "m2_salt", tag: "Salt + Stretching",
              label: { zh: "每用户独立随机盐 (Salt) + 密钥拉伸 (Key Stretching)", en: "Unique Salt + Key Stretching" },
              what: { zh: "为每人生成随机盐拼接密码，并套娃重复迭代哈希数万次。", en: "Unique random Salt per user + iterated hashing." },
              pros: { zh: ["同密码存出完全不同密文，废彩虹表并大幅拖慢暴力破解"], en: ["Defeats Rainbow Tables & drastically slows brute force"] },
              cons: { zh: ["需额外存储每条记录的 Salt"], en: ["Must store per-user Salt alongside hash"] },
              leaf: {
                score: 5, labId: "salt_lab", qas: ["salt_stretch"],
                waves: [
                  { name: { zh: "预计算彩虹表攻击", en: "Rainbow Table Attack" }, blocked: true, detail: { zh: "每条记录带独立随机盐，彩虹表彻底废掉！", en: "Unique per-user salts completely invalidate Rainbow Tables!" } },
                  { name: { zh: "GPU 高速离线暴力破解", en: "Offline GPU Brute Force" }, blocked: true, detail: { zh: "密钥拉伸把每次猜密拖慢 10 万倍，离线破解无望！", en: "100,000x Key Stretching cripples offline brute-force cracking!" } }
                ]
              }
            }
          ]
        }
      },
      {
        id: "m2_s3",
        title: { zh: "第 3 步：防接口报文双改", en: "Step 3: API Auth" },
        root: {
          prompt: { zh: "支付回调报文跨公网传输，选哪种校验防止黑客“改金额 + 重算摘要”？", en: "How to stop an attacker from modifying both API payload and digest?" },
          options: [
            {
              id: "m2_plain_api", tag: "Keyless Hash",
              label: { zh: "无密钥 SHA-256", en: "Keyless SHA-256" },
              what: { zh: "发送方附带报文 SHA-256，接收方重算校验。", en: "Sends SHA-256(Message) without any secret key." },
              pros: { zh: ["无需管理密钥"], en: ["No key management"] },
              cons: { zh: ["黑客改完金额顺手重算新 SHA-256 即可蒙混过关"], en: ["Attacker modifies payload and recomputes SHA-256 effortlessly"] },
              leaf: {
                score: 2, labId: "api_keyless_lab", qas: ["mac_hmac"],
                waves: [{ name: { zh: "中间人双改金额与摘要", en: "MiTM Dual Tampering" }, blocked: false, detail: { zh: "因为没密钥，黑客把 $100 改成 $99999 并附上新哈希，服务器竟然放行了！", en: "Attacker changed $100 to $99999 with a fresh hash and bypassed validation!" } }]
              }
            },
            {
              id: "m2_hmac", tag: "MAC / HMAC-SHA256",
              label: { zh: "带共享密钥消息认证码 (MAC，常用实现 HMAC-SHA256)", en: "Keyed MAC (implemented as HMAC-SHA256)" },
              what: { zh: "将收发双方共享密钥 K 混入哈希生成认证标签（MAC 为大类，HMAC 为具体实现）。", en: "Mixes shared secret key K into SHA-256 (MAC = category, HMAC = hash-based implementation)." },
              pros: { zh: ["同时保护完整性 (I) 与真实性 (Au)，无密钥无法伪造"], en: ["Guarantees Integrity + Authenticity; unforgeable without K"] },
              cons: { zh: ["双方共享同一密钥，不提供不可否认性"], en: ["No Non-repudiation since both hold K"] },
              leaf: {
                score: 5, labId: "hmac_lab", qas: ["mac_hmac"],
                waves: [{ name: { zh: "中间人双改金额与伪造标签", en: "MiTM Payload & Tag Forgery" }, blocked: true, detail: { zh: "黑客缺少共享密钥 K 算不出合法 HMAC，请求被当场拦截！", en: "Without shared key K, forged tag fails verification immediately!" } }]
              }
            }
          ]
        }
      }
    ]
  },

  // M3: Ch 4–6 非对称算法对比与 CA 信任链（直接按算法选型对比！）
  {
    id: "M3",
    short: { zh: "跨国 500 万并购在线签约", en: "$5M Cross-Border Online M&A" },
    title: { zh: "挑战 3 · 跨国 500 万并购在线签约：换密钥、验身份与防赖账", en: "M3 · $5M Online M&A: Key Exchange, CA & Signing" },
    dept: { zh: "🏢 跨国架构与法务部", en: "🏢 Global Infra & Legal" },
    props: ["C", "Au", "R"],
    maxScore: 15,
    req: {
      zh: "【周三 14:30 · 跨国并购签约】奥克兰总部与伦敦合作方跨公网签署 500 万并购协议：既要选对非对称算法（DH / ECDH / RSA / 数字签名），又要靠 CA 信任链防公钥掉包！",
      en: "[Wed 14:30 · Global M&A] Auckland HQ & London partner sign a $5M contract online: compare DH / ECDH / RSA / Digital Signatures and stop MiTM via CA certs!"
    },
    stages: [
      {
        id: "m3_s1",
        title: { zh: "第 1 步：选密钥交换/加密算法", en: "Step 1: Key Exchange / RSA" },
        root: {
          prompt: { zh: "跨公网协商/传输本次会话的 AES 密钥，对比选用哪一种非对称算法？", en: "Select an asymmetric algorithm to establish the AES session key:" },
          options: [
            {
              id: "m3_dh", tag: "DLP · Classic",
              label: { zh: "传统 Diffie-Hellman (DH)", en: "Classic Diffie-Hellman (DH)" },
              what: { zh: "交换 G^a mod n 与 G^b mod n 协商出共享密钥。", en: "Exchanges G^a mod n & G^b mod n over DLP." },
              pros: { zh: ["抗被动窃听，支持前向协商"], en: ["Resists passive eavesdropping"] },
              cons: { zh: ["需要长密钥 (3072-bit) 较慢；无 CA 认证时怕 MiTM"], en: ["Long keys (3072-bit) slower; vulnerable to MiTM without certs"] },
              leaf: {
                score: 4, labId: "dh_lab", qas: ["pkc_all_qa"],
                waves: [{ name: { zh: "被动窃听公开交换值 X, Y", en: "Passive Eavesdropping on X, Y" }, blocked: true, detail: { zh: "离散对数难题 (DLP) 阻止窃听者反推共享密钥！", en: "Discrete Logarithm Problem (DLP) blocks passive key recovery!" } }]
              }
            },
            {
              id: "m3_ecdh", tag: "ECDLP · Short Key",
              label: { zh: "椭圆曲线 ECDH", en: "Elliptic-Curve DH (ECDH)" },
              what: { zh: "在椭圆曲线上执行密钥协商。", en: "Key agreement over elliptic curves (ECDLP)." },
              pros: { zh: ["更短密钥达同等安全强度，计算更快、省带宽电量"], en: ["Much shorter keys for equal security; faster & lighter"] },
              cons: { zh: ["同样需配合 CA 证书验证对方身份防 MiTM"], en: ["Still needs CA certificate authentication against MiTM"] },
              leaf: {
                score: 5, labId: "ecdh_lab", qas: ["pkc_all_qa"],
                waves: [{ name: { zh: "被动窃听 & 移动端性能压测", en: "Eavesdropping & Performance Test" }, blocked: true, detail: { zh: "256-bit ECDH 等效 3072-bit DH，安全且极速！", en: "256-bit ECDH equals 3072-bit DH at a fraction of the compute cost!" } }]
              }
            },
            {
              id: "m3_rsa", tag: "Factorization",
              label: { zh: "RSA 非对称加密传密钥", en: "RSA Key Transport" },
              what: { zh: "用对方公钥 <e,n> 加密随机 AES 密钥，私钥 <d,n> 解密。", en: "Encrypts AES key with recipient's RSA public key <e,n>." },
              pros: { zh: ["既能加密传短密钥，也能做数字签名"], en: ["Supports both short-key encryption and digital signatures"] },
              cons: { zh: ["速度慢不能直接加密大文件；私钥泄露影响历史抓包"], en: ["Too slow for bulk files; no forward secrecy if private key leaks"] },
              leaf: {
                score: 5, labId: "rsa_lab", qas: ["pkc_all_qa"],
                waves: [{ name: { zh: "截获公钥与密文反推私钥 d", en: "Deriving Private Key d" }, blocked: true, detail: { zh: "大整数分解难题阻止攻击者从 n 分解出 p, q 算出 d！", en: "Integer factorization stops attackers from computing d from n!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m3_s2",
        title: { zh: "第 2 步：防公钥冒充 (CA 证书)", en: "Step 2: CA Trust Chain" },
        root: {
          prompt: { zh: "怎么确认公网收到的公钥确实属于伦敦合作方，而非黑客 Eve 的假公钥？", en: "How do you verify a public key belongs to your partner, not Eve?" },
          options: [
            {
              id: "m3_rawpk", tag: "No Verification",
              label: { zh: "公网裸发公钥 / 自签名证书", en: "Raw Public Key / Self-Signed Cert" },
              what: { zh: "直接发送公钥或自己给自己签发的证书。", en: "Sends raw public key or self-signed certificate." },
              pros: { zh: ["零成本"], en: ["Zero cost"] },
              cons: { zh: ["黑客 Eve 中途掉包公钥实施中间人攻击 (MiTM)"], en: ["Trivially swapped by Eve for a MiTM attack"] },
              leaf: {
                score: 2, labId: "pk_raw_lab", qas: ["pkc_all_qa"],
                waves: [{ name: { zh: "Eve 公钥掉包中间人攻击 (MiTM)", en: "Eve Public-Key Swap (MiTM)" }, blocked: false, detail: { zh: "无权威 CA 验签，Eve 替换公钥后全程明文偷看！", en: "Without CA verification, Eve swaps keys and decrypts everything!" } }]
              }
            },
            {
              id: "m3_pki", tag: "X.509 · Chain of Trust",
              label: { zh: "CA 签发 X.509 证书 (PKI 信任链)", en: "CA-Signed X.509 Cert (PKI Chain)" },
              what: { zh: "由权威 CA 用私钥签发证书绑定身份与公钥，客户端沿根 CA 验签。", en: "Trusted CA binds identity + public key in X.509 certificate." },
              pros: { zh: ["全球自动建立信任，彻底粉碎 MiTM 冒充"], en: ["Automated global trust; defeats MiTM key spoofing"] },
              cons: { zh: ["需支付 CA 签发费用与管理证书续期"], en: ["CA issuance & lifecycle cost"] },
              leaf: {
                score: 5, labId: "pki_ca_lab", qas: ["pkc_all_qa"],
                waves: [{ name: { zh: "伪造假证书实施 MiTM", en: "Forged Certificate MiTM" }, blocked: true, detail: { zh: "客户端沿 Root CA 信任链验签，瞬间拦截假证书！", en: "Root CA Chain of Trust verification rejects the forged cert!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m3_s3",
        title: { zh: "第 3 步：电子合同防赖账", en: "Step 3: Digital Signature" },
        root: {
          prompt: { zh: "签署 500 万电子合同时，选用哪种机制既防篡改又防合作方事后赖账？", en: "Which mechanism prevents both contract tampering and repudiation?" },
          options: [
            {
              id: "m3_c_hmac", tag: "Shared Secret",
              label: { zh: "附带共享密钥 HMAC", en: "Shared-Key HMAC" },
              what: { zh: "用双方共享的密钥 K 计算合同认证标签。", en: "Computes HMAC tag with shared secret K." },
              pros: { zh: ["防外部第三方伪造与篡改"], en: ["Blocks outside tampering"] },
              cons: { zh: ["双方都持有同一把 K，对方在法庭可反咬是你自己伪造的！"], en: ["Cannot prove authorship—no Non-repudiation!"] },
              leaf: {
                score: 2, labId: "contract_hmac_lab", qas: ["pkc_all_qa"],
                waves: [{ name: { zh: "合作方法庭抵赖 (Repudiation)", en: "Contract Repudiation in Court" }, blocked: false, detail: { zh: "因双方共享同一密钥，无法证明标签不是你自造的，败诉！", en: "Both hold K, so you cannot legally prove they signed it!" } }]
              }
            },
            {
              id: "m3_c_sign", tag: "RSA / DSA / ECDSA",
              label: { zh: "数字签名 (先哈希再私钥签名)", en: "Digital Signature (Hash-then-Sign)" },
              what: { zh: "先算合同 SHA-256，再用签名方独有私钥加密摘要，公钥验签。", en: "Hashes contract then signs digest with unique private key." },
              pros: { zh: ["唯一提供不可否认性，同时保完整性与真实性"], en: ["Only mechanism providing Non-repudiation + Integrity + Authenticity"] },
              cons: { zh: ["DSA/ECDSA 专职签名不能加密；需严管私钥"], en: ["DSA/ECDSA are signing-only; private key must stay secret"] },
              leaf: {
                score: 5, labId: "dsa_sign_lab", qas: ["pkc_all_qa"],
                waves: [{ name: { zh: "合同篡改与合作方赖账", en: "Tampering & Repudiation" }, blocked: true, detail: { zh: "只有对方持有私钥能签出该签名，法务举证铁证如山！", en: "Only the signer holds the private key—airtight Non-repudiation!" } }]
              }
            }
          ]
        }
      }
    ]
  },

  // M4: Ch 7 排查公司不同漏洞 → 识别 → 消除闭环
  {
    id: "M4",
    short: { zh: "红色告警：钓鱼、病毒与断网", en: "Red Alert: Phish, Malware & DDoS" },
    title: { zh: "挑战 4 · 红色 SOC 告警：钓鱼、8 类病毒与 DDoS 全面清剿", en: "M4 · Red SOC Alert: Phishing, 8 Malware & DDoS" },
    dept: { zh: "🏢 SOC 安全运营中心", en: "🏢 SOC Operations" },
    props: ["C", "I", "A"],
    maxScore: 15,
    req: {
      zh: "【周四 09:15 · 红色 SOC 应急响铃】公司同时爆发社工骗局、8 类终端恶意软件和 50Gbps DDoS！请逐一排查告警、识别漏洞与威胁类型，并亲手选择对应方案消除它们！",
      en: "[Thu 09:15 · Red SOC Alert] Inspect live alerts across Social Engineering, 8 Malware strains, and DDoS/DOLLS—identify each threat and apply the exact remediation!"
    },
    stages: [
      {
        id: "m4_s1",
        title: { zh: "第 1 步：排查社工漏洞", en: "Step 1: Social Eng Alerts" },
        root: {
          prompt: { zh: "进入邮件与 DNS 告警台，逐条识别 5 类社工漏洞并消除：", en: "Inspect 5 social engineering alerts and neutralize each:" },
          options: [
            {
              id: "m4_se", tag: "5 SocEng Alerts",
              label: { zh: "进入社工漏洞排查台 (Phishing / Spear / Whaling / Pharming / Image Spam)", en: "Launch Social Engineering Triage" },
              what: { zh: "根据现场线索识别 5 种社工骗局并阻断。", en: "Identify all 5 social engineering attacks from clues." },
              pros: { zh: ["封堵“人为薄弱环节”入口"], en: ["Hardens the human perimeter"] },
              cons: { zh: ["需配合 DNSSEC 与持续安全意识培训"], en: ["Requires ongoing awareness + technical filters"] },
              leaf: {
                score: 5, labId: "soc_eng_lab", qas: ["vuln_threat_qa"],
                waves: [{ name: { zh: "Whaling 假冒董事长 & Pharming DNS 劫持", en: "Whaling & Pharming DNS Hijack" }, blocked: true, detail: { zh: "5 类社工骗局全部识破并拦截！", en: "All 5 social engineering vectors identified and blocked!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m4_s2",
        title: { zh: "第 2 步：清剿 8 类恶意软件", en: "Step 2: 8 Malware Strains" },
        root: {
          prompt: { zh: "进入终端查杀台，逐波识别 8 类 PPT 恶意软件并配对消除方案：", en: "Identify all 8 PPT malware strains and match each cure:" },
          options: [
            {
              id: "m4_mw8", tag: "8 Malware + 4-Gen AV",
              label: { zh: "进入 8 波恶意软件识别与消除实战", en: "Launch 8-Wave Malware Remediation" },
              what: { zh: "识别 Virus / Worm / Trojan / Fileless / Polymorphic / Ransomware / Logic Bomb / Botnet & Hardware Keylogger 并对症清除。", en: "Identify & cure all 8 PPT malware strains + 1st–4th Gen AV / Sandboxing." },
              pros: { zh: ["吃透两把分类尺子与针对性查杀手段"], en: ["Masters both classification axes & exact remediation"] },
              cons: { zh: ["多态需沙箱，硬件键盘记录器需物理巡检"], en: ["Polymorphic needs Sandboxing; hardware keyloggers need physical checks"] },
              leaf: {
                score: 5, labId: "malware_8wave_lab", qas: ["vuln_threat_qa"],
                waves: [
                  { name: { zh: "多态病毒绕过 1st Gen 特征码杀软", en: "Polymorphic Evading 1st-Gen AV" }, blocked: true, detail: { zh: "升级 4th Gen AV + Sandboxing 沙箱动态拦截！", en: "4th-Gen AV + Sandboxing catches mutating payloads!" } },
                  { name: { zh: "无文件病毒纯驻留内存 (RAM)", en: "Fileless RAM-Only Malware" }, blocked: true, detail: { zh: "监控 PowerShell 与内存进程，彻底清除！", en: "RAM & PowerShell monitoring neutralizes fileless attack!" } }
                ]
              }
            }
          ]
        }
      },
      {
        id: "m4_s3",
        title: { zh: "第 3 步：消除 DDoS 与架构漏洞", en: "Step 3: DDoS & DOLLS" },
        root: {
          prompt: { zh: "为 5 个公司架构漏洞匹配 DOLLS 原则，并部署 DDoS 三道防线：", en: "Fix 5 architectural flaws with DOLLS and deploy 3-stage DDoS defense:" },
          options: [
            {
              id: "m4_dd", tag: "DDoS + DOLLS Matcher",
              label: { zh: "进入 DOLLS 漏洞修复与 DDoS 三防线实操", en: "Launch DOLLS Fixer & DDoS Defense" },
              what: { zh: "亲手把现实漏洞配对到 DOLLS 五原则，并演练事前/事中/事后 DDoS 防线。", en: "Match real flaws to DOLLS principles & activate 3-stage DDoS defense." },
              pros: { zh: ["纵深防御，消除单点架构缺陷"], en: ["Layered defense eliminates single-point flaws"] },
              cons: { zh: ["规则过多时需牢记 Simplicity"], en: ["Must enforce Simplicity to avoid misconfiguration"] },
              leaf: {
                score: 5, labId: "dolls_av_ddos_lab", qas: ["vuln_threat_qa"],
                waves: [{ name: { zh: "50Gbps DDoS 洪泛 & 架构审计", en: "50Gbps DDoS & Architecture Audit" }, blocked: true, detail: { zh: "DDoS 三防线与 DOLLS 五原则全部落地！", en: "3-stage DDoS defense & all 5 DOLLS principles verified!" } }]
              }
            }
          ]
        }
      }
    ]
  },

  // M5: Ch 8 独立任务 — 个人身份认证（Know / Have / Are → MFA）
  {
    id: "M5",
    short: { zh: "封堵账号撞库与门禁冒用", en: "Stop Account Takeover & Badges" },
    title: { zh: "挑战 5 · 封堵员工账号撞库与门禁卡冒用事件", en: "M5 · Stop Account Takeover & Stolen Badge Misuse" },
    dept: { zh: "🏢 身份安全组", en: "🏢 Identity Security" },
    props: ["Au"],
    maxScore: 15,
    req: {
      zh: "【周五 09:00 · 账号登录加固】公司近期频发撞库盗号与门禁卡丢失事件！请单独对比三大认证零件（Know / Have / Are），并组合落地合规的多因素认证 (MFA)。",
      en: "[Fri 09:00 · Login Hardening] Staff hit by credential stuffing and lost badges! Compare Know / Have / Are factors individually, then build compliant MFA."
    },
    root: {
      prompt: { zh: "第 1 层决策：对比三大单一认证要素 (Know / Have / Are)，或直接组合落地 MFA：", en: "Layer 1: Compare the 3 single factors (Know/Have/Are) or combine them into MFA:" },
      options: [
        {
          id: "m5_pwd", tag: "Factor 1 · Know",
          label: { zh: "单因素：密码 (Something You Know)", en: "Single Factor: Password (Know)" },
          what: { zh: "仅凭员工记忆的账号密码登录。", en: "Relies solely on a memorized password." },
          pros: { zh: ["零硬件成本，部署最简单"], en: ["Zero hardware cost"] },
          cons: { zh: ["怕 4 大攻击面、掩码攻击与密码复用多米诺效应"], en: ["Exposed to 4 attack surfaces, mask attacks & password reuse"] },
          leaf: {
            score: 4, labId: "pwd_single_lab", qas: ["ch8_auth_qa"],
            waves: [{ name: { zh: "密码复用撞库 & 肩窥攻击", en: "Credential Stuffing & Shoulder Surfing" }, blocked: false, detail: { zh: "员工在外部泄露同一密码，黑客直接登进公司系统！", en: "Reused password leaked elsewhere unlocks the corporate portal!" } }]
          }
        },
        {
          id: "m5_have", tag: "Factor 2 · Have",
          label: { zh: "单因素：令牌 / 智能卡 / 无源 RFID (Something You Have)", en: "Single Factor: Token / Smart Card / RFID (Have)" },
          what: { zh: "依赖随身携带的物理设备或芯片卡（含电子护照 MRZ/OCR 防偷读）。", en: "Physical token, smart card, or passive RFID (with MRZ/OCR)." },
          pros: { zh: ["防远程纯密码撞库，电子护照 MRZ 防隔空偷读"], en: ["Stops remote password stuffing; MRZ protects e-Passports"] },
          cons: { zh: ["单一物理设备遗失或被盗时可能被捡到者冒用"], en: ["Lost or stolen single physical device can be misused"] },
          leaf: {
            score: 8, labId: "rfid_epassport_lab", qas: ["ch8_auth_qa"],
            waves: [
              { name: { zh: "隔包近距偷读电子护照无源 RFID", en: "Silent e-Passport RFID Skimming" }, blocked: true, detail: { zh: "未光学扫描 MRZ/OCR 算不出密钥，芯片拒绝响应！", en: "Without optical MRZ/OCR scan, chip refuses access!" } },
              { name: { zh: "门禁卡忘在咖啡厅被捡走", en: "Lost Badge Misuse" }, blocked: false, detail: { zh: "缺少第二要素校验，捡卡者直接刷开了门禁！", en: "Without a 2nd factor, finder used the stolen card!" } }
            ]
          }
        },
        {
          id: "m5_bio", tag: "Factor 3 · Are",
          label: { zh: "单因素：生物识别 · 虹膜/视网膜 (Something You Are)", en: "Single Factor: Biometrics (Are)" },
          what: { zh: "依赖唯一生理特征做 1:1 核验或 1:N 检索（动态权衡 FRR vs FAR）。", en: "Physiological biometrics (1:1 vs 1:N, FRR vs FAR)." },
          pros: { zh: ["不可遗忘、极难被他人随身顺走"], en: ["Cannot be forgotten or physically stolen"] },
          cons: { zh: ["一旦泄露永久无法更换；需严控最危险的 FAR (Type II 认假)"], en: ["Irrevocable if leaked; must minimize FAR (Type II)"] },
          leaf: {
            score: 11, labId: "biometrics_lab", qas: ["ch8_auth_qa"],
            waves: [{ name: { zh: "阈值调优拦截冒充者 (FAR Type II)", en: "Impostor Rejection (FAR Type II)" }, blocked: true, detail: { zh: "收紧阈值压低 FAR，成功拦截冒充者！", en: "Tighter threshold keeps dangerous FAR (Type II) minimal!" } }]
          }
        },
        {
          id: "m5_mfa", tag: "Combo · MFA (≥2 Factors)",
          label: { zh: "组合落地：MFA 多因素认证 (Know + Have / Are)", en: "Combine into MFA (≥2 Distinct Factors)" },
          what: { zh: "亲手从 Know / Have / Are 零件中组合 ≥2 种不同类别构建防线。", en: "Combine ≥2 distinct categories from Know, Have, and Are." },
          pros: { zh: ["任一单一零件失守（泄密或丢卡）都无法突破登录防线"], en: ["Compromising one factor alone cannot breach login"] },
          cons: { zh: ["需维护令牌/生物录入与挂失流程"], en: ["Requires token/biometric lifecycle management"] },
          leaf: {
            score: 15, labId: "mfa_otp_lab", qas: ["ch8_auth_qa"],
            waves: [{ name: { zh: "盗密撞库 + 钓鱼窃取密码登录尝试", en: "Stolen Password Login Attempt" }, blocked: true, detail: { zh: "黑客只有 Know（密码），缺 Have/Are 第二因素，登录当场被拒！", en: "Attacker lacks the 2nd factor (Have/Are)—login blocked!" } }]
          }
        }
      ]
    }
  },

  // M6: Ch 9 独立任务 — 先选集中总管服务器 → 再定远程传密 → 最后文件授权
  {
    id: "M6",
    short: { zh: "500人新办公区接入与权限", en: "500-Staff Access & File Governance" },
    title: { zh: "挑战 6 · 500 人新办公区启用：总管服务器 → 远程传密 → 文件授权", en: "M6 · 500-Staff Office: AAA Server → Remote Auth → File ACL" },
    dept: { zh: "🏢 企业基础架构组", en: "🏢 Enterprise Infra" },
    props: ["Au", "C", "I"],
    maxScore: 15,
    req: {
      zh: "【周五 14:00 · 500 人新办公区启用】按真实运维顺序搭好三层架构：① 先选集中 AAA/KDC 总管服务器；② 再定出差远程怎么安全传密；③ 最后配置进门后的文件授权模型！",
      en: "[Fri 14:00 · 500-Staff Office Launch] Build in real engineering order: ① Centralized AAA/KDC Server → ② Remote Auth Protocol → ③ File Access Control Model."
    },
    stages: [
      {
        id: "m6_s1",
        title: { zh: "第 1 步：先选总管服务器", en: "Step 1: AAA / KDC Server" },
        root: {
          prompt: { zh: "第 1 步：先为 500 人公司搭好集中式 AAA / 密钥总管服务器：", en: "Step 1: Choose the centralized AAA / KDC server first:" },
          options: [
            {
              id: "m6_kdc", tag: "Windows · M1/M2",
              label: { zh: "AD + LDAP + Kerberos (KDC 票据分发)", en: "AD + LDAP + Kerberos (KDC)" },
              what: { zh: "纯对称加密签发 M1(TGT) 与 M2(服务票据)，配合目录树统一管账号。", en: "Symmetric KDC issuing M1/M2 tickets with AD/LDAP directory." },
              pros: { zh: ["Windows 办公域控首选，消除 N(N-1)/2 密钥爆炸并支持 SSO"], en: ["Ideal for Windows domain SSO; solves key explosion"] },
              cons: { zh: ["依赖全网时钟同步且 KDC 需做冗余"], en: ["Needs clock sync & KDC redundancy"] },
              leaf: {
                score: 5, labId: "kdc_kerberos_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "500 人 Windows 办公单点登录", en: "500-User Domain SSO" }, blocked: true, detail: { zh: "M1/M2 票据自动签发，AD 目录一键管理全员！", en: "M1/M2 tickets deliver seamless SSO without key explosion!" } }]
              }
            },
            {
              id: "m6_rad", tag: "UDP · Wi-Fi/VPN",
              label: { zh: "RADIUS 服务器 (UDP)", en: "RADIUS Server (UDP)" },
              what: { zh: "基于 UDP 的轻量 AAA 服务器，仅对数据包中的密码字段加密。", en: "UDP-based AAA server encrypting only the password field." },
              pros: { zh: ["Wi-Fi 802.1X 与 VPN 接入标准搭档，带全量 Accounting 记账"], en: ["Standard for Wi-Fi 802.1X & VPN AAA"] },
              cons: { zh: ["只加密密码字段，且认证与授权耦合"], en: ["Encrypts password only; couples AuthN & AuthZ"] },
              leaf: {
                score: 5, labId: "radius_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "企业 Wi-Fi / VPN 统一接入与记账", en: "Wi-Fi / VPN AAA Logging" }, blocked: true, detail: { zh: "RADIUS 稳定完成集中认证、授权与审计日志！", en: "RADIUS handles centralized AuthN, AuthZ & Accounting!" } }]
              }
            },
            {
              id: "m6_tac", tag: "TCP · Router Admin",
              label: { zh: "TACACS+ 服务器 (TCP)", en: "TACACS+ Server (TCP)" },
              what: { zh: "基于可靠 TCP，加密整个数据包正文并将 A/A/A 彻底分离。", en: "TCP-based AAA with full packet encryption and separate A/A/A." },
              pros: { zh: ["路由器/交换机运维首选，可精细审批每条命令"], en: ["Best for router/switch admin with per-command authorization"] },
              cons: { zh: ["开销略高于 UDP 的 RADIUS"], en: ["Slightly higher overhead than RADIUS"] },
              leaf: {
                score: 5, labId: "tacacs_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "管理抓包 & 越权删路由配置", en: "Admin Sniffing & Rogue Command" }, blocked: true, detail: { zh: "TCP 全包加密 + 独立授权模块精准拦下高危命令！", en: "Full TCP encryption + granular AuthZ blocks destructive commands!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m6_s2",
        title: { zh: "第 2 步：出差远程怎么传密", en: "Step 2: Remote Protocol" },
        root: {
          prompt: { zh: "第 2 步：总管服务器就绪后，出差员工跨公网连回来选用哪种远程认证传输协议？", en: "Step 2: Choose the remote authentication protocol to connect back:" },
          options: [
            {
              id: "m6_pap", tag: "2-Way Plaintext",
              label: { zh: "PAP (口令认证协议)", en: "PAP" },
              what: { zh: "客户端直接发送账号和密码给服务器核对。", en: "Sends username and password directly." },
              pros: { zh: ["配置最简单"], en: ["Simplest"] },
              cons: { zh: ["明文传输密码，抓包即泄密"], en: ["Plaintext credentials exposed to sniffing"] },
              leaf: {
                score: 1, labId: "pap_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "酒店 Wi-Fi 抓包嗅探", en: "Hotel Wi-Fi Packet Sniffing" }, blocked: false, detail: { zh: "Wireshark 直接看到明文账号和密码！", en: "Sniffer reads plaintext credentials directly off the wire!" } }]
              }
            },
            {
              id: "m6_chap", tag: "3-Way Hash · 1-Way",
              label: { zh: "CHAP (单向挑战-响应)", en: "CHAP (1-Way Challenge)" },
              what: { zh: "服务器发随机挑战，客户端回传哈希值，密码绝不发上网。", en: "Hashed challenge-response; password never crosses the wire." },
              pros: { zh: ["防抓包与重放攻击"], en: ["Stops sniffing & replay"] },
              cons: { zh: ["仅单向认证，无法验证服务器真假"], en: ["1-way only; cannot detect fake server"] },
              leaf: {
                score: 4, labId: "chap_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [
                  { name: { zh: "线路抓包窃听", en: "Wire Sniffing" }, blocked: true, detail: { zh: "密码绝不发上网，抓包看不到明文！", en: "Password never travels over the network!" } },
                  { name: { zh: "假冒接入服务器钓鱼", en: "Rogue Server Spoofing" }, blocked: false, detail: { zh: "缺少双向认证，误连假服务器。", en: "1-way auth fails to verify the server." } }
                ]
              }
            },
            {
              id: "m6_mschap", tag: "Mutual + VPN/SSH",
              label: { zh: "MS-CHAP v2 (双向认证) + VPN / SSH", en: "MS-CHAP v2 (Mutual) + VPN / SSH" },
              what: { zh: "客户端与服务器双向挑战核验，并套上 VPN / SSH 加密隧道。", en: "Mutual challenge-response paired with VPN/SSH tunnels." },
              pros: { zh: ["双向防假冒 + 全流量隧道加密"], en: ["Mutual auth + encrypted tunnel"] },
              cons: { zh: ["部署配置略复杂"], en: ["More configuration than PAP"] },
              leaf: {
                score: 5, labId: "mschapv2_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "抓包窃听 & 假冒接入服务器", en: "Sniffing & Fake Server" }, blocked: true, detail: { zh: "双向验真 + VPN/SSH 隧道，双重防护！", en: "Mutual auth + encrypted VPN/SSH blocks both!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m6_s3",
        title: { zh: "第 3 步：进门后文件怎么授权", en: "Step 3: Access Control" },
        root: {
          prompt: { zh: "第 3 步：员工验证通过进门后，按哪种访问控制模型授予核心文件读写权限？", en: "Step 3: Choose the access control model for company files:" },
          options: [
            {
              id: "m6_dac", tag: "Owner Decides",
              label: { zh: "DAC (自主访问控制)", en: "DAC (Discretionary)" },
              what: { zh: "由文件拥有者自主决定授权给谁读写。", en: "Resource owner decides permissions." },
              pros: { zh: ["个人桌面灵活易用"], en: ["Flexible for personal files"] },
              cons: { zh: ["木马可继承拥有者权限外泄机密"], en: ["Trojans inherit user rights"] },
              leaf: {
                score: 2, labId: "dac_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "木马继承拥有者权限把薪资表公开", en: "Trojan Inheriting Owner Rights" }, blocked: false, detail: { zh: "员工中招后，木马以拥有者身份篡改文件权限！", en: "Trojan inherits Alice's DAC rights and exposes payroll!" } }]
              }
            },
            {
              id: "m6_mac", tag: "Bell-LaPadula",
              label: { zh: "MAC (强制访问控制 · Bell-LaPadula)", en: "MAC (Bell-LaPadula)" },
              what: { zh: "系统强制密级标签：不向上读、不向下写。", en: "Mandatory labels: No Read Up, No Write Down." },
              pros: { zh: ["军政/核心机密防泄密，连木马都无法向下写"], en: ["Prevents classified leaks even from Trojans"] },
              cons: { zh: ["管理僵化、维护标签成本高"], en: ["Rigid administration"] },
              leaf: {
                score: 5, labId: "mac_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "越权偷看绝密 & 向下写泄密", en: "Read-Up & Write-Down Leak" }, blocked: true, detail: { zh: "Bell-LaPadula 两条铁律拦截全部违规读写！", en: "No Read Up / No Write Down blocks all classified leaks!" } }]
              }
            },
            {
              id: "m6_rbac", tag: "Job Roles",
              label: { zh: "RBAC (基于角色的访问控制)", en: "RBAC (Role-Based)" },
              what: { zh: "按岗位角色统一分配权限，员工调岗即自动换权。", en: "Assigns permissions by job role." },
              pros: { zh: ["最适合 500 人企业运维，离职调岗零残留"], en: ["Ideal for enterprise scale; clean role transitions"] },
              cons: { zh: ["需合理设计初始角色矩阵"], en: ["Requires upfront role design"] },
              leaf: {
                score: 5, labId: "rbac_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "实习生调岗后残留财务删除权限", en: "Privilege Creep on Role Change" }, blocked: true, detail: { zh: "切换角色瞬间收回旧权限，严格落实最小权限！", en: "Role change instantly revokes old privileges!" } }]
              }
            },
            {
              id: "m6_rule", tag: "Conditional Rules",
              label: { zh: "Rule-based (基于规则的访问控制)", en: "Rule-Based Access Control" },
              what: { zh: "按预设条件规则（如工作时间、IP 段）放行或拒绝。", en: "Evaluates explicit rules (time, IP, etc.)." },
              pros: { zh: ["精准拦截异常时间与境外 IP"], en: ["Blocks off-hours & external IP access"] },
              cons: { zh: ["规则繁多时易冲突"], en: ["Rule sets can conflict"] },
              leaf: {
                score: 4, labId: "rule_acl_lab", qas: ["ch9_remote_aaa_ac"],
                waves: [{ name: { zh: "凌晨 03:00 境外 IP 拉取财务库", en: "03:00 External IP Access" }, blocked: true, detail: { zh: "命中时间与 IP 拒绝规则，当场阻断！", en: "Time & IP deny rule blocks unauthorized off-hours access!" } }]
              }
            }
          ]
        }
      }
    ]
  },

  // M7: Ch 10 灾前篇 — 单机 RAID + 机房物理四防（先预防！）
  {
    id: "M7",
    short: { zh: "新机房防坏盘与物理验收", en: "Pre-Launch DC Disk & Physical" },
    title: { zh: "挑战 7 · 新机房上线验收：单机 RAID 防坏盘 → 机房物理四防", en: "M7 · Pre-Launch DC Sign-Off: Server RAID → Facility 4-Defense" },
    dept: { zh: "🏢 基础设施组", en: "🏢 Infrastructure" },
    props: ["A"],
    maxScore: 15,
    req: {
      zh: "【周六 10:00 · 新机房上线前验收】先把平时硬件与物理底线守死：第 1 步选对单机 RAID 防坏盘，第 2 步验收机房物理四防（防断电/电气火/电磁窃听/静电）！",
      en: "[Sat 10:00 · Pre-Launch DC Sign-Off] Harden hardware & physical controls first: Step 1 choose Server RAID; Step 2 pass the 4 physical facility defenses!"
    },
    stages: [
      {
        id: "m7_s1",
        title: { zh: "第 1 步：单机 RAID 冗余", en: "Step 1: Server RAID" },
        root: {
          prompt: { zh: "第 1 步（真·四选一）：为数据库服务器选择哪一级 RAID 磁盘阵列？", en: "Step 1: Select ONE RAID level for the DB server:" },
          options: [
            {
              id: "m7_r0", tag: "≥2 Disks · Striping",
              label: { zh: "RAID 0 (条带化)", en: "RAID 0 (Striping)" },
              what: { zh: "将数据分块交叉写入多块硬盘。", en: "Stripes data blocks across disks." },
              pros: { zh: ["读写最快，100% 磁盘利用率"], en: ["Fastest I/O; 100% usable capacity"] },
              cons: { zh: ["零容错！任意坏 1 盘全盘数据毁灭"], en: ["Zero fault tolerance; 1 disk loss destroys all data"] },
              leaf: {
                score: 2, labId: "raid0_lab", qas: ["ch10_pre_qa"],
                waves: [{ name: { zh: "Disk 2 突然物理坏道", en: "Disk 2 Hardware Failure" }, blocked: false, detail: { zh: "无镜像无校验，所有文件瞬间损坏无法恢复！", en: "No redundancy—losing 1 disk destroys the entire array!" } }]
              }
            },
            {
              id: "m7_r1", tag: "≥2 Disks · Mirroring",
              label: { zh: "RAID 1 (镜像)", en: "RAID 1 (Mirroring)" },
              what: { zh: "将数据 1:1 实时镜像写入两块硬盘。", en: "Writes exact 1:1 mirror across two disks." },
              pros: { zh: ["坏 1 盘无缝切镜像盘，恢复最简单"], en: ["Survives 1 disk loss seamlessly"] },
              cons: { zh: ["可用容量仅 50%，空间成本翻倍"], en: ["Only 50% usable capacity"] },
              leaf: {
                score: 8, labId: "raid1_lab", qas: ["ch10_pre_qa"],
                waves: [{ name: { zh: "Disk 2 掉线故障", en: "Disk 2 Failure" }, blocked: true, detail: { zh: "无缝从 Disk 1 镜像读取，业务零中断！", en: "Seamless failover to Disk 1 mirror—zero downtime!" } }]
              }
            },
            {
              id: "m7_r5", tag: "≥3 Disks · XOR Parity",
              label: { zh: "RAID 5 (分布式奇偶校验)", en: "RAID 5 (Distributed Parity)" },
              what: { zh: "至少 3 盘，将数据与 XOR 奇偶校验均匀分散在各盘。", en: "≥3 disks with distributed XOR parity." },
              pros: { zh: ["坏任意 1 盘用 XOR 算回，可用容量 (N-1)/N 性价比高"], en: ["Rebuilds 1 failed disk via XOR; (N-1)/N capacity"] },
              cons: { zh: ["不能同时坏 2 盘，写入有校验开销"], en: ["Fails if 2 disks die simultaneously"] },
              leaf: {
                score: 10, labId: "raid5_lab", qas: ["ch10_pre_qa"],
                waves: [{ name: { zh: "Disk 2 损坏 · XOR 实时重建", en: "Disk 2 Failure · XOR Rebuild" }, blocked: true, detail: { zh: "Disk 1 ⊕ Disk 3 精准重建丢失数据块，高性价比防坏盘！", en: "Disk 1 ⊕ Disk 3 rebuilds the lost block cleanly!" } }]
              }
            },
            {
              id: "m7_r01", tag: "≥4 Disks · Speed+Mirror",
              label: { zh: "RAID 0+1 (先条带再镜像)", en: "RAID 0+1 (Mirror of Stripes)" },
              what: { zh: "至少 4 盘，将两组条带阵列互做镜像。", en: "≥4 disks mirroring two striped sets." },
              pros: { zh: ["兼得高吞吐读写与容错能力"], en: ["High throughput + fault tolerance"] },
              cons: { zh: ["至少 4 盘、50% 利用率、成本最贵"], en: ["≥4 disks, 50% capacity, most expensive"] },
              leaf: {
                score: 9, labId: "raid01_lab", qas: ["ch10_pre_qa"],
                waves: [{ name: { zh: "高并发吞吐 + 单盘故障压测", en: "High I/O + Single Disk Failure" }, blocked: true, detail: { zh: "条带加速 + 镜像兜底，性能容错双优！", en: "Striped speed + mirrored redundancy survive cleanly!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m7_s2",
        title: { zh: "第 2 步：机房物理四防验收", en: "Step 2: Facility 4-Defense" },
        root: {
          prompt: { zh: "第 2 步：进入机房亲手勾选部署物理四防（防断电 / 电气火 / 电磁窃听 / 静电）：", en: "Step 2: Configure all 4 physical facility controls:" },
          options: [
            {
              id: "m7_fac", tag: "UPS / FM-200 / Faraday / HVAC",
              label: { zh: "进入机房物理四防配置台", en: "Launch Facility 4-Defense Config" },
              what: { zh: "勾选 UPS、Class C 清洁灭火剂、法拉第笼/TEMPEST 与 HVAC 防静电。", en: "Configure UPS, Class C clean agent, Faraday/TEMPEST & HVAC." },
              pros: { zh: ["彻底守住物理机房底线"], en: ["Protects hardware from physical hazards"] },
              cons: { zh: ["严禁误选水或腐蚀电路的干粉灭火器"], en: ["Must avoid water & corrosive dry powder"] },
              leaf: {
                score: 5, labId: "facility_4def_lab", qas: ["ch10_pre_qa"],
                waves: [{ name: { zh: "突发断电 + Class C 电气火 + 范艾克窃听", en: "Power Cut + Class C Fire + Van Eck" }, blocked: true, detail: { zh: "UPS 有序关机 + FM-200 清洁灭火 + 法拉第笼 + HVAC 防静电全部达标！", en: "UPS orderly shutdown + FM-200 + Faraday + HVAC keep servers intact!" } }]
              }
            }
          ]
        }
      }
    ]
  },

  // M8: Ch 10 灾后篇 — 异地容灾站点(含RPO/RTO & 存档位) → 事后事件响应与数字取证（再恢复与查案！）
  {
    id: "M8",
    short: { zh: "跨城灾备规划与入侵取证", en: "DR Site Planning & Forensics" },
    title: { zh: "挑战 8 · 灾前跨城容灾规划 → 凌晨火灾切换与入侵取证", en: "M8 · Pre-Planned DR Sites → 4 AM Fire Failover & Forensics" },
    dept: { zh: "🏢 业务连续性与法务组", en: "🏢 BC/DR & Forensics" },
    props: ["A", "I"],
    maxScore: 15,
    req: {
      zh: "【灾前建备胎 + 凌晨 04:00 实战检验】必须提前规划好异地容灾站点与备份策略（满足 RTO ≤ 1h、RPO ≤ 15m）以防主机房火灾；第 2 步则是真遭入侵后的法定数字取证排序！",
      en: "[Pre-Planned DR + 4 AM Test] Plan your off-site DR tier & backup strategy in advance (RTO ≤ 1h, RPO ≤ 15m) before fire strikes; Step 2 executes legal post-intrusion forensics!"
    },
    stages: [
      {
        id: "m8_s1",
        title: { zh: "第 1 步：异地容灾站点 + 存档位", en: "Step 1: DR Site & Backup" },
        root: {
          prompt: { zh: "第 1 步（真·三选一）：为主机房选择哪一类异地容灾站点（内含 RPO/RTO 手算与存档位记号灯）？", en: "Step 1: Choose ONE disaster recovery site tier (with RPO/RTO & Archive Bit lab):" },
          options: [
            {
              id: "m8_cold", tag: "Empty Facility",
              label: { zh: "Cold Site (冷站)", en: "Cold Site" },
              what: { zh: "仅配备空机房、电力与基础环境，无服务器硬件也无数据。", en: "Empty space with power/HVAC only; no hardware or data." },
              pros: { zh: ["日常维护成本最低"], en: ["Lowest cost"] },
              cons: { zh: ["灾后需买设备、拉线路、运磁带，停机长达数周"], en: ["Takes weeks to procure hardware & restore"] },
              leaf: {
                score: 4, labId: "cold_site_lab", qas: ["ch10_post_qa"],
                waves: [{ name: { zh: "主机房火灾 · RTO ≤ 1 小时检验", en: "HQ Fire · RTO ≤ 1 hr Check" }, blocked: false, detail: { zh: "采购硬件+装机+运磁带耗时 12 天，支付业务严重违约！", en: "12 days to buy hardware & restore—fails 1-hour RTO!" } }]
              }
            },
            {
              id: "m8_warm", tag: "Hardware · No Active Net",
              label: { zh: "Warm Site (温站)", en: "Warm Site" },
              what: { zh: "已装好所有服务器硬件设备，但没有活跃的互联网/电信线路，也没有最新数据备份。", en: "All hardware installed, NO active Internet/telecom facilities, NO up-to-date data." },
              pros: { zh: ["省去采购装机时间，成本折中"], en: ["Avoids hardware procurement delay; mid-range cost"] },
              cons: { zh: ["仍需接通活跃线路并导入最近备份，耗时数小时至数天"], en: ["Must activate telecom links & restore backups (hours–days)"] },
              leaf: {
                score: 7, labId: "warm_site_lab", qas: ["ch10_post_qa"],
                waves: [{ name: { zh: "主机房火灾 · RTO ≤ 1 小时检验", en: "HQ Fire · RTO ≤ 1 hr Check" }, blocked: false, detail: { zh: "接通电信线路 + 导入备份耗时 18 小时，超出支付 1 小时红线。", en: "Activating telecom + restoring backups takes 18 hours (>1 hr RTO)." } }]
              }
            },
            {
              id: "m8_hot", tag: "Full + Live Sync",
              label: { zh: "Hot Site (热站)", en: "Hot Site" },
              what: { zh: "硬件设备、活跃高速网络与实时同步数据全部就绪。", en: "Full hardware, active network links, and real-time synced data." },
              pros: { zh: ["几分钟接管全部流量，满足严苛 RTO/RPO"], en: ["Minutes to failover; meets strict RTO & RPO"] },
              cons: { zh: ["建设、带宽与日常维护费用最昂贵"], en: ["Most expensive tier"] },
              leaf: {
                score: 10, labId: "hot_site_lab", qas: ["ch10_post_qa"],
                waves: [{ name: { zh: "主机房火灾 · 8 分钟接管检验", en: "HQ Fire · 8-Min Failover" }, blocked: true, detail: { zh: "Hot Site 8 分钟无缝接管支付流量，结合集群与 NIC Teaming 零中断！", en: "Hot Site fails over in 8 minutes with clustering & NIC Teaming!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m8_s2",
        title: { zh: "第 2 步：事后应急与取证排序", en: "Step 2: IR & Forensics" },
        root: {
          prompt: { zh: "第 2 步：发现黑客潜入测试机！按法定顺序执行事件响应与数字取证：", en: "Step 2: Intruder found! Execute Incident Response & Legal Forensics in exact order:" },
          options: [
            {
              id: "m8_ir", tag: "RAM First · Chain of Custody",
              label: { zh: "进入数字取证法定 5 步排序实战", en: "Launch Legal 5-Step Forensics Lab" },
              what: { zh: "亲手排序拍照贴签、抓取易失性 RAM、全扇区镜像、监管链与 Slack 挖掘。", en: "Order photo/labels → RAM → disk image → Chain of Custody → Slack." },
              pros: { zh: ["确保法庭证据 100% 采信"], en: ["Guarantees court-admissible evidence"] },
              cons: { zh: ["先断电会永久丢失易失性内存证据"], en: ["Pulling power first destroys volatile RAM permanently"] },
              leaf: {
                score: 5, labId: "ir_forensics_lab", qas: ["ch10_post_qa"],
                waves: [{ name: { zh: "法庭证据链合规审查", en: "Court Admissibility Audit" }, blocked: true, detail: { zh: "拍照贴签 → 先抓 RAM → 锁原机查镜像(Memory/Drive Slack) → 监管链完整！", en: "Exact legal sequence preserves volatile RAM, Slack & Chain of Custody!" } }]
              }
            }
          ]
        }
      }
    ]
  },

  // M9: Ch 11 无线安全（2层代际→模式 + 企业四件套 + 短距离蓝牙/NFC）
  {
    id: "M9",
    short: { zh: "离职蹭网与流氓热点清剿", en: "Ex-Staff Wi-Fi & Rogue AP Hunt" },
    title: { zh: "挑战 9 · 离职员工蹭网、流氓热点清剿与蓝牙/NFC 防护", en: "M9 · Ex-Staff Wi-Fi Leak, Rogue AP Hunt & BT/NFC" },
    dept: { zh: "🏢 无线与移动安全组", en: "🏢 Wireless & Mobile" },
    props: ["C", "Au", "F"],
    maxScore: 15,
    req: {
      zh: "【下周一 08:30 · 500 人无线网翻新】离职前员工还能在楼下蹭公司 Wi-Fi！巡检还查出私接流氓 AP，高管蓝牙也收到骚扰弹窗！请按 3 步串联改造。",
      en: "[Mon 08:30 · 500-Staff Wi-Fi Overhaul] Ex-employee still connects from downstairs café, Rogue AP found, and executive hit by Bluetooth spam! Fix all 3 steps."
    },
    stages: [
      {
        id: "m9_s1",
        title: { zh: "第 1 步：选 Wi-Fi 协议与模式", en: "Step 1: Wi-Fi Protocol" },
        root: {
          prompt: { zh: "第 1 层决策：先选无线安全代际（选 WPA2 / WPA3 后进入下一层选 Personal / Enterprise / Open）：", en: "Layer 1: Select Wi-Fi security generation (WPA2/WPA3 drill down to mode):" },
          options: [
            {
              id: "m9_basic", tag: "No Encryption",
              label: { zh: "仅隐藏 SSID + MAC 地址过滤", en: "Hidden SSID + MAC Filtering" },
              what: { zh: "不启用加密，仅隐藏广播名称并登记网卡 MAC 白名单。", en: "No encryption; hides SSID and filters MAC addresses." },
              pros: { zh: ["零成本"], en: ["Zero cost"] },
              cons: { zh: ["管理帧照发 SSID，MAC 明文传输几秒伪造，且难管访客"], en: ["Management frames leak SSID; MAC trivially spoofed"] },
              leaf: {
                score: 1, labId: "wifi_basic_lab", qas: ["ch11_wifi_qa"],
                waves: [{ name: { zh: "抓取管理帧 + 克隆 MAC 接入", en: "Sniff Probe Frame + Spoof MAC" }, blocked: false, detail: { zh: "10 秒抓出隐藏 SSID 并伪造 MAC，畅通蹭网且看光所有明文！", en: "Hidden SSID & MAC captured in seconds; all traffic read in clear!" } }]
              }
            },
            {
              id: "m9_wep", tag: "RC4 + 24-bit IV",
              label: { zh: "WEP", en: "WEP" },
              what: { zh: "采用 RC4 流密码搭配 24-bit 初始向量 (IV) 加密无线帧。", en: "RC4 stream cipher with a 24-bit IV." },
              pros: { zh: ["兼容极老设备"], en: ["Legacy compatibility"] },
              cons: { zh: ["24-bit IV 过短很快碰撞复用，几分钟被抓包破译密钥"], en: ["Short 24-bit IV collides rapidly, exposing key"] },
              leaf: {
                score: 2, labId: "wep_lab", qas: ["ch11_wifi_qa"],
                waves: [{ name: { zh: "24-bit IV 碰撞抓包破译", en: "24-bit IV Reuse Crack" }, blocked: false, detail: { zh: "触发 IV 重用抵消密钥流，WEP 密钥几分钟沦陷！", en: "IV collisions cancel keystream; WEP key recovered in minutes!" } }]
              }
            },
            {
              id: "m9_wpa", tag: "TKIP + MIC",
              label: { zh: "WPA", en: "WPA" },
              what: { zh: "在旧硬件上引入 TKIP（每包动态混密）与 MIC 校验。", en: "Per-packet TKIP key mixing + MIC on legacy hardware." },
              pros: { zh: ["临时修补了 WEP 的静态 IV 漏洞"], en: ["Patched WEP static IV flaw"] },
              cons: { zh: ["底层仍是 RC4，已被 AES-CCMP 取代"], en: ["Still uses legacy RC4"] },
              leaf: {
                score: 3, labId: "wpa_lab", qas: ["ch11_wifi_qa"],
                waves: [
                  { name: { zh: "经典 WEP IV 碰撞", en: "Classic WEP IV Collision" }, blocked: true, detail: { zh: "TKIP 48-bit IV 挡住经典 WEP 攻击。", en: "TKIP per-packet mixing blocks classic WEP crack." } },
                  { name: { zh: "现代 AES 加密合规审计", en: "Modern AES Compliance Audit" }, blocked: false, detail: { zh: "底层 RC4 仍不符合现行 AES 安全标准。", en: "Legacy RC4 fails modern AES compliance." } }
                ]
              }
            },
            {
              id: "m9_wpa2", tag: "AES-CCMP",
              label: { zh: "WPA2 (AES-CCMP 加密)", en: "WPA2 (AES-CCMP)" },
              what: { zh: "采用 AES-CCMP 分组加密，进入下一层选择认证模式。", en: "Strong AES-CCMP encryption; pick auth mode next." },
              pros: { zh: ["当今最主流无线加密标准"], en: ["Most widely deployed modern Wi-Fi encryption"] },
              cons: { zh: ["家庭与企业必须选对认证模式 (PSK vs 802.1X)"], en: ["Must pick right auth mode for Home vs Enterprise"] },
              next: {
                prompt: { zh: "第 2 层决策（WPA2 认证模式）：500 人企业选 Personal (PSK) 还是 Enterprise (802.1X+RADIUS)？", en: "Layer 2 (WPA2 Auth Mode): Personal (PSK) or Enterprise (802.1X + RADIUS)?" },
                options: [
                  {
                    id: "m9_wpa2_psk", tag: "Shared PSK",
                    label: { zh: "WPA2-Personal (PSK 共享密码)", en: "WPA2-Personal (PSK)" },
                    what: { zh: "所有设备共享同一密码，通过 4-Way Handshake 派生临时密钥。", en: "Shared passphrase + 4-Way Handshake." },
                    pros: { zh: ["家庭首选：简单、省钱、无需专门服务器"], en: ["Best for Home: simple, cheap, no server"] },
                    cons: { zh: ["企业致命缺陷：1 人离职，500 台设备全要改密码！"], en: ["1 employee leaves → all 500 devices must rekey!"] },
                    leaf: {
                      score: 4, labId: "wpa2_psk_lab", qas: ["ch11_wifi_qa"],
                      waves: [
                        { name: { zh: "路人被动抓包嗅探", en: "Passive Sniffing" }, blocked: true, detail: { zh: "4-Way Handshake + AES-CCMP 保护传输内容。", en: "4-Way Handshake + AES-CCMP encrypts wireless frames." } },
                        { name: { zh: "员工 Alice 离职 · 500 台设备改密危机", en: "Alice Leaves · 500-Device Rekey Crisis" }, blocked: false, detail: { zh: "被迫修改全公司共享密码，500 台电脑停工重连！", en: "All 500 laptops must be manually rekeyed!" } }
                      ]
                    }
                  },
                  {
                    id: "m9_wpa2_ent", tag: "802.1X + EAP + RADIUS",
                    label: { zh: "WPA2-Enterprise (802.1X + EAP + RADIUS)", en: "WPA2-Enterprise (802.1X + RADIUS)" },
                    what: { zh: "每人独立账号经 AP 发往 RADIUS 服务器核验并动态下发专属密钥。", en: "Per-user credentials verified via RADIUS." },
                    pros: { zh: ["企业首选：独立凭证、集中管理、离职一键吊销"], en: ["Best for Enterprise: per-user creds & instant revocation"] },
                    cons: { zh: ["需要部署 RADIUS 认证服务器"], en: ["Requires RADIUS server"] },
                    leaf: {
                      score: 7, labId: "wpa2_ent_lab", qas: ["ch11_wifi_qa"],
                      waves: [{ name: { zh: "员工 Alice 离职 · RADIUS 精准吊销", en: "Alice Leaves · Instant RADIUS Revoke" }, blocked: true, detail: { zh: "一键禁用 Alice 账号，仅她断网，其余 499 台稳稳在线！", en: "Only Alice is revoked; 499 other laptops stay online!" } }]
                    }
                  }
                ]
              }
            },
            {
              id: "m9_wpa3", tag: "Next-Gen Wi-Fi",
              label: { zh: "WPA3 (新一代无线标准)", en: "WPA3 (Next-Gen)" },
              what: { zh: "提供 Personal (SAE) / Enterprise (192-bit) / Open (OWE) 三种细分模式。", en: "Offers Personal (SAE), Enterprise (192-bit) & Open (OWE)." },
              pros: { zh: ["解决离线字典破解并提供更强加密套件"], en: ["Stops offline dictionary attacks & strengthens encryption"] },
              cons: { zh: ["需终端与 AP 硬件支持 WPA3"], en: ["Requires WPA3-capable hardware"] },
              next: {
                prompt: { zh: "第 2 层决策（WPA3 三种模式细分）：500 人企业办公网选哪一种？", en: "Layer 2 (WPA3 Mode): Choose the specific WPA3 mode:" },
                options: [
                  {
                    id: "m9_w3_per", tag: "SAE / Dragonfly",
                    label: { zh: "WPA3-Personal (SAE + ECDH 前向保密)", en: "WPA3-Personal (SAE)" },
                    what: { zh: "用 SAE (Dragonfly) 握手取代传统 PSK，弱密码也能防离线破解。", en: "SAE/Dragonfly handshake with Forward Secrecy." },
                    pros: { zh: ["彻底杜绝离线字典破解，具备前向保密"], en: ["Defeats offline dictionary attacks; Forward Secrecy"] },
                    cons: { zh: ["仍属个人共享密码模式，不适合 500 人企业单人吊销"], en: ["Still shared passphrase; no per-user enterprise revocation"] },
                    leaf: {
                      score: 5, labId: "wpa3_per_lab", qas: ["ch11_wifi_qa"],
                      waves: [
                        { name: { zh: "抓取握手包离线字典破解", en: "Offline Dictionary Attack" }, blocked: true, detail: { zh: "SAE 前向保密令离线字典破解彻底失效！", en: "SAE Forward Secrecy defeats offline dictionary cracking!" } },
                        { name: { zh: "500 人企业员工离职单人吊销", en: "Single-Employee Revocation" }, blocked: false, detail: { zh: "共享密码模式无法单人吊销，企业必须用 Enterprise！", en: "Shared passphrase cannot revoke one user—Enterprise required!" } }
                      ]
                    }
                  },
                  {
                    id: "m9_w3_ent", tag: "192-bit + 802.1X",
                    label: { zh: "WPA3-Enterprise (192-bit 套件 + 802.1X/RADIUS)", en: "WPA3-Enterprise (192-bit)" },
                    what: { zh: "面向 500 人企业/金融级网络，独立凭证 + 192-bit 高强度加密。", en: "Enterprise 802.1X/RADIUS with 192-bit security suite." },
                    pros: { zh: ["500 人企业最高标准：独立凭证一键吊销 + 192-bit 强加密"], en: ["Top enterprise standard: instant revocation + 192-bit suite"] },
                    cons: { zh: ["需升级支持 WPA3 的企业 AP 与网卡"], en: ["Requires WPA3-capable APs & NICs"] },
                    leaf: {
                      score: 7, labId: "wpa3_ent_lab", qas: ["ch11_wifi_qa"],
                      waves: [{ name: { zh: "离职吊销 + 离线破解 + 金融级加密审计", en: "Revocation + Offline Crack + 192-bit Audit" }, blocked: true, detail: { zh: "192-bit 套件 + RADIUS 独立吊销，全部满分通过！", en: "192-bit suite + RADIUS revocation pass all enterprise checks!" } }]
                    }
                  },
                  {
                    id: "m9_w3_open", tag: "OWE · Public Wi-Fi",
                    label: { zh: "WPA3-Open (OWE 机会主义加密)", en: "WPA3-Open (OWE)" },
                    what: { zh: "无需密码的公共热点（如咖啡馆）自动加密空口流量。", en: "Opportunistic encryption for passwordless public hotspots." },
                    pros: { zh: ["免密码也能防止路人被动嗅探"], en: ["Stops passive sniffing on open public Wi-Fi"] },
                    cons: { zh: ["无身份认证，仍防不住假热点 MiTM，绝不能用于企业内网！"], en: ["No authentication—still vulnerable to Evil Twin MiTM!"] },
                    leaf: {
                      score: 3, labId: "wpa3_open_lab", qas: ["ch11_wifi_qa"],
                      waves: [
                        { name: { zh: "公共热点被动嗅探", en: "Public Hotspot Passive Sniffing" }, blocked: true, detail: { zh: "OWE 自动加密空口流量。", en: "OWE encrypts open wireless traffic automatically." } },
                        { name: { zh: "黑客架设同名假热点 (MiTM)", en: "Evil Twin Hotspot (MiTM)" }, blocked: false, detail: { zh: "OWE 不验证热点身份，无法防御主动 MiTM！", en: "OWE lacks AP authentication—vulnerable to Evil Twin MiTM!" } }
                      ]
                    }
                  }
                ]
              }
            }
          ]
        }
      },
      {
        id: "m9_s2",
        title: { zh: "第 2 步：企业无线硬件加固", en: "Step 2: Enterprise Wi-Fi HW" },
        root: {
          prompt: { zh: "第 2 步（叠加部署）：为企业无线网勾选配置四件核心基础设施：", en: "Step 2 (Overlay): Deploy the 4 enterprise wireless infrastructure controls:" },
          options: [
            {
              id: "m9_hw", tag: "Thin AP / VLAN / Probes / Portal",
              label: { zh: "进入企业无线四件套部署台", en: "Launch Enterprise Wi-Fi HW Config" },
              what: { zh: "亲手配置 Thin AP+无线交换机、Wireless VLANs、Wireless Probes 与 Captive Portal。", en: "Configure Thin AP+Switch, Wireless VLANs, Probes & Captive Portal." },
              pros: { zh: ["防流氓 AP、防访客横向渗透与防 AP 被盗泄密"], en: ["Stops Rogue APs, lateral movement & stolen-AP leaks"] },
              cons: { zh: ["需合理划分员工/访客/管理三个 VLAN"], en: ["Requires clean VLAN segmentation"] },
              leaf: {
                score: 4, labId: "wifi_ent_hw_lab", qas: ["ch11_wifi_qa"],
                waves: [{ name: { zh: "私接流氓 AP & 访客扫描财务内网", en: "Rogue AP & Guest Lateral Scan" }, blocked: true, detail: { zh: "Wireless Probes 秒级定位流氓 AP，VLAN + Captive Portal 严密隔离访客！", en: "Wireless Probes locate the Rogue AP; VLANs isolate guest traffic!" } }]
              }
            }
          ]
        }
      },
      {
        id: "m9_s3",
        title: { zh: "第 3 步：补蓝牙与 NFC 盲区", en: "Step 3: Bluetooth & NFC" },
        root: {
          prompt: { zh: "第 3 步：Wi-Fi 协议管不了蓝牙和 NFC/RFID！进入短距离无线攻防辨析：", en: "Step 3: Identify & defend against Bluetooth and NFC/RFID attacks:" },
          options: [
            {
              id: "m9_short", tag: "Bluetooth + NFC / RFID",
              label: { zh: "进入蓝牙与 NFC/RFID 攻防实战", en: "Launch Bluetooth & NFC/RFID Lab" },
              what: { zh: "识别 Bluejacking vs Bluesnarfing，防范 NFC/RFID 窃听、窃密、克隆与 MiTM。", en: "Distinguish Bluejacking vs Bluesnarfing & NFC/RFID threats." },
              pros: { zh: ["补齐移动办公与门禁卡最后一块盲区"], en: ["Closes short-range wireless blind spots"] },
              cons: { zh: ["需养成关闭非必要蓝牙可见性的习惯"], en: ["Disable unneeded Bluetooth discovery"] },
              leaf: {
                score: 4, labId: "short_wireless_lab", qas: ["ch11_wifi_qa"],
                waves: [{ name: { zh: "Bluesnarfing 蓝牙偷数 & NFC 隔空克隆", en: "Bluesnarfing & NFC Cloning" }, blocked: true, detail: { zh: "精准识别并阻断蓝牙未授权偷数与 NFC 克隆风险！", en: "Blocked unauthorized Bluetooth data theft & NFC cloning!" } }]
              }
            }
          ]
        }
      }
    ]
  }
];
