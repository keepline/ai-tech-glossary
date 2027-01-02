import type { Edge, Term } from '../types'

export const terms: Term[] = [
  // ── 模型架构 ──────────────────────────────────────────
  {
    id: 'transformer',
    en: 'Transformer',
    zh: 'Transformer 架构',
    category: '模型架构',
    explanation:
      '基于自注意力机制的序列建模架构，通过并行计算全局依赖关系取代了循环网络。几乎所有当代大语言模型都以 Transformer 解码器（或其变体）为核心骨架。',
    whyItMatters:
      '它是当前 AI 浪潮的底层范式；理解注意力、位置编码与规模定律，是读懂后续几乎所有术语的前提。',
    yearHint: '2017→至今',
  },
  {
    id: 'moe',
    en: 'MoE',
    zh: '混合专家模型',
    category: '模型架构',
    explanation:
      'Mixture of Experts：把前馈层拆成多个「专家」子网络，由门控网络按 token 路由，每次只激活少数专家。从而在总参数量很大时保持单次前向的计算量可控。',
    whyItMatters:
      '是 2024–2026 开源与闭源旗舰模型扩大规模的主流路线，直接影响训练吞吐与推理成本结构。',
    yearHint: '2024–2026 主流',
  },
  {
    id: 'mamba',
    en: 'Mamba / SSM',
    zh: '状态空间模型',
    category: '模型架构',
    explanation:
      '一类基于选择性状态空间（Selective SSM）的序列模型，以近线性复杂度处理超长上下文，并在部分任务上挑战 Transformer 的主导地位。常与注意力层混合组成混合架构。',
    whyItMatters:
      '为超长上下文与高效推理提供了注意力之外的可行路径，推动「混合骨干」成为新常态。',
    yearHint: '2024+',
  },
  {
    id: 'dit',
    en: 'DiT',
    zh: 'Diffusion Transformer',
    category: '模型架构',
    explanation:
      '用 Transformer 替换传统 U-Net 作为扩散模型去噪骨干的架构。缩放规律更清晰，已成为文生图 / 文生视频主流方案的基础。DyLoMo-DiT（2026-11）把权重共享循环与稀疏专家接到 DiT：中间层按噪声水平动态复用，在匹配的参数与算力预算下相对 DiT / DiT-MoE 降低 FID，并以约 1.05B 激活参数在 GenEval 上超过 12B 激活的 FLUX.1。',
    whyItMatters:
      '把语言模型的扩展经验迁移到生成式视觉，是 Sora 类视频模型与开源图像模型的共同底座。',
    yearHint: '2023–2026',
  },
  {
    id: 'gqa-mqa',
    en: 'GQA / MQA',
    zh: '分组/多查询注意力',
    category: '模型架构',
    explanation:
      'Grouped / Multi-Query Attention：让多个查询头共享同一组键值头，大幅压缩 KV Cache 体积，同时尽量保留多头注意力的表达力。',
    whyItMatters:
      '长上下文推理的「内存税」主要来自 KV Cache；GQA/MQA 是几乎所有量产 LLM 的默认配置。',
  },
  {
    id: 'rope',
    en: 'RoPE',
    zh: '旋转位置编码',
    category: '模型架构',
    explanation:
      'Rotary Position Embedding：通过旋转矩阵把相对位置信息注入注意力，便于外推到训练长度之外，并与多种长度扩展技巧兼容。',
    whyItMatters:
      '长上下文能力高度依赖位置编码策略；RoPE 及其变体是开源模型的事实标准。',
  },
  {
    id: 'mla',
    en: 'MLA',
    zh: '多头潜在注意力',
    category: '模型架构',
    explanation:
      'Multi-head Latent Attention：将键值压缩到低维潜在向量再参与注意力，在保持质量的同时显著降低推理时的 KV 缓存占用。',
    whyItMatters:
      '代表了「架构级压缩 KV」的方向，与量化、分页注意力互补，是高效长上下文的关键拼图。',
    yearHint: '2024+',
  },


  {
    id: 'latent-sparse-attention',
    en: 'Latent Sparse Attention',
    zh: '潜在稀疏注意力',
    category: '模型架构',
    explanation:
      'Latent Sparse Attention：在学习到的潜在空间对 key 做层次聚类，以亚二次复杂度支撑超长上下文（报道可达约 1000 万 token）。蒸馏变体在 Qwen/GLM 等上相对全注意力可带来大幅 prefill/decode 加速。有别于 MLA 的 KV 压缩与 GQA/MQA 的头共享，走的是潜在空间稀疏检索路径。MSA2 则组合 KV 共享 MQA、细粒度块稀疏与压缩多头索引，是同一年把稀疏注意力写进旗舰模型的另一条路径。',
    whyItMatters:
      '把「能塞进多长」与「算得起」拆开：在不退回稠密全注意力的前提下扩展上下文，是 2026 超长上下文架构的一条高信号路线，与 MLA、FlashAttention 以及 MSA2 的块稀疏索引路径互补而非简单替代。',
    yearHint: '2026',
  },

  {
    id: 'zha',
    en: 'ZHA (Zyphra Hierarchical Attention)',
    zh: 'Zyphra 层次注意力',
    category: '模型架构',
    explanation:
      'Zyphra Hierarchical Attention：用层次树索引稀疏检索 KV。底层保留原始 key，上层是学得的参考查询压缩摘要；查询自顶向下 top-p 路由，只展开相关分支后再做稠密注意力。索引本身可亚二次扩展，不同于仍要扫遍全上下文的扁平稀疏索引器。预训练 Transformer 可经短 KL 蒸馏接入（约数十亿 token、极少量新增参数），在长上下文推理、Agent 编程与检索基准上接近稠密注意力。',
    whyItMatters:
      '把「查询依赖检索」与「亚二次找 token」合在一条路上，是相对 MLA/潜在稀疏注意力另一条超长上下文架构；性能模型称千万级上下文相对稠密与 MSA 有数量级加速空间。',
    yearHint: '2026',
  },

  {
    id: 'depthgraft',
    en: 'DepthGraft',
    zh: '层次化跨层 KV 嫁接',
    category: '模型架构',
    explanation:
      'DepthGraft：把 Transformer 按浅/中/深三段划分，浅层与中层正常算并缓存 KV，深层则用可学习通道系数、从步幅对齐的浅–中源对重构 KV。既把 KV 缓存大约压掉约三分之一并保留 prefill 早完成，又把跨层梯度做成对 KV 几何的结构性正则（arXiv 2611.03142）。在 GQA 与 MLA 上均可叠加。',
    whyItMatters:
      '跨层 KV 共享不只是「省显存」：合适的拓扑能 sharpen 检索方向并丰富 value 子空间。DepthGraft 相对相邻共享或全局锚点设计，是 2026 深度缩放与长上下文效率的一条可预训练级路线。',
    yearHint: '2026',
  },


  {
    id: 'looped-transformer',
    en: 'Looped Transformer / ARLoop',
    zh: '循环深度 Transformer',
    category: '模型架构',
    explanation:
      'Looped Transformer（亦称 recurrent-depth / Universal Transformer）：用同一组共享层反复迭代，以「循环次数 R」换有效深度，参数量几乎不增。ARLoop（2026-11）把 Attention Residuals 接到循环深度上，用滑动窗口深度注意力选择复用哪些中间残差；1.2B、0.5T token、R=3 的开源检查点可在多项基准上超过 Huginn-3.5B，并与更大预算的非循环模型接近（arXiv 2611.05234）。Dory1.0-4B（arXiv 2611.03998）进一步把弹性深度写成单一检查点、可变循环块圈数，并在 RLVR 中用难度感知的 loop curriculum；解码侧 last-loop KV caching 使 KV 足迹约等于 1 圈。同期还有 Best-of-Depth、Ouro 等变体。Loopback Transformer（arXiv 2611.07226）则把残差改成分别存储各次块更新，用几何衰减与注意力独立控制输入强度和更新回读。Late Entry（arXiv 2611.24576）走与早退相反的解码策略：新 token 跳过前若干圈，直接进入最后 K 圈、对着已完成的深层上下文 KV 缓存计算；轻量微调对齐入口隐状态后，再以 Wake verification 让已提交 token 在关键路径外补完 1→T 圈。Ouro-2.6B（T=4）上 K=2 的贪心精确加速约 5.2×，Huginn-3.5B 在 T=64 时可达约 8.4×。Thinking Machines 于 2026-11-20 开源的 Inkling 2 Mini（Apache 2.0）把循环深度落到可本地部署的量产 MoE：24 层、26.4B 总参 / 3.4B 激活，中间 12 层共享权重循环 3 次（等效约 48 层应用、约 5.4B 有效激活），约 20GB NVFP4 足迹、上下文至 1M；循环中层带来约 1.51–1.91× 计算等价增益，并在 DeepSWE v1.1（48.2%）等开源 100B 以下模型中领先。Z.ai 于 2026-11-23 发布的 GLM-5.4 是首个旗舰级 Loop Transformer：在已预训练的 750B GLM-5 基座上续训（而非从零训练循环模型），78 层中的中间 28 层共享权重循环 2 次（约 106 次层应用）。为在该尺度稳住激活并控制部署成本，它引入按 token 的门控渐进更新（第一圈保守写残差、第二圈再放开）、跨圈稀疏 KV 共享叠加第二圈独立滑动窗口，以及复用第一圈稀疏注意力索引。30B 等参对照中，约多 10% 训练算力即可在数学、科学与长上下文上取得明显增益（如 AIME25 19.17→30.42、GPQA-Diamond 47.58→56.26），且输出常缩短约 10–14%。官方称其智力水平可对标 2T–3T 参数量模型，但尚未公布完整同尺度对照；已知限制是模型易陷入过长的「马拉松式思考」循环。LoopRes（NUS 等，arXiv 2611.31094，2026-11）则专门增强这条更便宜的「把已预训练模型改造成循环」路径：在 Attention Residuals 上加入可训练的 loop-aware key，并把残差窗口限制在最近 W 圈，使循环微调的收益显著超过普通 SFT。清华 Loop-Behind Decoding（2026-11）进一步拆开多圈收益：在 Dory-4B 上，额外循环的主要价值是给后续 token 留下更深的 Loop KV，而不是先把当前 token 再精炼一遍再读出；因此可在第一圈后读出，并将剩余圈与后续 token 流水并行，以接近一圈的 KV 与延迟保住多圈精度。ByteDance Seed 与华中科技大学等提出的 Mixture-of-Loops Transformer（MoLT，arXiv 2611.34923）则把跨圈连接从整条残差流改成以 KV 为记忆的 MoLA，并用 U 形编解码在 400B token 预训练上相对 OLMo3 取得约 1.7× 的验证 CE token 效率。Floodgates（EPFL 等，arXiv 2611.33896）则进一步表明浅圈不只预测当前词，还能对后续多个 mask token 做并行草稿，再以深圈做无损验证，在多种循环模型上最高约 7.5× 加速。上海 AI Lab 等提出的 TALA（Token-Anchored Latent Attention，arXiv 2611.39694）则针对 KV 随循环深度线性膨胀：从每个 token 的初始表示导出跨层、跨圈共享的基潜变量，再配上紧凑的阶段潜变量，等 token 预训练下 KV 缓存约压缩 12×，训练 FLOPs 约减 28.4%。Recurloop Transformer（中关村学院等，arXiv 2612.03907，2026-12）则把纵向深度循环与横向跨词状态传递叠在同一共享骨干上，并用非对称双流避免 token 身份与携带历史互相干扰。',
    whyItMatters:
      '把「加深」从堆参数改成可调的测试时算力轴；与 MoE 的专家扩容互补。ARLoop 的残差复用、Dory 的弹性深度与 last-loop KV 缓存，加上 Late Entry 用深层上下文缓存替代被跳过的前几圈，共同把循环 LLM 推到可训、可服务的 2026 主线。Inkling 2 Mini 给出可本地部署的开源循环 MoE 检查点；GLM-5.4 把「先训标准基座再改造成 Loop」推到 750B 旗舰；LoopRes 则让开源基座的循环微调真正拉开与普通 SFT 的差距。Loop-Behind 则表明，多圈服务不必把剩余循环留在当前 token 的关键路径上。MoLT 则表明，循环层之间该传递的也许不是整条残差流，而是可选择复用的 KV 记忆。Floodgates 则把浅圈做成多词元并行草稿，让循环模型的自投机解码不再只是「少圈写一个、多圈验一个」。TALA 则表明，循环模型要可服务，还需要把可复用的词元表示从逐圈 KV 里抽出来共享。Recurloop 则把「同一 token 想得更深」与「把想清楚的状态传给下一个词」叠到同一组共享权重上。',
    yearHint: '2025–2026',
  },

  {
    id: 'loopback-transformer',
    en: 'Loopback Transformer',
    zh: '回环残差循环 Transformer',
    category: '模型架构',
    explanation:
      'Loopback Transformer（威斯康星大学麦迪逊分校等）：针对循环 Transformer 的残差聚合设计。参数共享并不决定「反复计算的结果如何被回读」：若存储并加权完整块输出，会把输入里已携带的历史一并重加权。Loopback 改为分别存储每次共享块写出的更新，并把循环栈的输入单独保留在系数为 1 的路径上，从而独立控制输入强度、更新总权重与各次更新之间的分配；几何衰减给出总权重与近因先验，注意力再按内容分配。在 ClimbMix 上，以匹配的训练 token 与执行深度、仅用标准 Transformer 40%–75% 的 Transformer 参数（不含词嵌入与输出头），在 191M–3B 参考尺度上获得更低验证损失，1.4B 与 3B 上十三项下游任务均值更高；191M、374M、778M 上在标准 Transformer 与七种循环残差设计中验证损失最低、十三项均值最高（arXiv 2611.07226）。',
    whyItMatters:
      '循环架构省参数之后，真正拉开差距的往往是残差里「存什么、怎么读」。把输入与逐次更新拆开控制，是 2026 把循环 Transformer 从「共享层反复跑」推进到可比较、可缩放残差设计的一条清晰路线。',
    yearHint: '2026',
  },

  {
    id: 'muir',
    en: 'Muir',
    zh: '敏感度分配门控线性注意力',
    category: '模型架构',
    explanation:
      'Muir：面向门控 delta-rule 线性注意力的架构。分析表明状态更新对写入远比对擦除敏感，因而把衰减/擦除/写入/输出门融合成按敏感度分配秩的低秩投影，并用匹配滤波读出门（静态通道轮廓 + 动态每 token 调制）重权状态行，再把省下的参数加宽 FFN。另设计边界枢轴分块并行更新，以在大 chunk 下稳定训练。166M–1.34B 相对 GDN-2 困惑度约降 1.8%–2.0%、相对 Transformer 约 2.5%–3.6%；1.34B 可从 4K 训练长度外推到约 1000 万 token 流且无困惑度漂移，静态读出下 passkey 检索至 1M token 接近满分（arXiv 2611.08376）。',
    whyItMatters:
      '把「擦除门不该与写入门同秩」和「慢衰减行会主导无权重读出」写成可落地的门控与读出设计；相对 Mamba / GDN-2，是 2026 线性注意力在超长上下文召回与宽矩阵单元训练上的一条高信号演进。',
    yearHint: '2026',
  },

  {
    id: 'recsa',
    en: 'RecSA (Recursive Sparse Attention)',
    zh: '递归稀疏注意力',
    category: '模型架构',
    explanation:
      'RecSA：在每层每 KV 头上对 KV Cache 建树——每 16 个连续条目汇总为父节点（共享层内池化器生成 key，value 取均值），自顶向下每层最多选 k 个候选，选择与读取均为 O(log L)；未选中候选的摘要与最终精确 token 共享一次 softmax。RoPE 位置取该层候选列表内的索引，使任意长度下相对距离都不超出训练所见范围。以 Qwen3-4B 初始化、仅在原 32K 长度上训 0.62B token，RULER 从 131K 到 2M 全面领先，1M 上 60.5 vs 最佳基线 Dense+DCA 的 40.0；524K 单卡 H200 上 prefill/decode 约 3.2×/3.8×（arXiv 2611.07232）。',
    whyItMatters:
      '相对仍要扫遍全上下文的扁平稀疏索引，以及 ZHA 的学得层次路由，RecSA 把「层次选择 + 候选内相对 RoPE」写成可从短训长推的配方；是 2026 百万 token 上下文在小模型与对数代价上的高信号路线。',
    yearHint: '2026',
  },


  {
    id: 'mova',
    en: 'MoVA (Mixture-of-Value Attention)',
    zh: '混合价值注意力',
    category: '模型架构',
    explanation:
      'Mixture-of-Value Attention（IFM / K2-Horizon，2026-11）：把 MoE 式稀疏路由从 FFN 扩展到注意力的 value 计算。标准注意力里每个 token 只做一次线性价值投影；MoVA 准备多组价值专家，由路由器按 token 选出少数专家，对各专家输出施加 SiLU 后再加权混合得到该 token 的 value。因为混合在写入 KV Cache 之前完成，缓存体积与普通 GQA 相同，注意力计算本身不变，因而可直接兼容 FlashAttention、GQA 与稀疏注意力。K2-Horizon-MoVA-36B-A4B 约 36B 总参数、每 token 激活约 4–4.6B，同等数据与设定下预训练损失贴近 32B 稠密对照，下游差距约 1.2–3.7 分（arXiv 2611.21003）。',
    whyItMatters:
      '此前稀疏扩容几乎都压在前馈层。MoVA 证明注意力的 value 路径也可以成为第二条稀疏扩展轴，且不必付出额外 KV 缓存或更换注意力核，是 2026 把「专家混合」写进注意力本身的一条清晰架构。',
    yearHint: '2026',
  },

  {
    id: 'multi-branch-transformer',
    en: 'Multi-Branch Transformer / MBT',
    zh: '多分支 Transformer',
    category: '模型架构',
    explanation:
      'Multi-Branch Transformer（MBT，伊利诺伊大学厄巴纳-香槟分校 / 康奈尔等，2026-11）：在加宽或堆深之外，把完整 Transformer 块做并行分支组合。输入先经共享浅层，再进入独立参数化的若干顺序块分支并行计算，融合后进入共享深层。在匹配参数与训练算力、0.8B–2.1B 总参数的四档 MoE 预训练中，2 分支 Wide-Shallow 持续优于顺序 Transformer；Balanced 变体进一步提升，且分支数从 2 增至 3 或 4 时质量仍可保持。为长上下文推理引入 Joint-KV：在每一深度用各分支表示构造共享 KV 缓存。最终配方为 Balanced MBT + Joint-KV，并配合分支分组与共享缓存复用的推理引擎。拟合缩放曲线显示，标准 Transformer 需多用最多约 1.26× 的训练主体算力才能追上验证损失；全模型 KV 缓存最多约降 34%，单卡 H200 解码吞吐最多约提升 51.4%（arXiv 2611.19800）。',
    whyItMatters:
      '把「分支」写成与宽度、深度并列的第三条缩放轴，而不是再堆一层或再加专家。Joint-KV 把分支表示变成可共享的缓存，是 2026 在不牺牲质量的前提下同时加快长上下文解码的一条可预训练级路线。',
    yearHint: '2026',
  },

  {
    id: 'chorus',
    en: 'Chorus',
    zh: '共享 n-gram 层适应嵌入',
    category: '模型架构',
    explanation:
      'Chorus（DualverseAI，2026-11）：用 n-gram 嵌入表给语言模型低成本扩容，但不再为每一层各备一张表。全网共享一套 n-gram 表，每层先按当前隐状态对分量重新缩放，再经本层独立投影读取。这样既避免「一张共享表让每层拿到同一向量」的表达不足，也去掉按层复制表的内存开销。在 20M 到 9.6B 表参数的对照中均优于 Engram、TN-gram 与 FactorEngram；1.2B 表参数时的文本预测好于 9.6B 的 FactorEngram 与 DeepSeek Engram，表体积约降 87%。配合 Ember 优化器，表优化器显存相对 AdamW 约降 99.2%（arXiv 2611.23386）。与之对照，Qwen4-35B-A3B（2026-12）把约 20.5B 参数的按层 n-gram 嵌入（PLE）放进指定解码层，是同一设计轴上「少数层各备一张大表」的量产路线。',
    whyItMatters:
      '查找表正在成为与 MoE 并列的「廉价容量」设计轴。把跨层共享和层内适应写在一起，是 2026 把 n-gram 表做到可大规模采用的一条关键减内存路径；与 PLE 的按层大表形成对照。',
    yearHint: '2026',
  },

  {
    id: 'flashmorph2',
    en: 'FlashMorph2',
    zh: '在策略混合注意力形变',
    category: '模型架构',
    explanation:
      'FlashMorph2（字节跳动 Seed，2026-11）：把已预训练的 Transformer「形变」成全注意力与线性注意力混合的架构时，需要决定哪些层保留全注意力。先前 FlashMorph 的层选择存在两处离策略错配：连续分支插值与教师强制隐状态不同于离散混合前向，且冻结权重无法反映后续恢复训练后的表现。FlashMorph2 改为在策略评估：用候选离散混合架构自己的隐状态做端到端评估，并在恢复目标下联合优化层选择分数与模型权重。在 Qwen3 多尺度与多种线性注意力变体上，相对 FlashMorph，RULER 平均约 +2.42、LongBench 约 +1.08、回忆密集型任务约 +0.76；0.6B–8B 模型的层选择只需约 0.72–3.57 GPU 小时（arXiv 2611.24809）。',
    whyItMatters:
      '从零预训练混合注意力成本高，把现成开源权重转成混合骨干才是更便宜的长上下文路径。在策略选择层并与权重一起适应，是 2026 把「形变」从启发式推进到可复现、可低成本执行的一步。',
    yearHint: '2026',
  },

  {
    id: 'diffusion-lm',
    en: 'Diffusion LM / DLM',
    zh: '扩散语言模型',
    category: '模型架构',
    explanation:
      '用迭代去噪/解掩码并行生成多 token 的语言模型范式，与从左到右自回归解码相对。近年在吞吐与可控生成上受关注，但仍需缩小与同规模自回归模型的质量差距并补齐推理栈。另一条并行路线是语言流模型：FLUNG（Black Forest Labs，2026-12）用变分流匹配从头训到 8B，在受控对照中比离散扩散更能在并行解码下保住质量。',
    whyItMatters:
      '挑战「语言必须自回归」的默认假设；与图像扩散同源思想，是并行生成与统一多模态生成的重要交叉点。既有 AR→扩散改造多针对全注意力模型；DiCALM（2026-11）给出把 LFM2 类卷积–注意力混合骨干转为掩码扩散生成的配方。',
    yearHint: '2024–2026',
  },

  {
    id: 'canon-layers',
    en: 'Canon Layers',
    zh: 'Canon 层（局部 token 混合）',
    category: '模型架构',
    explanation:
      'Canon Layers（Physics of Language Models 4.2，2026-11）：在注意力或线性模块之外，用残差短因果卷积做局部 token 混合——每个通道对当前及前 3 个 token 做可学习加权，并可插在层内最多四个位置（A：注意力/循环模块前；B：其输入投影后；C：MLP 前；D：MLP 两路投影后、门控相乘前）。先前短卷积多见于 Mamba/GLA 的 B 位，Canon-ABCD 只增加约 0.07–0.15% 参数。作者在 1.3B–8B、1–2T Nemotron-CC token 上做 64 次从头预训练：学术尺度（1.3B/100B token）上架构差异几乎被调参抹平，到 1–2T token 才可测；LlamaCanon 在 8B 上以约少 30% 的预训练 token 达到相同 MMLU。加上 Canon 后，最简的 gated linear attention 可对齐 Gated DeltaNet、并在 8B/1T 上超过 Mamba2。与此同时，标准基准打平并不能保证 500 token 上下文检索，简单两跳问题仍接近随机（arXiv 2611.24963）。',
    whyItMatters:
      '线性注意力与 Transformer 的争论缺的是可复现的大规模对照，而不是更多排行榜分数。Canon 把「近邻混合」写成几乎零成本的插件，并提醒：基准持平可能掩盖基本的上下文检索失败。',
    yearHint: '2025–2026',
  },

  {
    id: 'dloop',
    en: 'dLoop',
    zh: '循环扩散语言模型（dLoop）',
    category: '模型架构',
    explanation:
      'dLoop（2026-11）：把循环深度引入扩散语言模型（DLM）的方法。并行去噪里每次只敢提交一部分 token，既有加速工作多半只改提交规则或置信度学习，但单次去噪前向里，提示、已提交 token 与仍被掩码位置的信息往往还没充分融合。dLoop 把预训练 DLM 拆成 Prelude–Loop–Coda 三段，在同一部分掩码状态上反复套用参数共享的中间块，增加潜在计算而不推进去噪时间表，让未提交位置继续交互后再决定提交。在 GSM8K、MATH、MBPP 与 HumanEval 上取得最高或并列最高准确率；按循环成本折算 tokens per forward pass 后，四项上都同时优于 Fast-dLLM 的准确率与吞吐，并在多数对比中优于 dParallel，准确率全面高于 d3LLM（arXiv 2611.26275）。',
    whyItMatters:
      '扩散语言模型的速度–质量杠杆不一定要更复杂的提交启发式。把循环 Transformer 的「多花潜在算力再做决定」搬到 DLM，是 2026 把 recurrent-depth 从自回归扩展到并行生成的一条清晰路线。',
    yearHint: '2026',
  },


  {
    id: 'mhc',
    en: 'mHC / cmHC',
    zh: '流形约束超连接（mHC / cmHC）',
    category: '模型架构',
    explanation:
      'Hyper-Connections（HC，Zhu et al., 2025）把残差从单流扩成 n 条流，并用可学习矩阵做流间混合，但无约束混合会破坏恒等映射，在深层放大或衰减信号。DeepSeek 的 mHC（Manifold-Constrained Hyper-Connections，arXiv 2512.24880，2025-12）把混合矩阵投影到 Birkhoff 多面体（双随机矩阵，行与列和均为 1），常用 Sinkhorn-Knopp，以恢复有界的恒等映射性质；在 DeepSeek-V3 风格 MoE 的 3B/9B/27B 预训练中显示可扩展，n=4 时额外训练时间约 6.7%。cmHC（Contraction for mHC，中国电信星辰实验室等，arXiv 2611.27193，2026-11）指出双随机约束下的混合权衡：矩阵靠近多面体顶点时各流近乎独立（欠混合），靠近均匀重心时各流难以区分（过混合）。它用几何收缩把多面体向内部收缩、不增加参数，并只在浅层做较温和的收缩（如 λ=0.97、前 K=2 层），以抑制欠混合又避免浅层过混合；在稠密与 MoE 多尺度实验中优于 mHC / mHC-lite，昇腾 NPU 融合算子可将超连接时延最多降低约 44.8%。Reflection 的 Beam 2（2026-12-08 发布预训练报告，839B 总参 / 39B 激活 MoE、30.7T token）则采用受 nGPT 启发的 mHC 的 L2 适配：每个 token 维护四条被钉在单位 L2 范数上的残差流，注意力与 MoE 层读取四条流的可学习组合，并以 FP32 旋转方式写回；其单流前代的残差 L2 范数随层数从约 2 涨到约 200，四条钉范数流在全部 60 层、整个训练中保持单位范数，缩放阶梯上带来约 20–25% 计算效率、额外参数不到 0.1%。',
    whyItMatters:
      '残差怎么「加」正在重新成为架构主轴：先把多流混合约束回可训练的流形，再用几何收缩调节混合强度，是 2026 从 HC 走到可规模预训练的一条清晰演进；Beam 2 把多流残差与钉范数合在一起，说明这条路已用到近万亿参数级预训练。',
    yearHint: '2025–2026',
  },

  {
    id: 'memonce',
    en: 'MemOnce',
    zh: '一次缓存记忆架构（MemOnce）',
    category: '模型架构',
    explanation:
      'MemOnce（南京大学等，arXiv 2611.27973，2026-11）：面向长程持续交互的原生记忆架构。标准 Transformer 按层按 token 堆积 KV，显存随上下文线性增长、计算二次增长；纯线性状态又容易丢掉细粒度细节。MemOnce 做两件事：记忆编解码只缓存最终层隐状态的一小段（每段末尾 1/r，如 r=8）作为紧凑记忆，需要时再解码回各层 KV；记忆稀疏注意力对每次持续输入只计算一次、并跨层复用检索下标，再只对解码出的 KV 做注意力。默认骨架按阶段穿插线性块（如 Gated DeltaNet）与记忆稀疏注意力。在预训练与对已有模型的后训练改造上均优于对照；把 Qwen3.5-4B 改造成 MemOnce 后，1M 上下文上记忆状态缓存约降 1313×、prefill 延迟约降 6.9×，吞吐提升约 3.5×，综合记忆基准约 +5.77%，并称是首个在总体上超过全上下文基线的原生记忆方法。',
    whyItMatters:
      '长上下文不必把整条多层 KV 常驻 GPU。把记忆「只写一次、只检索一次、按需解码成 KV」，把持久记忆与激活显存拆开，是 2026 把记忆从外挂检索推进到模型内状态的一条工程化路线。',
    yearHint: '2026',
  },


  {
    id: 'loopres',
    en: 'LoopRes / Loop Residuals',
    zh: '循环残差（LoopRes）',
    category: '模型架构',
    explanation:
      'LoopRes（新加坡国立大学等，arXiv 2611.31094，2026-11）：把已预训练 LLM 改造成循环深度模型的残差设计。循环 Transformer 的收益过去多半要靠从头训练，把现成模型微调成循环通常只比普通 SFT 略好。LoopRes 建立在 Attention Residuals 上，让每一层直接关注更早各圈的输出；由于这些输出是同一组层的迭代、彼此越来越难区分，它为每个来源配备可训练的 loop-aware key 来编码圈次结构身份，并把残差窗口限制在最近 W 圈，迫使每圈在最近迭代上增量构建，同时限制计算与通信开销。在 3 个模型家族的 6 个已预训练 LLM、9 项基准上取得稳定收益：2× 计算下，Qwen3-1.7B-Base 相对 SFT 提升 29.1%，超过当时最强基线增益的两倍；收益可延伸到约 30B，且 1.7B 到 8B 上随计算增加的斜率高于 SFT，长输出所需计算更少。',
    whyItMatters:
      '循环深度若只能从零训练，就很难接到已有基座上。LoopRes 把「先训标准模型再改造成循环」从边际增益变成可扩展的微调路径，与 GLM-5.4 等旗舰改造路线互补。',
    yearHint: '2026',
  },


  {
    id: 'loom-attention',
    en: 'Loom Attention / LoomFormer',
    zh: '织机注意力（LoomFormer）',
    category: '模型架构',
    explanation:
      'Loom Attention（彩云等，arXiv 2611.30634，2026-11）：让 Transformer 在每个 token 上动态重连内部回路。每个头在水平方向对 token 做注意力的同时，还对更早各头的输出做垂直注意力，以构造自己的 query、key 与 value。垂直注意力用归一化、门控的线性注意力，读写一个形状为 [d_k, d] 的逐 token 矩阵记忆，作为第二条残差流。由此得到 LoomFormer：向量流与矩阵流分工承担内容与控制。相对 HC/mHC、MUDDFormer、AttnRes 等按层共享路由端口、头间连线秩被限制在 1（或 3）的做法，它为每个头、每个 token 生成端口，连线秩可达 2n，而每 token 状态（3D）比四流 mHC（4D）更小。在多种规模与训练预算下，LoomFormer 可对齐超过 3× 训练算力的标准 Transformer，以及约 1.7–2.8× 算力的上述残差流基线。同样在 300B token、仅多约 2% FLOPs 时，LoomPythia-2.8B 的下游平均增益约为 mHC-Pythia-2.8B 相对 Pythia-2.8B 增益的 1.6 倍，0-shot 对齐 Pythia-12B（59.9），5-shot（61.6 对 60.8）与 FLAN 困惑度（6.94 对 7.26）还更好，深层非汇点活跃头从约 20% 升至 74.4%。',
    whyItMatters:
      '残差流混合若按层共享端口，头与头之间能学到的线路会很快触顶。把「重连」下沉到每个 token、每个头，并用矩阵记忆做第二条残差流，是 2026 在 mHC 之后继续挖残差与回路重连的一条高信号架构路线。',
    yearHint: '2026',
  },


  {
    id: 'molt',
    en: 'MoLT / Mixture-of-Loops Transformer',
    zh: '混合循环 Transformer（MoLT）',
    category: '模型架构',
    explanation:
      'Mixture-of-Loops Transformer（MoLT，华中科技大学 / ByteDance Seed / 多伦多大学，arXiv 2611.34923，2026-11）：针对循环 Transformer「跨圈该传递什么」的架构。其 Mixture-of-Loops Attention（MoLA）把 KV 当作可选择复用的记忆，在深度与循环之间共享。MoLT-R 保留残差流并跨圈读取局部 KV，偏表达力；MoLT-KV 每圈从嵌入重新起步，用当前圈局部 KV 加上前圈更早位置的记忆 KV，去掉同位置跨圈依赖，再配合 loop forcing 实现可并行训练，并解锁单次遍历、可超出训练圈数的 Mixture-of-Loops（MoL）解码。U 形的 U-MoLT 把记忆构建与预测读出分开，可跳过未使用的解码遍历且不改预测。400B token 预训练中，U-MoLT 在 700M / 1.5B 稠密与 3B MoE 上均超过 OLMo3，700M 上验证交叉熵 token 效率约 1.7×，3B MoE 的 10 域困惑度改善 0.75、10 项任务准确率提升 2.1 个百分点；对 Qwen3.5-0.8B-Base 续训 100B token 后，11 个域 CE 全部下降，平均 token 效率约 1.4×。推理时 U-MoLT 配 MoL-Hybrid-2，在约 113M 的 S 规模上延迟与非循环 OLMo3 基本持平（996.6 vs 1,000.6 ms）。已公开代码。',
    whyItMatters:
      '循环架构的瓶颈往往不在「再跑一圈」，而在圈与圈之间传递的是残差还是可选择复用的 KV。把跨圈记忆写成 MoLA，并让解码不必与训练圈数绑死，是 2026 把循环 Transformer 推向可预训练、可服务效率的一条清晰路线。',
    yearHint: '2026',
  },

  {
    id: 'dylomo-dit',
    en: 'DyLoMo-DiT',
    zh: '动态循环混合专家扩散 Transformer',
    category: '模型架构',
    explanation:
      'DyLoMo-DiT（Dynamic Looped MoE DiT，arXiv 2611.30844，2026-11）：把循环共享层与稀疏专家接到 Diffusion Transformer。网络分成前、中、后三段，中间一段权重共享并按噪声水平重复 r 次：推荐日程在低噪声（t<500）跑 3 圈、高噪声只跑 1 圈，均匀采样步上平均两圈；每圈残差写入乘 1/r，避免共享权重在多次访问中累加，且每圈重新路由，同一 token 可在不同圈选不同专家。由此把「加深」从堆参数改成可调度的有效深度，把省下的参数预算留给更多专家或更多不共享层。ImageNet 256×256 上，在匹配的参数与前向算力预算下，相对 DiT 的 FID 约降 11%–24%，相对 DiT-MoE 约降 36%–56%；缩放后的文生图模型以 1.05B 激活参数取得 0.714 GenEval，高于 12B 激活的 FLUX.1（0.673）。已公开代码与权重。',
    whyItMatters:
      'DiT 把宽度、深度和每步算力绑在一起，MoE-DiT 扩参却仍对每个噪声水平使用同样深度。按噪声分配循环圈数，是 2026 把循环 Transformer 的「测试时加深」搬到扩散去噪轨迹上、用更少激活参数追平更大文生图模型的一条清晰路线。',
    yearHint: '2026',
  },

  {
    id: 'stable-gdn-2',
    en: 'Stable GDN-2',
    zh: '稳态门控 DeltaNet-2',
    category: '模型架构',
    explanation:
      'Stable GDN-2（MemTensor 等，arXiv 2611.34051，2026-11）：针对 Gated DeltaNet-2 长上下文训练失败的稳定化改法。GDN-2 把共享标量更新门拆成按通道独立的擦除门与写入门，提升状态更新表达力与上下文检索，但擦除时读出方向与修改方向不对称，会产生非正规擦除算子，方向增益随 token 累积，即使没有新写入也可能指数膨胀。Stable GDN-2 用对称擦除保证状态传播非扩张，并用衰减约束的残差写入保留写入灵活性；理论给出循环状态增长的 O(√T) 上界，并保持分块并行计算。1.6B 实验中可稳定训练且改善长上下文检索：循环设定下 128K 平均 RULER 相对 GDN-2 提升 6.80 分，混合设定下九项下游任务平均准确率提升 0.62 分。',
    whyItMatters:
      '线性注意力的长上下文训练，瓶颈常常不是「门够不够细」，而是擦除算子会不会把状态放大。把非扩张的对称擦除写进 GDN-2，是 2026 让通道级擦写门控在长序列上可稳定预训练的一条高信号修补。',
    yearHint: '2026',
  },

  {
    id: 'dicalm',
    en: 'DiCALM',
    zh: '卷积注意力扩散语言模型转换（DiCALM）',
    category: '模型架构',
    explanation:
      'DiCALM（Le / Pham / Nguyen，arXiv 2611.33919，将发表于 EACL 2027）：把 LFM2 / LFM2.5 这类卷积–注意力混合模型，从自回归转换为掩码扩散生成的配方。既有 AR→扩散改造多半针对全注意力架构；DiCALM 逐步把 LFM2 的因果门控卷积扩展为可同时看局部双向上下文，再配合掩码预热与 AR–扩散联合训练，并把卷积与 GQA 接到块内双向去噪，同时保留提示预填充与 KV 缓存的因果更新。在 350M 与 1.2B 上，转换后的模型与同数据微调的 LFM2.5 自回归对照质量相当，平均吞吐约 1.4×（分别约 1.42× 与 1.43×），最高约 1.79×（解码用块大小 32 与基于置信度阈值的 PARD 策略）。',
    whyItMatters:
      '扩散语言模型要走进端侧与混合骨干，不能只会改满注意力 Transformer。把高效卷积–注意力模型转成可并行解掩码生成，是 2026 把 DLM 从「全注意力实验室架构」推到小模型与设备端的一条转换路径。',
    yearHint: '2026',
  },


  {
    id: 'msa2',
    en: 'MSA2 / MiniMax Sparse Attention 2',
    zh: 'MiniMax 稀疏注意力 2（MSA2）',
    category: '模型架构',
    explanation:
      'MSA2（MiniMax Sparse Attention 2，MiniMax，2026-12，随 M4 发布）：面向超长上下文与有限 HBM 的稀疏注意力，被用在 MiniMax M4 全部 68 个注意力层。它把 KV 共享的 Multi-Query Attention、细粒度块稀疏注意力、压缩多头索引与两层前瞻索引预测组合在一起，使每 token 的 KV 缓存需求相对前代降低约 4×，prefilling 与 decoding 吞吐分别提升约 4.48× 与 8×。M4 本身是原生多模态 MoE（总参约 2.74T、每 token 激活约 66B、上下文 100 万 token）。',
    whyItMatters:
      '在国产芯片 HBM 更紧的约束下，把稀疏检索写成旗舰模型的默认注意力，是 2026 用架构换显存、让超长上下文强化学习跑得起的一条高信号路线。与潜在稀疏注意力走不同的分块/索引路径，并与 MFlashKV 的 SSD 卸载互补。',
    yearHint: '2026',
  },
  {
    id: 'recurloop',
    en: 'Recurloop Transformer',
    zh: '递归循环 Transformer（Recurloop）',
    category: '模型架构',
    explanation:
      'Recurloop Transformer（中关村学院 / 中关村国际 / 中国科学技术大学 / 北京大学等，arXiv 2612.03907，2026-12）：在同一组共享权重上同时做两轴叠加——纵向在每个 token 内循环加深（Looped Transformer），横向再把该位置最终状态传给下一个 token。朴素单流把当前 token 身份与跨词历史写在一起，会在匹配算力下落后于纯循环基线；Recurloop 用非对称双流：一条不受扰动的 token 通路，加上门控、RMS 重标定的反馈流携带历史，并配周期多轮日程。在 113M–1.3B、匹配 token 与 FLOPs 时全面超过标准与循环基线，最高约 2.39× FLOP 效率（无数据重复时约 2.0×），H100 上训练到同等损失约快 1.64×–1.85×。1.3B、130B token 的十项任务均值 55.65%，超过 Qwen3.5-2B-Base（53.60%）；实体追踪（Boxes）24.1% 对标准/循环基线的 4.9%。全前缀并行 KV 解码与训练对齐，1.3B 上再加 7.6 分，并保留单次缓存解码速度的约 87%–93%。模型、数据与代码已开源。',
    whyItMatters:
      '循环深度解决的是「同一 token 想得更深」，跨词递归解决的是「把想清楚的状态交给下一个词」。把两轴叠在共享权重上，并用双流避免身份与历史互相污染，是 2026 在固定参数预算下继续换算力的一条高信号路径。',
    yearHint: '2026',
  },
  {
    id: 'ark',
    en: 'Ark / Attention Routing Kernels',
    zh: '注意力路由核（Ark）',
    category: '模型架构',
    explanation:
      'Ark（Attention Routing Kernels，卡内基梅隆大学 / NVIDIA 等，arXiv 2612.06276，2026-12）：在每一层、每一组 KV 上为每个 token 单独选择相似度核。学习到的路由器把 token 恰好送进两种记忆之一：需要指数核精确召回的留在 KV 缓存，其余折进固定尺寸的线性循环状态；每个查询同时读取两种记忆。训练因此是线性时间的循环扫描，再加上对保留键的成对注意力；推理只携带循环状态与被保留的 KV。在 400M–2B 上与 Transformer 以及按层交错 softmax / 线性注意力的混合体竞争力相当，显存分别约少 90% 与 25%–53%。更小的记忆也加快长上下文解码：64K 时，2B 模型相对 GLA 混合体约快 1.8×，相对 FlashAttention-4 约快 3.8×。代码已开源。',
    whyItMatters:
      '混合架构通常按层预先规定「这一层是 softmax 还是线性」；真正需要精确召回的往往只是少数 token。把核选择下沉到 token 级，让大多数历史走进固定状态、少数关键项留在 KV，是 2026 在不放弃检索能力的前提下压缩长上下文记忆的一条新路径。',
    yearHint: '2026',
  },

  {
    id: 'ple',
    en: 'PLE / Per-Layer N-gram Embedding',
    zh: '按层 n-gram 嵌入（PLE）',
    category: '模型架构',
    explanation:
      'PLE（Per-Layer N-gram Embedding）是用哈希 n-gram 查找表为选定解码层注入词汇特征的扩容方法。Qwen4-35B-A3B（阿里巴巴 Qwen 团队，2026-12-04，Apache 2.0）将其写入量产开源权重：主体约 35B 参数、每 token 约 3.8B 激活，另加约 20.5B 的 PLE 参数（合计约 56B）。该检查点把 PLE 放在第 2 个解码层：每个 token 只读取 16 行表项（8 行编码最近二元、8 行编码最近三元），拼合后按残差流门控注入，再用短卷积混入邻近模式。表查找可与计算重叠，不显著增加加速器显存。同一解码器以「三层 Gated DeltaNet + 一层 Qwen Sparse Attention」为周期重复十次，原生 1M 上下文。',
    whyItMatters:
      'n-gram 查找表把「容量」从必须驻留在加速器上的矩阵乘法里拆出来，是与 MoE 并列的廉价扩容轴。Qwen4 把它做成可本机部署的开源旗舰组件；与 Chorus 的「全网共享一张表、按层适应」相对，PLE 选择在少数层放置超大按层表，是 2026 这条设计轴上的量产对照。',
    yearHint: '2026',
  },


  {
    id: 'language-flow',
    en: 'Language Flow / FLUNG',
    zh: '语言流模型（FLUNG）',
    category: '模型架构',
    explanation:
      'Language Flow：用流匹配在连续嵌入空间里为离散文本建模、再并行解码的语言模型范式，有别于自回归与离散/掩码扩散。Black Forest Labs（arXiv 2612.06003，2026-12）给出可扩展的从头训练配方：先分析「加噪到何种程度仍能从噪声嵌入中解码出原 token」，再用变分流匹配在约 1T 开源文本 token 上训练 FLUNG 8B。受控的 1B 对照中，同样数据、分词器与训练预算下，流模型在并行解码时比离散扩散更能保住质量；8B 在数学、代码与指令跟随上与开源离散扩散基线相当，并在激进并行解码下保持质量，还可蒸馏至最高约 13× 加速。多数基准仍落后于同量级强自回归模型（如 OLMo 3 7B）。权重已开源。',
    whyItMatters:
      '语言侧的流匹配此前多停留在概念验证。把它做到 8B / 1T token 并从开源数据训起，说明「非自回归语言生成」不必只走离散扩散；与 Diffusion LM 构成 2026 并行语言建模的两条可对照路线。',
    yearHint: '2026',
  },

  {
    id: 'sc-dllm',
    en: 'SC-dLLM / Semi-Continuous Diffusion Language Model',
    zh: '半连续扩散语言模型（SC-dLLM）',
    category: '模型架构',
    explanation:
      'SC-dLLM（Semi-Continuous Diffusion Language Model，Xinyang Zhou、Zigeng Chen、Qi Li、Xinchao Wang，arXiv 2612.16310，2026-12）：连续扩散语言模型会在多个去噪步之间逐步细化尚未确定的 token 表示，但学会这种生成方式通常需要大量训练。SC-dLLM 是首个用少量数据把预训练自回归（AR）大模型转换成按块连续状态生成的方法。它用端点重建与区间内去噪的联合目标，让同一个预测器同时适配 MASK 输入、连续状态和已确定的干净 token 上下文。生成时，每一块从离散掩码开始，未确定的预测经由带随机性的连续状态继续细化，足够自信的预测再提交为离散 token。这种半连续过程让未确定位置保留并修正部分去噪状态，已完成的 token 则作为后续生成的上下文。7B 转换只用了约 11 亿额外训练 token，约为 ELF 所用 OpenWebText 训练预算的 1/41。在覆盖代码生成、数学、指令跟随和知识密集型问答的七项基准上，1.5B 与 7B 模型的总分分别为 46.8 和 63.89，超过各自的 AR 初始模型、AR 微调对照、Fast-dLLM v2 与 Fast-dLLM v2-FT。在 HumanEval Plus 和 MBPP Plus 上，7B 模型分别比 Fast-dLLM v2 高 1.83 和 8.47 分，吞吐分别为其 1.27 倍和 1.14 倍。代码与模型已公开。',
    whyItMatters:
      '把现成的自回归模型改造成扩散语言模型，关键在于少花训练数据，又不丢掉连续去噪能反复修正的好处。从离散掩码出发、在连续状态里细化、再提交离散 token，是 2026 用约四十分之一的训练预算把 AR 模型转成块式扩散生成、并在代码基准上同时拿到质量和吞吐的一条高信号路线。',
    yearHint: '2026',
  },

  {
    id: 'bca',
    en: 'BCA / Bidirectional Causal Attention',
    zh: '双向因果注意力（BCA）',
    category: '模型架构',
    explanation:
      'BCA（Bidirectional Causal Attention，双向因果注意力；Bailin Wang、Chong Wang，Meta MRS Research，arXiv 2612.22625，2026-12-14）：双向注意力让每个 token 看到整段序列，适合表征学习；因果注意力只看左侧上下文，因而每个键和值只需从左上下文计算一次，训练时各查询共享，解码时从冻结的 KV 缓存读取。作者指出，两者的分野在于这种复用，而不在因果性本身：因果性只约束当前步的查询，并不约束它所读取的缓存，因此较早的缓存键可以吸收它的右侧上下文，即在它之后、直到当前查询为止已观察到的 token。作者把生成过程中利用这一点的能力称为双向解码。已有做法要么不具备这种能力（编码器–解码器、prefix-LM、fill-in-the-middle 只在固定输入上双向，生成的 token 不在其中；XLNet 置换顺序但每个表示仍只算一次；掩码扩散语言模型放弃从左到右生成与 KV 缓存），要么只能在每一步重新编码前缀（编码器式下一词预测需要对每个生成 token 在前缀上重算双向注意力；sleep 只定期用额外双向 pass 细化最近一个窗口的缓存）。BCA 用自更新缓存原生实现双向解码：每个键用分段线性注意力（segmental linear attention）查询它之后直到当前查询的 token，把读出的右侧上下文项加到它的左上下文键上；由于线性性，每个分段状态可由两个共享前缀状态相减得到，一次因果扫描即可服务所有键。关键是注意力折叠（attention folding），把每个键的右侧上下文对注意力分数的贡献改写为查询特征与键特征的点积，于是 BCA 就是标准注意力加上少量额外维度，查询通过这些维度按右侧上下文匹配较早的键；右侧上下文的值为零时，它精确退化为全注意力。因此训练是一次扫描加一次注意力 pass，解码时缓存保持只追加，每个 token 一次前向：每个键只存一次，但它呈现给查询的键会不断吸收右侧上下文。作者在每四层一个全局层的局部–全局骨干上，把 BCA 同时用于全局层和滑窗层（后者称为 SW-BCA）。在基于 Marin 配方的 Delphi 计算最优稠密阶梯（3e18 到 1e21 FLOPs）上，全注意力需要多 15%–26% 的计算才能达到 BCA 的损失，计算效率为 1.15–1.26 倍；BCA 还显著提升 RULER 上最高 128K 上下文的表现。作者另设计了反向大海捞针任务，把值写在键之前，考察反向归纳：标准因果注意力在这种格式上不如常规的先键后值格式准确，BCA + SW-BCA 在各长度上都最准确。配合专用核，BCA 在 4K 与 128K 上下文的训练步时与同一骨干上的标准注意力相当，但峰值显存更高。',
    whyItMatters:
      '因果模型为了复用 KV 缓存，让较早的 token 永远看不到后来出现的内容；过去要让缓存中的键吸收右侧上下文，只能每步重编码前缀。把右侧上下文折叠进标准注意力的额外维度、同时保持只追加缓存，是 2026 让自回归模型在不放弃缓存解码的前提下获得双向上下文化、并以更少计算达到同等损失的一条高信号架构路线。',
    yearHint: '2026',
  },


  {
    id: 'dlsp',
    en: 'DLSP / Deep Latent State Propagation',
    zh: '深度潜在状态传播（DLSP）',
    category: '模型架构',
    explanation:
      'DLSP（Deep Latent State Propagation，深度潜在状态传播；Tobias Kerner，arXiv 2612.23076，2026-12-13）：标准自回归 Transformer 中，每个新 token 只以一个词嵌入进入网络，过去的上下文只能通过因果自注意力间接取得；线性 RNN 与状态空间模型虽然在 token 之间横向传递状态，但每一层只读上一时刻本层的状态，看不到更深层随后算出的表示；循环深度 Transformer 则在每个位置沿深度纵向循环，并不在 token 之间传递专门的连续状态。DLSP 把因果 Transformer 分成宽度为 d 的 Prelude、宽度翻倍为 2d 的多层 Core 和宽度为 d 的 Coda：在位置 t，Core 接收 Prelude 输出 x_t 与上一个 token 的潜在状态 s_{t−1} 沿宽度拼接成的 [x_t; s_{t−1}]，再把 2d 维输出拆成交给 Coda 做下一词预测的 y_t 和传给下一个 token 的状态 s_t。状态交接放在 Prelude 之后、Coda 之前，使携带的向量留在模型的潜在工作区，而不靠近原始词嵌入或最终 logits；翻倍的宽度让携带状态在未经改动的标准注意力与 MLP 层里拥有专用通道，无需相加混合或手工设计 RNN 门控，每个 Core 层每个 token 只运行一次。训练难点在于这种深层 token 间递归：朴素的随时间反向传播（BPTT）会串行化前向与反向，激活显存随序列长度线性增长，而已有的 token 递归 Transformer 多用少量 Jacobi 迭代、交错展开或教师强制状态监督来近似训练时的前向轨迹。DLSP 先在无梯度下按顺序记录真实的状态轨迹，再用截断为 W 项的 Neumann 反向求解器并行计算参数梯度（Neumann-4），并另建 T=2048 的批量精确全文档 Reverse-BPTT 求解器作参照。在 20B token 训练的 35M 与 125M 模型上，与参数量和每 token 前向 FLOPs 完全相同的无状态对照相比，携带潜在状态使留出集预训练困惑度下降 10.5%–12.4%，收益延续到指令微调，125M 零样本准确率最多提升 1.28 个百分点，且每个 token 的解码计算不变；代价是提示预填充和每步训练更慢。初始恒定学习率预训练阶段，更高的 token 效率抵消了求解器开销，达到对照的 Stage-0 损失所需训练 FLOPs 少 13%。Neumann-4 的验证损失与精确 Reverse-BPTT 相当，但每个全上下文训练步快 2 倍以上，峰值显存不到一半；推理时单 token 解码速度与无状态模型相同，免重训的并行 Picard 迭代可把单提示预填充加速最多 20 倍。作者还讨论了在离散文本流之外跨 token 携带连续潜在状态给对齐监控带来的风险。',
    whyItMatters:
      '因果 Transformer 只能靠注意力从 KV 缓存里间接重建紧邻上文，早期层也读不到上一个 token 在深层已经算出的表示。把上一 token 靠近输出处的连续状态直接交给下一 token 靠近输入处，并用忠实前向加并行 Neumann 反向求解器训练，是 2026 在不增加解码计算的前提下给自回归模型加上深层横向递归、并降低预训练困惑度的一条架构路线，同时也把「文本之外的连续状态通道」变成对齐监控需要关注的对象。',
    yearHint: '2026',
  },



  {
    id: 'implicit-neural-tokenizer',
    en: 'INT / Implicit Neural Tokenizers',
    zh: '隐式神经分词器（INT）',
    category: '模型架构',
    explanation:
      'INT（Implicit Neural Tokenizers，隐式神经分词器；Benjamin Minixhofer、Clara Meister、Omer Goldman、Anna Korhonen、Edoardo M. Ponti，arXiv 2612.26601，2026-12-16）：传统大语言模型依赖静态、预训练前固定的子词分词器（subword tokenizer），一旦确定便无法随语言模型端到端更新，容易在字符理解、长上下文、数学、代码或特定领域上产生次优切分；而以往实现端到端可训练分词（如 DTP、H-Net 等潜空间分词方案）往往需要改造主干为专用架构。INT 将神经分词器设计为标准子词分词器的神经替代模块（neural surrogate），与现有子词 LLM 架构完全兼容，可直接作为即插即用的可训练分词器替换原有静态分词器。训练阶段通过强化学习从语言建模损失中端到端优化分词策略，并可叠加压缩奖励（compression reward），以统一的端到端训练替代过去靠手工「分词器迁移」（tokenizer transfer）去调整特定领域效率—能力帕累托前沿的做法。实验表明，对现有语言模型的子词分词器做 INT 适配，可在原分词器不擅长的字符级理解、长上下文、数学与代码任务上带来提升，在保留标准子词 LLM 架构同质性、可扩展性与推理效率的同时，实现从字节到字节的全神经端到端可训练系统。',
    whyItMatters:
      '静态子词分词器一直是 LLM 端到端学习里最后一块「不可微硬编码拼图」。INT 证明不必推翻现有 Transformer 主干也能让分词器随模型在线适配，把分词效率与领域能力统一进同一个优化目标。',
    yearHint: '2026',
  },



  {
    id: 'nosa',
    en: 'NoSA / Native Dots Sparse Attention',
    zh: '原生点积稀疏注意力（NoSA）',
    category: '模型架构',
    explanation:
      'NoSA（Native Dots Sparse Attention，原生点积稀疏注意力；Fanxu Meng、Cheng Qin、Zhuo Xia、Taosong Fang 等，alphaXiv 2612.nosa-native-dots-sparse-attention，2026-12-18）：在 DeepSeek Sparse Attention（DSA）等索引器驱动的稀疏注意力中，轻量索引器（indexer）先为每个查询挑选 top-k 个历史 token，再交由注意力核心计算；一旦选中集合固定，微调索引器打分不会改变注意力输出，因此语言建模（LM）损失无法向索引器提供直接梯度，只能依赖致密预热（dense warmup）与额外的 KL 散度蒸馏损失。NoSA 的核心改动非常直接：将每个被选中 token 的索引器打分按缩放系数（0.1）直接加到所有注意力头的对应 attention logit 上，使索引器打分同时承担「筛选集合」与「调制注意力权重」两重职责，从而让 LM 损失从零开始联合端到端训练索引器与主干网络，无需致密预热或辅助蒸馏。为避免早期排名靠后的 token 始终拿不到梯度反馈，NoSA 在前 30% 训练步数中采用退火 Gumbel top-k 无放回采样进行探索，后 70% 及推理阶段切回确定性 top-k。在六组 30B-A1B MoE 模型（100B token、32K 上下文从头预训练、单查询读取上限 2,048 token）的对照实验中，NoSA 取得最低的训练损失与 GovReport 困惑度（6.7265）、LongPPL（3.5454），并在全部三项长上下文基准上领先（RULER 80.16、MRCR v2 26.03、LongBench v2 28.63）；早期采样使 NoSA 在 RULER 上提升 2.95 分，而使 DSA 下降 3.93 分并反转两者排名；第 13 层全局注意力中，NoSA 索引器选中的 2,048 个 token 覆盖了自身 91.5% 的注意力质量，显著高于 DSA 的 64.9%。',
    whyItMatters:
      '把稀疏注意力的索引器打分直接接进 attention logit，并用早期退火 Gumbel top-k 采样补齐探索信号，让长上下文稀疏注意力摆脱「先致密预热再蒸馏索引器」的两阶段负担，实现真正从零开始的端到端原生训练。',
    yearHint: '2026',
  },

  // ── 训练与对齐 ────────────────────────────────────────
  {
    id: 'sft',
    en: 'SFT',
    zh: '监督微调',
    category: '训练与对齐',
    explanation:
      'Supervised Fine-Tuning：用高质量「指令–回答」对继续训练预训练模型，使其遵循指令格式并习得特定技能与风格。是对齐流水线的第一步。',
    whyItMatters:
      '没有良好的 SFT 数据，后续 RLHF/DPO 很难「矫正」出可用助手行为；数据质量往往比算法更关键。',
  },
  {
    id: 'rlhf',
    en: 'RLHF',
    zh: '基于人类反馈的强化学习',
    category: '训练与对齐',
    explanation:
      '先训练奖励模型拟合人类偏好，再用 PPO 等强化学习算法优化策略模型，使其生成更符合偏好的回答。经典对齐路径，成本与稳定性要求较高。',
    whyItMatters:
      '塑造了 ChatGPT 时代「有用、诚实、无害」的交互范式，至今仍是闭源旗舰对齐的重要组成部分。',
  },
  {
    id: 'dpo',
    en: 'DPO',
    zh: '直接偏好优化',
    category: '训练与对齐',
    explanation:
      'Direct Preference Optimization：把偏好对齐重新表述为分类损失，直接在偏好对上优化策略，无需显式奖励模型与在线采样 RL。实现更简单、更稳定。',
    whyItMatters:
      '大幅降低了开源社区做偏好对齐的门槛，成为 2024–2026 最常用的对齐配方之一。',
    yearHint: '2023–2026',
  },
  {
    id: 'grpo',
    en: 'GRPO',
    zh: '组相对策略优化',
    category: '训练与对齐',
    explanation:
      'Group Relative Policy Optimization：对同一提示采样一组回答，用组内相对得分估计优势，减少对独立价值网络的依赖。广泛用于推理型模型的强化学习训练。在长程智能体任务上，一组 rollout 常全部得到零奖励，组内相对优势随之消失；SPLICE 等法则在失败轨迹中拼接当前策略接得住的短选项，为全失败组找回训练信号。训练与推理引擎不一致时，组内优势估计还会被离轨前向放大；Sampler Replay 把采样器的隐状态、logits 与路由回放到训练图，使更新更接近测试时真正运行的策略。',
    whyItMatters:
      '是「推理模型 / o1 风格」训练浪潮中的代表性算法变体，连接了可验证奖励与长链推理；也是 2026 长程智能体强化学习仍在修补的一组相对基线。',
    yearHint: '2024–2026',
  },

  {
    id: 'turnwise',
    en: 'TurnWise',
    zh: '回合级流式视频强化学习',
    category: '训练与对齐',
    explanation:
      'TurnWise：面向流式视频理解的回合级 GRPO。助手在每帧决策点选择「回复」或「继续观察」；用静音补全前缀打分，把整条轨迹回报拆成各回合的剩余回报优势，再配合 turn-mean 损失聚合，让长短回复与等待动作等权。无需额外 critic 或额外 rollout。在 Qwen2.5/3-VL 上提升流式基准，并把重复回复率压约 61.5%（arXiv 2611.06728）。',
    whyItMatters:
      '轨迹级优势会奖励成功后的赘述、惩罚失败后的有用跟进；回合级信用把「何时说、何时等」当成一等学习单位，是 2026 流式多模态 Agent 对齐的高信号 GRPO 变体。',
    yearHint: '2026',
  },

  {
    id: 'lora',
    en: 'LoRA / QLoRA',
    zh: '低秩适配微调',
    category: '训练与对齐',
    explanation:
      '在冻结的预训练权重旁插入可训练的低秩矩阵；QLoRA 再结合 4-bit 量化底座，使消费级显卡也能微调大模型。',
    whyItMatters:
      '把「定制模型」从实验室能力变成工程日常，是企业私有化与垂直微调的默认手段。',
  },
  {
    id: 'cot',
    en: 'CoT / ToT',
    zh: '思维链 / 思维树',
    category: '训练与对齐',
    explanation:
      'Chain-of-Thought 引导模型逐步推理；Tree-of-Thought 进一步在多条推理路径上搜索与回溯。既可作为提示策略，也可作为训练目标。',
    whyItMatters:
      '复杂推理能力的关键杠杆；也直接催生了「推理模型」与过程监督等后续方向。',
  },
  {
    id: 'process-reward',
    en: 'Process Reward',
    zh: '过程奖励模型',
    category: '训练与对齐',
    explanation:
      '不只评估最终答案，还对推理中间步骤打分，提供更稠密的训练信号，缓解稀疏奖励下的探索困难。',
    whyItMatters:
      '对数学、代码等可分解任务尤为关键，是提升推理可靠性的重要对齐手段。',
  },
  {
    id: 'dtca',
    en: 'DTCA',
    zh: '去噪 Token 信用分配',
    category: '训练与对齐',
    explanation:
      'Denoising Token Credit Assignment：面向扩散语言模型（DLM）强化学习的 token 级信用分配框架。在去噪过程中，用「提交某 token 后剩余掩码位预测置信度的提升」估计贡献，按词性聚合后筛选信息量大的去噪步，再结合策略更新引起的熵变化校准优势信号。',
    whyItMatters:
      '自回归 RL（如 GRPO）默认按序列位置分配信用，但 DLM 是并行解掩码，位置与时间步语义不同；2026-10 DTCA 等结果表明，为去噪动力学专门设计信用分配，是把 RL 推理增益迁到扩散语言模型上的关键缺口。',
    yearHint: '2026',
  },
  {
    id: 'mpo',
    en: 'MPO',
    zh: '多尺度策略优化',
    category: '训练与对齐',
    explanation:
      'Multiscale Policy Optimization：面向长程 LLM Agent 的强化学习算法。观察到评论家（critic）价值主要在「助手回合」之间变化，因而先在回合尺度做广义优势估计，再在回合内做局部 token 校正，并用回合级重要性采样对齐策略更新，避免纯 token 级比率对长轨迹的额外惩罚。',
    whyItMatters:
      '搜索、工具调用与自动化等长程任务里，一次环境交互对应一整段助手输出；把信用锚定在回合再细化到 token，比直接套用 GRPO/PPO 的 token 级配方更贴合 Agent 轨迹结构，是 2026 长程 Agent 训练的代表性新算法之一。',
    yearHint: '2026',
  },

  {
    id: 'sleep-framework',
    en: 'Sleep Framework',
    zh: '睡眠式持续学习',
    category: '训练与对齐',
    explanation:
      'Google Research 提出的持续学习范式：在「清醒」阶段用短时记忆交互，在离线「睡眠」阶段做记忆巩固（向扩展的低秩 MoE 参数蒸馏）与「做梦」式自改进（随机专家合成数据 + RL 精炼），缓解灾难性遗忘并吸收新知识。',
    whyItMatters:
      '挑战「预训练后静态冻结」假设，把参数更新与上下文学习接到同一生命周期；2026-10-27 公开后迅速成为持续学习与长上下文参数化记忆的讨论焦点。',
    yearHint: '2026',
  },

  {
    id: 'mtp',
    en: 'Multi-Token Prediction',
    zh: '多词元预测',
    category: '训练与对齐',
    explanation:
      'Multi-Token Prediction：预训练时并行预测多个未来 token（DeepSeek / Meta 等路线），提高样本效率，并天然支持自投机解码。Soft-MTP（2026）进一步从 MTP 交叉熵梯度中剥离噪声残差，仅保留指向 NTP 的 KL 自蒸馏——改动一行、无额外参数，使 MTP 更稳、更利于投机解码与零样本。DMTP（2026-11）则用原生 MTP 只起草块首 token，再把隐状态残差注入并行块草稿器，把预训练 MTP 接到 DFlash 一类服务侧草稿。GLAD-MTP（Reflection Beam 2，2026-12-08）则让 MTP 草稿头原生工作在四流残差上，靠接地重入、潜状态携带与锚定注意力，让共享草稿层在训练见过的深度之外仍保持草稿一致性。',
    whyItMatters:
      'MTP 已成为常见预训练配方；Soft-MTP 让其在投机解码与零样本场景下更便宜、更稳，是训练侧接到推理加速的代表性接口。',
  },


  {
    id: 'a-rsi',
    en: 'A-RSI (Adaptive Task Refresh)',
    zh: '自适应任务刷新自改进',
    category: '训练与对齐',
    explanation:
      'Adaptive Task Refresh for zero-data multimodal recursive self-improvement：把「何时刷新经验」与「答案是什么」解耦——前者仅根据训练日志中的奖励波动/准确率下滑决定刷新时机（不偷看验证/测试集），后者用模型自写程序构成的静态题库做可独立核验的答案。全程无外部训练样例与人工标注；约 800 道新任务可将 11 项基准均值从 57.77 提到 61.05（arXiv 2610.38568）。',
    whyItMatters:
      '为零数据多模态递归自改进给出可落地的任务池刷新机制；与 Sleep 等持续学习框架互补，把「自造题 + 可核验奖励」接到 GRPO/过程奖励训练环。',
    yearHint: '2026',
  },


  {
    id: 'weight-space-programming',
    en: 'Weight-Space Programming',
    zh: '权重空间编程',
    category: '训练与对齐',
    explanation:
      'Weight-Space Programming（MIT CSAIL，Takehi/Teoh/Zhang/Khattab，2026-11）：前沿 LLM 可直接读写神经网络权重——不经梯度下降/优化器，围绕自然语言规格诊断行为、一次性修补失败模式，甚至从零写出小型策略。例：仅编辑 Qwen3.5-0.8B 约 0.016% 权重，即可把 MATH-500 从 7.9% 提到 48.1%。2026-11 的 AHA（self-supervised weight-space programming）进一步表明：同一类秩一权重编辑的方向、层与神经元，都可以从模型自身采样与线性规划得到，全程不需要外部语言模型、梯度或训练循环；在 Qwen3.5-0.8B 上可达到与智能体编辑相当的效果，并在 2B 上不依赖该智能体编辑而同样提升。同期 POSTECH 的工作进一步指出：当 LLM 不经梯度、直接手写目标权重时，Transformer 不再是默认骨架——在仅十条标注与沙箱的条件下，三个前沿模型都把纯文本事实编译成由固定查询过程读取的稀疏表，最高约 54.4% 测试准确率，且比同一模型写出的最准确 Transformer 少用约 1800× 参数；据此提出的联想记忆结构在 GPU 上可比同规模 Transformer 快约 17×（arXiv 2611.22055）。稍晚的 Self-Rewriting（arXiv 2611.21885）进一步把编辑对象换成模型自己：开源 27B 模型在只有前向、无梯度的前提下诊断失败并改写自身权重，在未见过的题上准确率提高约 6.6 分，连续八轮编辑只升不降，并能在不读取原始权重的情况下，把被破坏的自身副本在未见过的图像任务上恢复到原准确率的 80% 以上。另一条路线是 Weight Space Labs 的 Theta（2026-12-08）：不让 LLM 读权重文本，而是把 5 万个开源网络的权重切成 token，训练一个变分自编码器，得到可微、可用梯度优化的权重潜空间。',
    whyItMatters:
      '把「改模型」从训练循环挪到可解释的权重手术：相对 LoRA/SFT 的参数适配，提供可审计的局部编辑与可解释性接口，也给红队/自评估打开读权重诊断通道。',
    yearHint: '2026',
  },


  {
    id: 'loco',
    en: 'LoCo (Local Preference Learning)',
    zh: '局部偏好学习推理压缩',
    category: '训练与对齐',
    explanation:
      'LoCo（Think Less, Locally）：面向推理模型过长思维链的局部偏好学习。从模型自生成轨迹中检测「过度思考」状态，冻结该前缀、再从同一状态再生更短且可核验的续写，构造状态条件偏好对并用 DPO 训练——教模型何时继续推理、何时收束，而非笼统鼓励更短轨迹。数学完成长度可压约 41.7%–45.4%，代码约 23.4%–36.3%，准确率持平或提升（arXiv 2611.04814）。',
    whyItMatters:
      '推理模型的成本很大一部分来自「想够了还在想」；相对整条轨迹长度惩罚，状态局部的继续/收束偏好更贴合 CoT 决策点，是 2026 推理压缩与 DPO/过程奖励训练环的高信号新接口。',
    yearHint: '2026',
  },

  {
    id: 'harness-s',
    en: 'Harness-S',
    zh: '兄弟壳层救援训练',
    category: '训练与对齐',
    explanation:
      'Harness-S：同一基座 Harness 演化出的变体具有局部性、互补性与非平稳性——各自修补不同失败，效用随策略学习而变。不是去找「万能壳」，而是沿不同修复方向演化专用兄弟 Harness，组成训练期固定的 Sibling Harness Pool；仅当基座壳上所有初次尝试都失败时，才用自适应路由（Harness Behavior Profiles + 多 LLM 投票）选出 Top-k 辅助壳，让同一策略在其上生成新轨迹并替换失败组做强化学习，把壳层诱发的能力迁回在原 Harness 下仍有效的单一策略。在 AppWorld、SWE-Gym 与 DBBench 上，回到原壳后显著优于只训练策略的基线（arXiv 2611.04277）。',
    whyItMatters:
      '「模型能力只是一半，另一半是 Harness」之后，下一步是用互补壳层当训练期老师、部署仍走原壳；相对只改策略或只换更强 Harness，是 2026 Agent 强化学习里把壳层差异蒸馏进策略本身的高信号配方。',
    yearHint: '2026',
  },

  {
    id: 'p2-mopd',
    en: 'P²-MOPD',
    zh: '参数先验多教师在线蒸馏',
    category: '训练与对齐',
    explanation:
      'P²-MOPD（Parameter-Prior Multi-teacher On-Policy Distillation，StepFun）：把多教师在线蒸馏里的每个学生模块写成「可训练权重 + 冻结专家任务向量的可学习混合」。专家不只提供 logits，而是作为参数先验（task vector）；联合优化混合系数 α 与学生权重，目标仍是 MOPD 损失。1.7B 学生平均恢复率约 94.7%（相对 MOPD 约 80.9%），域间更均衡，且约一半步数即可超过 MOPD 终局平均分（arXiv 2611.03953）。',
    whyItMatters:
      '把「专家权重方向」打开成蒸馏通道，而不只靠 logits 或事后 task-arithmetic 合并；是 2026 多域能力收口进单一学生的一条可复用配方。',
    yearHint: '2026',
  },
  {
    id: 'tree-ising',
    en: 'Tree-Ising',
    zh: '比特级伊辛权重修补',
    category: '训练与对齐',
    explanation:
      'Tree-Ising：把权重空间编程里「智能体读权重、写修补」改写成对模型原生 BF16 权重的稀疏离散优化。用状态树表示权重，允许的编辑仅是符号翻转与保共享指数的二的幂次指数平移；前向统计定义目标（削弱循环方向、加强收束方向、保住有效 token 的层输出），并精确分解为按输出行独立的 QUBO/伊辛问题，在 GPU 上用模拟退火或量子启发的模拟分岔求解。在智能体原先针对的两层上，MATH-500 由基座 7.9%、智能体修补 51.7% 提到退火 54.6%、模拟分岔 55.1%，改动权重少约 13%–17%、BF16 比特翻转少约 2.2–2.3 倍，仅需 4 次前向、约 0.90 美元 GPU 时间。同一配方把 Qwen3.5-2B 的 greedy GSM8K 从 21.6% 提到 69.4%（arXiv 2611.14210）。',
    whyItMatters:
      '把「改模型」从高成本的智能体权重手术，收成可在 GPU（乃至量子退火/QAOA）上求解的比特级组合优化；是 2026 权重空间编程之后，一条可复现、更稀疏也更便宜的模型修补路径。',
    yearHint: '2026',
  },
  {
    id: 'steerdistill',
    en: 'SteerDistill',
    zh: '闭环教师转向量化蒸馏',
    category: '训练与对齐',
    explanation:
      'SteerDistill：面向 LLM Agent 的量化感知蒸馏（QAD）。全精度教师根据学生失败轨迹与成功参考，指出被忽略的任务约束或环境条件，引导学生从出错前上下文改写动作，并用执行反馈迭代修正，直到通过局部验证（closed-loop teacher steering）；随后在无指导条件下内化：纠正回合对齐被转向学生的预测，其余回合对齐 BF16 教师。五类智能体基准、三款模型上，W4A16 平均分超出最强量化基线约 1.67–2.18 分，并与 BF16 相差不到 1 分；τ²-Bench 成功率比 QeRL 高约 1.84 个百分点，训练 GPU 时数少约 67%。转向本身把回合级 Pass@4 从 9.6% 提到 82.3%（arXiv 2611.13410）。',
    whyItMatters:
      '量化让 Agent 更便宜，却常在关键回合漏看约束。SteerDistill 把「在学生自己的失败上下文里长出可验证纠正」做成可蒸馏的闭环，是 2026 把低比特 Agent 拉回满精度成功率的一条清晰配方。',
    yearHint: '2026',
  },


  {
    id: 'foam',
    en: 'FOAM',
    zh: '单侧因子化 Adam 矩优化器',
    category: '训练与对齐',
    explanation:
      'FOAM（Factored One-sided Adam-Moment，NAVER AI Lab，NeurIPS 2026）：SOAP 的轻量化变体，目标是在接近 AdamW 的开销下保住二阶优化器的预训练收益。两点结构简化：只保留输入侧 Kronecker 预条件、去掉输出侧因子以减少显存并省掉一次特征分解（在输出曲率近似对角时近乎无损）；再用按行/列统计的因子化 Adam 二阶矩，替代 SOAP 在旋转空间中的稠密二阶矩。在 K-FAC Fisher 与对角输出曲率假设下可精确恢复 SOAP 的稠密二阶矩，实测 K-FAC 偏离约 15%–20%、对更新影响可忽略。在 124M–760M 的 LLM 预训练上，验证损失与 SOAP、Muon 相当，优化器状态约为 SOAP 的一半，墙上时间进入 Muon 量级，并在三倍学习率范围内保持稳健；作者未报告更大尺度结果（arXiv 2611.16905）。',
    whyItMatters:
      'Shampoo / SOAP 等二阶方法更快，但优化器状态与特征分解仍贵。FOAM 说明 SOAP 的收益不必支付 SOAP 的成本，是 2026 把二阶优化推进到可实用预训练预算的一条清晰配方。',
    yearHint: '2026',
  },


  {
    id: 'crossrpo',
    en: 'CrossRPO (Cross-Input Relative Policy Optimization)',
    zh: '跨输入相对策略优化',
    category: '训练与对齐',
    explanation:
      'Cross-Input Relative Policy Optimization（ViRA，2026-11）：面向超高分辨率视觉 Agent 的强化学习算法。这类 Agent 靠缩略图加局部放大作答，但只奖励最终答案时，「凭常识猜对」与「真正读到证据」得分相同，模型不必放大也能过关。CrossRPO 在对比集合上训练：同一问题配多张只在证据小区域不同、正确答案也不同的图像，只有读过证据才能做对整组；奖励整组答对，并证明不会强化仅靠常识作答的策略。用约 3500 条 ViRA-Train 对比样本训练 ViRA-9B/27B，ViRA-Bench 最高分辨率集合准确率 63.3%，高于 GRPO 的 59.3%；27B 在多数基准上超过最高思考档的 Claude Haiku 5.5 与 GPT-6-Luna（arXiv 2611.21605）。',
    whyItMatters:
      '可验证奖励在视觉 Agent 上会奖励「看起来对」的捷径。把相对策略优化从「同一提示的一组回答」推广到「同一问题的一组对照输入」，是 2026 逼模型真正读证据、而不是猜常见答案的一条高信号训练配方。',
    yearHint: '2026',
  },

  {
    id: 'curvdelta',
    en: 'CurvDelta / CurvLoRA',
    zh: '低曲率增量建模',
    category: '训练与对齐',
    explanation:
      'CurvDelta（上海财经大学 / 阿里巴巴 / 南方科技大学，2026-11）：把「保住原有能力」写进参数更新的参数化本身，而不是只靠正则或事后修补。它分析保留约束在适配前模型附近的局部几何，构造一块低曲率空间，使落在其中的参数增量几乎不改变保留损失；并以 Kronecker 因子化近似曲率（K-FAC）与可分离的双侧投影，使该构造在大模型尺度可计算、可存储。同几何下的低秩变体 CurvLoRA 用于更省的适配。二者都可用于能力学习与选择性擦除。数学推理与代码生成上，在下游表现有竞争力的同时更好地保住通用能力；知识擦除主结果（TOFU、MUSE）在定向遗忘与知识保留之间优于对照，保留表现接近从零重训的参照（arXiv 2611.24654）。',
    whyItMatters:
      '微调与擦除最常见的副作用是「学会新的、丢掉旧的」。把保留约束做成更新空间本身的几何，而不是再加一项损失，是 2026 相对 LoRA/SFT 的一条可审计、可同时用于学习与遗忘的适配路线。',
    yearHint: '2026',
  },


  {
    id: 'aprm',
    en: 'APRM / Attention Process Reward Model',
    zh: '注意力过程奖励模型（APRM）',
    category: '训练与对齐',
    explanation:
      'Attention Process Reward Model（APRM，浙江大学与华为诺亚等，arXiv 2611.30627，2026-11）：针对「文本奖励别名」——不同的内部推理过程可能写出几乎相同的思维链，因而拿到同一奖励。结果奖励（ORM）只看最终对错，过程奖励（PRM）给中间文本步骤打分，二者都只监督外化轨迹。APRM 改用隐状态与平均注意力图为内部推理模式打分，模型约 46M 参数，以成对排序与反事实注意力扰动目标训练；其奖励接入 GRPO 等组相对强化学习，并引入组内中心化的内部优势，再定期用新 rollout 刷新以应对分布偏移。接入代表性 RL 方法后，平均 pass@8 提升 2.88%。',
    whyItMatters:
      '推理强化学习若只奖励「模型说了什么」，会把不同的内部计算当成同一种过程。把过程奖励下沉到注意力与隐状态，是 2026 从文本轨迹监督走向「奖励模型如何思考」的一条清晰路径。',
    yearHint: '2026',
  },


  {
    id: 'rlvb',
    en: 'RLVB / Reinforcement Learning with Verifiable Beliefs',
    zh: '可验证信念强化学习（RLVB）',
    category: '训练与对齐',
    explanation:
      'Reinforcement Learning with Verifiable Beliefs（RLVB，南洋理工大学等，arXiv 2611.32884，2026-11）：针对智能体的「懒惰」——证据还不够就提交答案，甚至在自己写下的信念仍列出多种可能时就提交。纯结果奖励无法教会「何时提交」，因为蒙对与证据充分的正确答案得分相同。训练时模拟器可在每一步计算答案的精确后验：只要后验仍允许多种答案，就奖励继续搜集证据；一旦证据充分，再奖励提交。该奖励不依赖裁判、critic 或奖励模型，也不去读智能体自己写的信念行。论文同时提出 Pro Worlds：智能体只通过小窗口观察大世界的视觉谜题基准。在三个视觉语言模型、三项基准（其中两项训练未见）共九组设定上，RLVB 平均提升 17.1%；同样用结果奖励时，GRPO 与 PPO 平均反而低于基座。相对带 LLM 裁判过程奖励的 PPO，RLVB 平均高 9.3%，GPU 小时约少 1.6 倍。训练后智能体在三项上于证据充分时作答的比例分别为 51%、12%、74%，对照基座的 8%、0.4%、36%；证据不足且信念仍有多种可能时，提交率仅为 0.1–2.2%，对照基座的 3–68%。',
    whyItMatters:
      '可验证奖励通常只看最终对错，教不会「证据够了再回答」。把模拟器里可计算的后验当成何时提交的监督信号，是 2026 把智能体从「先猜再碰运气」拉向「按自己的信念行动」的一条训练路线。',
    yearHint: '2026',
  },


  {
    id: 'splice',
    en: 'SPLICE',
    zh: '学习者条件选项拼接（SPLICE）',
    category: '训练与对齐',
    explanation:
      'SPLICE（arXiv 2611.34777，2026-11）：面向长程智能体强化学习的训练方法。可验证奖励下的组相对方法（如 GRPO）在整组 rollout 全为零奖励时没有学习信号；若改用更强模型提供完整专家解，成本高且往往偏离当前策略。SPLICE 在失败轨迹上选一个可恢复的拼接点，由提议模型生成若干有界选项，再用当前策略多次续写来为每个选项估值，把正价值选项做成按回报加权的局部训练目标。在 SWE-bench Verified 与 BrowseComp-Plus、两族策略共四组设定上，相对 GRPO 提升 2.8–9.8 个百分点，并把最初失败的 SWE 任务求解率提高 10.8 个百分点。',
    whyItMatters:
      '长程智能体强化学习的瓶颈，常常是「整组都失败、相对优势为零」。把失败轨迹剪成当前策略接得住的短选项，而不是灌完整专家示范，是 2026 给全失败组找回可学习信号的一条省成本路线。',
    yearHint: '2026',
  },

  {
    id: 'basersi',
    en: 'BaseRSI',
    zh: '无训练壳层内化的递归自改进（BaseRSI）',
    category: '训练与对齐',
    explanation:
      'BaseRSI（香港中文大学（深圳）等，arXiv 2611.24578，2026-11）：把递归自改进从「围在基座外围的提示与工具壳层」写回基座权重的范式，称为 Recursive Harness Internalization。流程是：基座先改进自己的 Harness，再把 Harness 带来的增益通过无训练编辑写入权重，并在自身回答上反复进行。为避免只看输出的黑盒监督、以及预先固定编辑位点与强度，它提出 ReGap：用 Harness 在每一 Transformer 块单独造成的高维激活差作为监督，并在低维子空间里更新该块权重；再由 ReKey 把该信号回归写入每块少量 key-value 神经元，编辑的位点与强度由模型自己的回答测定。整个递归只需前向传播，不同位点的编辑可在同一检查点叠加而无需重拟合。在十项视觉推理基准上，BaseRSI 对基座视觉语言模型的提升同时覆盖分布内与留出任务。代码与权重已公开。',
    whyItMatters:
      '壳层上的增益若始终停在提示和工具里，基座本身不会变强。把 Harness 的贡献写成可叠加的无训练权重编辑，是 2026 把递归自改进从运行时脚手架迁回模型权重的一条高信号路线。',
    yearHint: '2026',
  },

  {
    id: 'maco-rl',
    en: 'Maco-RL',
    zh: '混合任务强化学习（Maco-RL）',
    category: '训练与对齐',
    explanation:
      'Maco-RL（中科院自动化所 / 华为等，arXiv 2611.34703，2026-11）：面向混合任务强化学习（MixRL）的扩展方法，直接在统一策略上跨域训练，持续扩展智能体能力，而不再为每个域训练专家再做蒸馏。扩展时要同时稳住混合学习、分配 rollout 算力，并支持持续加域。Maco-RL 用基于配额的调度器做多任务域异步 rollout，平衡各域梯度贡献并缓解 off-policy 效应；正交地引入 Tri-Buffer Sampling（TBS），按掌握程度把样本分到三个缓冲，在保持已会能力的同时持续探索前沿。五基准实验中，它把 Qwen3.5-27B 的总分从 43.6 提到 54.2，再经持续加域到 60.1，达到当时 Qwen3.8-27B 所持的前沿，并再把该前沿向外推 5.7 分；相对单任务强化学习，同样用更少的策略更新算力取得更高成绩。',
    whyItMatters:
      '通用智能体若按任务分别做强化学习，再蒸馏到一个模型，扩展成本会快速上升。把多域 rollout 配额与按掌握度采样写成可扩展的混合训练配方，是 2026 用同一策略持续加域、把算力更直接变成能力的一条路径。',
    yearHint: '2026',
  },

  {
    id: 'sampler-replay',
    en: 'Sampler Replay',
    zh: '采样器回放（Sampler Replay）',
    category: '训练与对齐',
    explanation:
      'Sampler Replay（Mila / Chandar Lab 等，arXiv 2611.41862，2026-11）：针对可验证奖励强化学习（RLVR）中的训练–推理不一致（train-inference mismatch, TIM）。既有算法常把问题看成「用有偏差的采样器 rollout 来训练训练器」，因而去修正训练器梯度；本文则主张真正要优化的是测试时在跑的采样器，训练器只是用来近似其梯度的机制。算法在推理时记录采样器的隐状态、logits 与 MoE 路由决策，训练前向中用直通估计（STE）把这些值回放到训练器，避免两边前向误差逐层累积，使反向更接近采样器的真实梯度。它在权重量化、激活/KV 量化、权重扰动与陈旧 rollout 等强 TIM 设定下训练更稳，并优于强基线；作者还证明，广泛使用的 Score Centering 是只回放 logits 的特例。还可配合 Activation Trust Weighting，对训练器与采样器隐状态分歧过大的 token 降权。',
    whyItMatters:
      'RLVR 的瓶颈常常不是算法公式，而是推理引擎与训练图在量化、内核与权重版本上已经不是同一个模型。把「训练采样器」写进前向回放，是 2026 把训练–推理缝合从损失修正推进到计算图对齐的一条高信号路线。',
    yearHint: '2026',
  },
  {
    id: 'envopt',
    en: 'EnvOpt',
    zh: '闭环环境优化（EnvOpt）',
    category: '训练与对齐',
    explanation:
      'EnvOpt（微软等，AgentOpt 系列，arXiv 2611.41901，2026-11）：面向工具使用智能体的数据中心递归自改进（RSI）框架。智能体的训练数据是可执行环境，必须把「观察到的行为 → 训练意图 → 可执行实现 → 学习结果」连成可追溯闭环；即便强数据智能体也常在行为分析、环境实现与跨轮反馈上断开。EnvOpt 用可追溯行为图（TBM）暴露反复出现的模式，用迭代环境构建（IEC）把训练目标忠实实现为可执行环境与任务，再用目标条件上下文精炼（TCR）把训练与评测反馈组织回下一轮数据决策。这把环境生成从互不衔接的单次尝试，变成随目标模型变化而调整的闭环数据改进。在 τ²-Bench、BFCL-v4 与 AppWorld 上，三项基准平均分别给 Qwen3-4B / 8B / 30B-A3B 带来约 16.22、7.40 与 6.36 个百分点的提升，整体随迭代上升；对照的原味数据智能体则波动、无法持续改进。原味 Codex 智能体生成的训练任务中仅约 21.4% 在 rollout 间出现奖励变化。训练阶段使用 GRPO。',
    whyItMatters:
      '工具智能体的 RSI 瓶颈往往不是再换一套损失，而是训练环境无法随着模型一起被可靠改写。把环境演化写成可追溯的闭环，是 2026 把数据面递归自改进从「再生成一批题」推进到可持续改进的一条高信号路线。',
    yearHint: '2026',
  },


  {
    id: 'memrsi',
    en: 'MemRSI',
    zh: '递归策略–壳层演化的记忆自改进（MemRSI）',
    category: '训练与对齐',
    explanation:
      'MemRSI（Recursive Policy–Harness Evolution，arXiv 2611.36706，2026-11）：训练可自我改进的记忆管理智能体。管理器把会话写入带来源链接的持久记忆库，固定读出器据此答题，答题质量作为反馈；先用 SFT 建立合法事务结构，再用 SC-GRPO 在初始壳层 H0 下训练至验证性能饱和。此后进入递归策略–壳层演化：管理器根据失败轨迹诊断报告，提出对壳层三部件之一的修订——H mem（记忆如何构建与检索）、H sig（测什么、如何变成奖励）、H opt（奖励如何进入策略更新）——按固定预算再训，仅当验证分数上升才保留该对 (θ, H)。保留下来的修订几乎都落在 H sig 或 H opt（按操作细化信用分配），只改 H mem 反而降分。在三项多模态长期对话记忆基准上，相对最强受控基线平均评委分提高 8.6 分；在 Mem-Gallery 上，9B 管理器经该环从 85.6 提到 88.0。',
    whyItMatters:
      '记忆智能体的 RSI 往往卡在「策略已经饱和，但反馈规则还是训练前写死的那一套」。让当前策略诊断自己的失败并改写训练壳层，是 2026 把递归自改进从改环境、改任务池，推进到改信用分配的一条高信号路线；与 EnvOpt（演化训练环境）和 BaseRSI（把壳层增益写回权重）互补。',
    yearHint: '2026',
  },

  {
    id: 'gpl',
    en: 'GPL / Grounded Policy Learning',
    zh: '接地策略学习（GPL）',
    category: '训练与对齐',
    explanation:
      'Grounded Policy Learning（GPL，arXiv 2612.04357，2026-12）：面向计算机操作 Agent 的强化学习框架，奖励与当前屏幕一致的动作，而不是仅对任务看起来合理的动作。作者指出，在几乎每一步都会产生预期效果的人类演示上做模仿学习后，策略往往能只凭指令与历史动作预测下一步，而不阅读当前截图。GPL 为此构造反事实状态对：保持指令与先前动作不变，把截图或智能体写下的屏幕描述替换成真实变体（描述中一句改成上一屏/下一屏的句子，或截图中一个界面元素换成另一张截图里的相似元素），再据此训练。同时发布 CUASense 基准，用屏幕敏感度指标（SSI）衡量「只改当前截图时动作会不会变」。仅用 1K 条 AgentNet 演示，就把 Qwen3.5-9B 在 OSWorld-Verified 上的成功率从 37.6% 提到 48.0%，UI-Venus-2-9B 从 63.6% 提到 68.3%；Qwen3.5-9B 的 SSI 从 54.7 升至 63.0。',
    whyItMatters:
      'GUI Agent 有一种安静的失败模式：动作在任务层面「说得通」，却没有接地到眼前的屏幕。用反事实屏幕对把「看没看屏幕」写成可训练的奖励，是 2026 用很小演示预算补上模仿学习盲区的一条便宜路径，与 NightWatch 所针对的感知延迟问题互补。',
    yearHint: '2026',
  },

  {
    id: 'weight-space-learning',
    en: 'Weight Space Learning / Theta',
    zh: '权重空间学习（Theta）',
    category: '训练与对齐',
    explanation:
      'Weight Space Learning（权重空间学习）：把神经网络权重本身当作一种数据模态来学习。Weight Space Labs 与圣加仑大学于 2026-12-08 发布的 Theta，自称首个直接在网络权重上训练的基础模型：3B 参数，从 320 万以上 Hugging Face 开源权重模型中精选 5 万个、约 1700 亿权重 token 做无监督重建预训练。它把每个权重矩阵按神经元（行）切成 256 维权重 token，用基于 SANE 的对称 Transformer 变分自编码器把每个 token 压到 128 维潜变量（约 2× 压缩），并用语言增强位置编码（LAPE）把张量名称与形状写进位置信息，以区分数千种架构的层类型。潜空间平滑可微：对 5 万个模型做嵌入时，94% 的情况下最近邻来自同一领域（文本、视觉、音频等）；重建未见过的 ImageNet ResNet-50 后，经 10 步潜空间精炼，top-1 从 60.4% 升到 67.4%（原模型 76.3%）；一个小 CIFAR-10 CNN 直接在 Theta 潜空间里优化，达到 66% 测试准确率所需步数比在权重上用 Adam 少约 2.8×。与权重空间编程不同：后者让 LLM 把权重当文本读写、做离散编辑，前者学习一个可微、可梯度优化的权重潜空间。权重与代码已开源。',
    whyItMatters:
      '「改模型」通常意味着再跑训练循环，或让语言模型逐字写出权重。把大量已训练网络当成语料、学一个可微的权重潜空间，是 2026 把权重空间从编辑接口推进到基础模型的一条高信号路线，也给模型检索、谱系追踪与潜空间训练打开了新接口。',
    yearHint: '2026',
  },

  {
    id: 'ecos',
    en: 'ECOS / Exploration-Calibrated On-Policy Self-Distillation',
    zh: '探索校准的在策略自蒸馏（ECOS）',
    category: '训练与对齐',
    explanation:
      'ECOS（Exploration-Calibrated On-policy Self-distillation，arXiv 2612.09310，2026-12）：在策略自蒸馏（OPSD）在学生自己的轨迹上提供稠密的逐 token 监督；「奖励外推」会放大教师与学生的对数概率差，得到更有区分度的目标，从而改善学习。但作者发现，用外推目标训练时跨随机种子极不稳定，有的运行几步内就崩塌，且失败有一致的特征：学生生成的熵骤降，采样近乎确定，输出变短且退化。ECOS 为此估计每个外推目标对生成熵的影响：熵的下降仍与教师一致的目标予以保留，会过度压低熵的目标则重新校准。在十五组任务–尺度设定上，ECOS 取得更好的任务表现，跨种子稳定性也更高。',
    whyItMatters:
      '自蒸馏里把教师信号「拉得更尖锐」常被当作免费增益，代价却可能是把探索一起挤掉、让训练在部分种子上直接崩掉。把「这个外推目标会不会把生成熵压得过狠」写成可估计、可校准的量，是 2026 让稠密的在策略自蒸馏在多种子下仍能稳定训练的一条高信号修正。',
    yearHint: '2026',
  },

  // ── 推理与效率 ────────────────────────────────────────
  {
    id: 'speculative-decoding',
    en: 'Speculative Decoding',
    zh: '推测解码',
    category: '推理与效率',
    explanation:
      '用小草稿模型快速提出候选 token 序列，再由大模型并行验证接受或拒绝，在保证输出分布不变的前提下加速自回归生成。对原生稀疏的长上下文模型，DFly2 一类块并行草稿器还可直接复用目标模型的 KV 与索引选择，而不再自备缓存。DMTP 则让原生 MTP 先给出更稳的块首 token，再由 DFlash 类草稿器并行补齐后续，降低「首词被拒则整块作废」的浪费。DStreamer 进一步用读目标 KV 的单次扩散适配器做草稿，省去独立草稿缓存，并以接受对齐训练同时服务高并发与在线 RLVR。LoopMax（NUS，2026-12）则面向循环 Transformer：草稿器是目标共享骨干的一次浅圈前向，并用浅层预验证决定是否继续草稿下一块，让多块草稿只摊到一次全深度验证上。',
    whyItMatters:
      '是生产级 LLM 服务延迟优化的「免费午餐」之一，几乎不牺牲质量即可提升吞吐；草稿侧已从自回归小模型扩展到并行/块草稿（EAGLE、扩散与 flow-map 等），并开始共享稀疏目标已经付过的选择成本；DStreamer 则把草稿写成读目标 KV 的单次扩散适配器，还覆盖策略持续更新的在线 RLVR。',
  },

  {
    id: 'speculative-listening',
    en: 'Speculative Listening',
    zh: '推测式收听',
    category: '推理与效率',
    explanation:
      'Speculative Listening：面向块交错全双工语音语言模型的无训练、无损解码。利用等待下一音频块到来的空闲算力，先按「静音块」草稿输出，并另开一条次优首 token 分支；草稿放入跨块假设池，真实音频到达后再验证。论文称约 95.3% 的块不改变输出、改变时约 88% 从首 token 起变。TickTock-Bench 上报 speak 块约 2.6–2.8×、工具调用块最高约 23.4×，响应起始解码延迟降约 73% 至 74–241 ms（arXiv 2611.06982）。',
    whyItMatters:
      '把推测解码从「输出侧草稿」搬到「输入到达前的时间缝」；是全双工语音助手把回合间隙压进人类约 200 ms 对话节拍的关键拼图，与标准 Speculative Decoding / FlashMap 互补。',
    yearHint: '2026',
  },

  {
    id: 'lowram',
    en: 'LowRAM',
    zh: '非对称 KV 缓存摊销压缩',
    category: '推理与效率',
    explanation:
      'LowRAM（Huawei / UCL）：测试时非对称 KV 压缩——Key 走跨层低秩（xKV），Value 用每头的 key→value 摊销 MLP，在 prefill 拟合，仅对最差 token 保留残差。Value 侧约 4× 近无损压缩；再与量化、驱逐叠用，长上下文 LongBench 上约 26.9× 压缩仍保持约 94.5% 质量；选择性重建可把峰值 decode 吞吐提到约 5×（arXiv 2611.07025）。',
    whyItMatters:
      '把 K/V 当成结构不同的对象分别压缩，相对 MLA/GQA 的架构级压缩与均匀量化/驱逐，是 2026 训练后 KV 路径上的高信号新轴，可直接叠进现有服务栈。',
    yearHint: '2026',
  },

  {
    id: 'flashmap',
    en: 'FlashMap',
    zh: '流映射推测解码',
    category: '推理与效率',
    explanation:
      'Flow Map Speculative Decoding：用连续流映射（flow map）草稿模型一次前向生成整块候选 token，再由目标大模型并行验证。相对自回归草稿更省算力，相对块扩散草稿（如 DFlash）能保留块内 token 依赖，减少「各位置独立预测」导致的联合不一致。',
    whyItMatters:
      '把流匹配思想接到无损推测解码；2026-10 开源权重与 vLLM/SGLang 插件后，成为并行草稿路线的新标杆之一，直接影响推理延迟与服务成本。',
    yearHint: '2026',
  },

  {
    id: 'vflash',
    en: 'VFlash / Flash Primitive Decoding',
    zh: '视觉原语闪速解码',
    category: '推理与效率',
    explanation:
      'VFlash（NVIDIA）：面向物理 AI 的通用解码框架。用工具调用声明框/轨迹等视觉原语的类型与长度，轻量扩散草稿器在冻结 VLM 上下文上一次前向并行生成整段几何，再经目标 VLM 写入上下文供动作头使用；文本仍走可验证推测解码。相对自回归坐标 token，3D 轨迹误差可降约 28%–61%，单次生成约快 25×，下游世界动作模型成功率约 70.2% vs 基线 62.6%（arXiv 2611.08449）。',
    whyItMatters:
      '具身与驾驶的「视觉规划」瓶颈在坐标自回归；把原语边界对齐的并行草稿接到 VLM，是推测解码在物理 AI 上的系统级落地，直接影响机器人/自动驾驶的规划延迟与控制质量。',
    yearHint: '2026',
  },

  {
    id: 'mmflash',
    en: 'MMFlash',
    zh: '多模态闪速推测解码',
    category: '推理与效率',
    explanation:
      'MMFlash（新加坡国立大学）：面向视觉语言模型的推测解码框架。在 DFlash 等块扩散草稿器一次前向提出整块（如 16 个）token、再由目标模型并行无损验证的基础上，先用「有无视觉输入时下一 token 分布的 KL 散度」度量每个 token 的视觉依赖，发现依赖越高接受率越低（最低四分位约 46%、最高约 22%）。训练时按视觉依赖与草稿误差上调这些难 token 的损失；草稿器不重新编码图像/视频，只读取目标模型中已融合视觉上下文的隐状态，成本不随视觉 token 数膨胀。长视频再用稀疏草稿上下文（attention sink、全部文本、跨步视觉 token 与近窗）控制约 4 万 token 级提示的草稿开销。图像基准贪心解码约 3.00×–3.05×，高并发最高约 3.58×，并优于 EAGLE-3 与 DFlash；已发布对接 Qwen3.5 / Qwen3.8 与 Gemma 4 的草稿，可在未打补丁的 SGLang / vLLM（DFLASH）上即插即用（arXiv 2611.18482）。',
    whyItMatters:
      '文本侧扩散草稿在视觉依赖 token 上容易连续拒稿。把「视觉依赖」写成可训练的损失重权，并让草稿器免于重编码像素，是 2026 把无损推测解码真正接到 VLM 与长视频服务的关键一步。',
    yearHint: '2026',
  },

  {
    id: 'g-mtp',
    en: 'G-MTP',
    zh: '共享头多词元推测草稿',
    category: '推理与效率',
    explanation:
      'G-MTP（2026-11）：面向推测解码的多词元预测草稿架构，在骨干 LLM 上外接一个共享的 4 层 MTP 草稿头，而不是再训一个独立小模型。它把目标模型末层激活与当前 token 嵌入注入草稿头做语义锚定，并用零拷贝 KV 交叉注意力直接查询目标模型已有的 KV 缓存，省去草稿侧 prefill；同一 4 层栈递归预测任意前瞻长度，再由目标模型一次并行验证。小模型还可选用聚类词表投影以降低全词表解码成本。在 Gemma 4 家族上，服务器端即开箱最高约 3.1×，较小模型在 H100 上最高约 2.3×、手机 GPU 上约 2.2×；域偏移下的参数高效微调使对齐草稿所需的目标前向最多约减少 1.83×（arXiv 2611.25813）。',
    whyItMatters:
      '生产级推测解码的瓶颈往往是「草稿既要轻、又要跟得上目标模型，还不能在新流量上掉速」。把共享 MTP 头、零拷贝交叉注意与域偏移对齐写成一套可从机房 GPU 用到手机的配方，是 2026 把 MTP 从预训练技巧落到可服务草稿器的关键一步。',
    yearHint: '2026',
  },

  {
    id: 'loopvq',
    en: 'LoopVQ',
    zh: '循环 Transformer 亚比特 KV 量化',
    category: '推理与效率',
    explanation:
      'LoopVQ：面向 looped Transformer 的 KV Cache 向量量化。循环模型每一步仍要存各自 KV，缓存随循环次数线性涨；LoopVQ 观察到循环轴冗余与各步对量化敏感度差异，把多步通道联合编码，并微调码本以贴合全精度输出。可到约 0.5 bit/元素（配合 TaSQ 甚至约 0.25），在 Ouro/Huginn 上接近 BF16，SGLang 实现上 32K 上下文解码延迟近乎减半、峰值吞吐最高约 4–6×（arXiv 2611.05304）。',
    whyItMatters:
      '循环深度省的是参数内存，KV 仍是服务瓶颈；LoopVQ 把「循环架构」与「亚比特 KV」接到同一条线上，是 2026 循环 LLM 真正可服务的关键拼图。',
    yearHint: '2026',
  },

  {
    id: 'paged-attention',
    en: 'PagedAttention',
    zh: '分页注意力',
    category: '推理与效率',
    explanation:
      '把 KV Cache 按页管理（类似操作系统虚拟内存），消除连续分配造成的显存碎片，显著提高批处理并发度。',
    whyItMatters:
      'vLLM 等引擎的核心创新，直接决定了同卡能同时服务多少请求。',
    yearHint: '2023+',
  },
  {
    id: 'kv-cache',
    en: 'KV Cache',
    zh: '键值缓存',
    category: '推理与效率',
    explanation:
      '缓存已生成 token 的注意力键与值，避免逐步解码时重复计算。是自回归推理的内存与带宽瓶颈所在。MFlashKV 进一步把冷 KV 卸载到 SSD，只把热块与索引留在 HBM。Ark 则在架构层按 token 决定哪些历史必须留在 KV、哪些可以折进固定尺寸的循环状态。',
    whyItMatters:
      '几乎所有推理优化（量化、分页、MLA、前缀缓存、MFlashKV 这类 SSD 卸载，以及 Ark 这类按 token 路由核）都围绕如何缩小或复用 KV Cache。',
  },
  {
    id: 'gptq-awq',
    en: 'GPTQ / AWQ',
    zh: '权重量化（GPTQ/AWQ）',
    category: '推理与效率',
    explanation:
      '训练后权重量化方法：GPTQ 用二阶信息做逐层校准；AWQ 保护激活显著的通道。常把模型压到 4-bit 以降低显存与带宽压力。',
    whyItMatters:
      '让更大模型跑进更小硬件，是本地部署与边缘推理的关键使能技术。',
  },
  {
    id: 'gguf',
    en: 'GGUF',
    zh: 'GGUF 模型格式',
    category: '推理与效率',
    explanation:
      '面向 llama.cpp 生态的单文件模型格式，内嵌多种量化方案与元数据，便于跨平台本地推理与分发。',
    whyItMatters:
      '成为消费级本地跑模型的事实分发标准，极大降低了「自己跑大模型」的门槛。',
  },
  {
    id: 'flash-attention',
    en: 'FlashAttention',
    zh: 'FlashAttention',
    category: '推理与效率',
    explanation:
      '通过分块与 IO 感知的算法重构注意力计算，减少 HBM 读写，在精确注意力下大幅加速并降低显存占用。',
    whyItMatters:
      '训练与推理的基础设施级优化，几乎成为现代 Transformer 实现的默认内核。',
  },
  {
    id: 'continuous-batching',
    en: 'Continuous Batching',
    zh: '连续批处理',
    category: '推理与效率',
    explanation:
      '不等整批请求一起结束，而是在 token 粒度动态插入/移除请求，最大化 GPU 利用率。',
    whyItMatters:
      '与 PagedAttention 一起构成现代 LLM 服务引擎的吞吐基石。',
  },

  {
    id: 'lown',
    en: 'LOWN (Look Only When Needed)',
    zh: '按需视觉路由',
    category: '推理与效率',
    explanation:
      'Look Only When Needed：面向扩散视觉语言模型（DVLM）的免训练解码策略。每步先不看图像做预测；仅当该预测与上一轮「带图像条件」的预测不一致时，才重新处理视觉 token（证书引导的按需视觉路由）。在 LLaDA-V 类 DVLM 上可保留约 99.6% 分数，同时把解码 FLOPs 压到约 35%。',
    whyItMatters:
      '扩散 VLM 每个去噪步都要重编海量视觉 token；自适应跳过是与视觉 token 剪枝正交的主效率杠杆，直接砍解码算力。',
    yearHint: '2026',
  },


  {
    id: 'rimuru',
    en: 'Rimuru',
    zh: '异构张量统一内存服务',
    category: '推理与效率',
    explanation:
      '面向 LLM 服务的统一内存层：跨专家权重、KV/SSM/卷积状态等异构张量共享页池，配合内存视图、多级页分配器与页表感知的融合 MoE 内核（非连续专家无需拷贝）。负载感知的弹性专家卸载可在压力下重分配页；构建于 vLLM。相对基线最高约 19× 吞吐、TTFT 降低约 98%（arXiv 2610.40305）。',
    whyItMatters:
      '把分页注意力从 KV 推广到专家权重与多种状态张量，是 MoE 高并发服务里显存碎片与卸载拷贝的关键解法之一。',
    yearHint: '2026',
  },


  {
    id: 'acct',
    en: 'ACCT (Asymmetric Cross-LLM Context Transfer)',
    zh: '非对称跨模型上下文迁移',
    category: '推理与效率',
    explanation:
      'Asymmetric Cross-LLM Context Transfer：在同族不同规模模型之间迁移 KV Cache（token cartography、动态头分配与编译），让分层路由把长上下文交接出去而无需完整重 prefill。报道在约 19k token 交接上可大幅加速，并约减 75% KV 体积。',
    whyItMatters:
      '把「小模型接请求、大模型接手长上下文」做成可工程化的缓存交接，而不是每次冷启动；是推测解码与网关路由之外，直接砍 TTFT/算力的关键拼图。',
    yearHint: '2026',
  },
  {
    id: 'sinkstate',
    en: 'SinkState',
    zh: '线性注意力汇点状态压缩',
    category: '推理与效率',
    explanation:
      'SinkState：观察到混合模型里线性注意力层的 Q/K/V 会稳定集中在低维子空间（linear attention sink），循环状态实际低秩且秩随状态变化，但现有服务仍按稠密状态反复读写。方法在推理全程把每个循环状态存成自适应低秩因子，用缓冲更新与仅针对主子空间的局部 SVD，并在 CPU 上异步合并剩余分量。在 4B–120B、含 Mamba-2 与 GDN 层的四款混合模型上，相对 Mamba-SSM 与 FLA，循环状态峰值显存最多降约 2.6×（平均约 1.9×），解码最多加速约 1.58×（平均约 1.25×），精度基本保持（arXiv 2611.14246）。',
    whyItMatters:
      '混合骨干把历史压进固定循环状态后，带宽瓶颈从 KV 转移到状态张量。SinkState 把「汇点」现象变成可服务的低秩压缩，与面向 Softmax KV 的 LowRAM 互补，是 2026 混合 LLM 高并发解码的一条新轴。',
    yearHint: '2026',
  },

  {
    id: 'frequency-aware-remasking',
    en: 'Frequency-Aware Remasking / FAR',
    zh: '频率感知重掩码',
    category: '推理与效率',
    explanation:
      'Frequency-Aware Remasking（FAR）：扩散语言模型（DLM）的测试时扩展解码策略。现有确定性感知（certainty-aware）重掩码按瞬时置信度或熵决定提交/重掩哪些 token，但局部信号在难题上会把所有样本赶向同一条错误推理路径。FAR 先用快速基线采样器解决容易题，再对剩余难题做频率感知重掩码：跟踪各位置预测在去噪步间的改写频率，并用 Support-Aware Frequency Selection（SAFE）优先提交高频变化位置，使样本在模型尚未定夺处分叉，而非塌缩到偏好轨迹。在 LLaDA-8B-Instruct 与 Dream-7B-Instruct 上，相对强自适应分配基线，MATH-500 绝对准确率最多分别提升约 3.73 与 7.33 个百分点，HumanEval 绝对覆盖率最多分别提升约 11.39 与 10.98 个百分点；对基线在 100 次采样后仍未解开的题，可再恢复约 3.75%–18.75%（arXiv 2611.10486）。',
    whyItMatters:
      'DLM 的测试时扩展不只是「多采几次」，还取决于提交顺序。FAR 用轨迹级改写频率纠正「假自信」，是 2026 扩散语言模型在推理与代码题上把计算分配到难例的一条可复现配方。',
    yearHint: '2026',
  },


  {
    id: 'hdm',
    en: 'HDM / Zero-or-T Thinking',
    zh: '零或T混合决策模型',
    category: '推理与效率',
    explanation:
      'Zero-or-T thinking（零或T思考）：同一模型要么在单次前向的隐式推理中直接给出决策、不生成任何 token，要么付出 T 个 token 做完整自回归推理，中间不再「少想一点」。Hybrid Decision Model（HDM，华为诺亚等，2026-11）用冻结骨干同时承担快/慢两种模式，并由轻量自路由块在生成开始前估计「思考的价值」（慢模式相对快模式的期望增益）；仅当该价值超过请求级价格 λ 时才升级到慢模式。无逐步标签的回合制智能体任务上，用 CDPO（Calibrated Decision Policy Optimisation）从回合回报训练该路由块。JevBench 上 HDM-4B 得分 0.857、对照 Jev 的 0.851，中位延迟 0.179 秒对 0.652 秒（约 -72.5%）；在 MiniWoB 上 HDM-27B 把 token 成本降低约 80.1%（arXiv 2611.16961）。',
    whyItMatters:
      '自适应推理通常仍要逐 token 写出答案，只是缩短或切换模式。把「要不要想」做成可定价的快慢路由，并把快模式收成真正的零生成决策，是 2026 把系统一决策与系统二推理写进同一模型的一条高信号路径。',
    yearHint: '2026',
  },


  {
    id: 'nohaircache',
    en: 'NoHairCache',
    zh: '一次校准幂律 KV 淘汰（NoHairCache）',
    category: '推理与效率',
    explanation:
      'NoHairCache（Xiang，arXiv 2611.29006，2026-11）：用单一幂律衰减指数把两类主流 KV 缓存淘汰统一起来。它对每个 token 打分 s_i = A_i · (t−i)^{−α}，其中 A_i 是累积注意力、α 是年龄惩罚：α=0 退化为按历史重要性累积的 H2O，α→∞ 则靠近按近因滑窗的 StreamingLLM（后者还额外硬编码了注意力汇点补丁）。论文指出 α 是模型的内禀属性：在单一语料上校准一次即可跨域迁移。在 WikiText 上一次校准后，Qwen2.5-1.5B-Instruct 的容许区间约为 [0.556, 0.822]，并与五个 410M–1.5B 模型的困惑度最优区一致。无需按数据集聚调，即可在 WikiText、PG19 与 arXiv 上取得低于 H2O 与 StreamingLLM 的困惑度（三项均 p<0.05，预算 512 时相对 StreamingLLM 约降 0.06–0.10 PPL）；在 NarrativeQA 上保留 25% 缓存时，仍保住全缓存准确率的 98.2%，对照 StreamingLLM 的 91.1%。',
    whyItMatters:
      'KV 淘汰长期被写成「留重要的」或「留最近的」两套配方。把二者收成可校准的一个指数，并证明这个指数跟任务无关、跟模型有关，是 2026 把长上下文缓存管理从启发式推进到可迁移校准的一条路线。',
    yearHint: '2026',
  },


  {
    id: 'loop-behind',
    en: 'Loop-Behind Decoding',
    zh: '循环后置解码（Loop-Behind）',
    category: '推理与效率',
    explanation:
      'Loop-Behind Decoding（LB Decoding，清华大学，2026-11）：循环语言模型多圈解码的调度方法。通常认为多圈的价值是给当前 token 更多计算以打磨下一词预测，但每一圈也会写下供后续 token 阅读的 Loop KV，原生解码把这两种效应绑在一起。作者在 Dory-4B 的 12 项基准上把「当前 token 读出前跑几圈」与「它读到的历史 Loop KV 有多深」拆开：一圈读出但读取第 2 圈 Loop KV，平均 47.3%，接近原生两圈的 47.7%，收回 7.2 分增益中的 6.8 分；两圈读出却只读第 1 圈 KV，仅 41.3%，只比原生一圈的 40.5% 高 0.8 分。因此多出来的圈，主要是为后续 token 准备更深的 KV，而不是先把自己再精炼一遍再读出。LB 据此在第一圈后就读出当前 token，并把剩余圈与后续 token 流水并行，无需重训：KV 缓存保持一圈大小，逐步延迟接近一圈，精度接近多圈；在 Huginn-0125 上也可对齐 16 圈精度，并约有 1.75× 加速。',
    whyItMatters:
      '循环模型的「加深」不一定要堆在当前 token 的关键路径上。把剩余循环挪到后续步骤并行，是 2026 让循环 LLM 在几乎不增加 KV 的前提下，接近一圈延迟、保住多圈质量的一条服务侧路线。',
    yearHint: '2026',
  },

  {
    id: 'floodgates',
    en: 'Floodgates',
    zh: '闸门式循环多词元草稿（Floodgates）',
    category: '推理与效率',
    explanation:
      'Floodgates（EPFL 等，arXiv 2611.33896，2026-11）：面向循环语言模型的无损自投机解码。循环模型可用浅圈做草稿、深圈做验证，且草稿仍使用全部共享参数；既有方法却往往每圈只草稿一个 token，或要很多圈才有可接受的接受率，还常靠流水线并行而必须维护多份按深度划分的前缀缓存。Floodgates 在最新生成 token 后追加一块 mask token 槽位，只用一层共享块（配仅在草稿时激活的低秩适配器）并行预测后续多个 token，并让这些槽位读取验证阶段已算好的深层前缀缓存，而不是第一圈缓存；深圈再一次并行验证。对圈数很多的模型，还可在更长窗口上做若干次弹性精炼。同期的 LoopMax（NUS，2026-12）同样用浅圈做并行块草稿，但进一步用浅层预验证决定是否续写下一草稿块，再一次全深度验证所有块。跨 7 个模型、5 项基准、多种批大小以及贪心与采样解码，它在多数设定下是当时最快的无损方法，最高约 7.5× 加速。已公开代码。',
    whyItMatters:
      '循环模型的浅圈不只会「更快写出当前词」，还能一次并行看见后面几个词，并把已验证的深层缓存借给草稿用。把自投机从「少圈写一个、多圈验一个」升级成多词元并行草稿，是 2026 让循环 LLM 接近生产级解码速度的一条高信号路径。',
    yearHint: '2026',
  },

  {
    id: 'flyingstart',
    en: 'FlyingStart',
    zh: '循环深度跨词元热启动（FlyingStart）',
    category: '推理与效率',
    explanation:
      'FlyingStart（Li / Lu / Ni，arXiv 2611.34492，2026-11）：循环深度语言模型按词迭代共享块直至隐状态收敛，既有推理方法主要决定何时停止，但每个词仍常从随机噪声起步、付满收敛成本。作者指出「从哪里开始迭代」是独立杠杆：当前词的不动点可由上一词的退出状态经一次坐标变换预测。FlyingStart 用闭式岭回归在冻结模型上拟合线性热启动映射，把上一词退出状态、当前词 prelude 输出与偏置映射为起始隐状态，开销不到一圈的 5%，不改权重、迭代规则与退出准则；更好的起点只减少圈数，不改变被证明的精度。在 Huginn-0125 上，与最强免训练基线精度对齐，同时少用 14–19% 的解码层，两套服务引擎上批量吞吐提升 16–18%，并在自投机解码之上再叠加 10–14% 加速。收缩分析可预测节省的圈数，且对需要更多圈才收敛的模型收益更大。',
    whyItMatters:
      '循环模型加速不一定要改退出规则或重训。给每个词一个几乎零成本的跨词元热启动，是 2026 在不动点解码里把「少跑几圈、精度不变」写成可与自投机叠加的服务侧杠杆。',
    yearHint: '2026',
  },


  {
    id: 'dfly2',
    en: 'DFly2',
    zh: '共享目标稀疏性的块并行草稿（DFly2）',
    category: '推理与效率',
    explanation:
      'DFly2（腾讯，arXiv 2611.34776，2026-11）：面向原生稀疏长上下文模型的块并行推测解码草稿器。DeepSeek-V4、GLM-5、Hy4 等已用索引器为每个查询挑选固定预算的位置，并压缩自己的 KV；既有块并行草稿却仍按稠密目标的范式，自备整段或滑窗上下文缓存，既占内存又拖慢预填充与并发。DFly2 让每层草稿读取配对目标层已缓存的 KV（KV sharing），并只在该层索引器选出的位置上计算注意力（Index sharing），自己既不跑打分、也不另建缓存。在 DS-V4.1-Flash 上，提前一步做出的选择仍覆盖后续 token 所选位置的近九成。在 DS-V4.1-Flash、GLM-5.3-Flash 与 Hy4 flash 上，同配方训练下每步接受 token 数高于 DFlash 与 DSpark：通用负载高 3.9%–10.5%，最长 128K 的长上下文与智能体负载高 10.0%–31.5%；高并发、对齐单用户速度时，在两个 64K 集合上吞吐分别提升 62% 与 81%。代码已开源。',
    whyItMatters:
      '稀疏目标已经付过「存哪些 KV、看哪些位置」的成本。让草稿直接共享这两项选择，而不是再造一份缓存，是 2026 把无损推测解码接到原生稀疏、长上下文与智能体服务上的一条高信号路径。',
    yearHint: '2026',
  },

  {
    id: 'dmtp',
    en: 'DMTP',
    zh: 'MTP 引导的块并行草稿（DMTP）',
    category: '推理与效率',
    explanation:
      'DMTP（阿里巴巴 Token Hub / 浙大等，arXiv 2611.37561，2026-11）：面向推测解码的协作草稿框架。DFlash 一类块并行草稿器一次前向即可提出整块候选，但自左向右验证时只要第一个 token 被拒，整块都会作废；目标模型自带的原生 MTP 模块首词更准、也更耐分布偏移，但多步串行会拖慢草稿。DMTP 让原生 MTP 只提出块首 token T1，再把该 token 的隐状态通过轻量残差注入其嵌入，由 DFlash / DFlash2 并行生成块内剩余续写，最后由目标模型一次验证整块。在 Qwen3.6-27B、Qwen3.6-35B-A3B 与 Qwen3.8-Next-120B 的短/长上下文负载上，它持续优于 DFlash 与 DFlash2，并在几乎所有负载上超过纯原生 MTP；长上下文上相对 DFlash2 的接受长度最高提升 35.64%，相对 DFlash 的服务吞吐提升 17.10%–23.75%。该方法与既有 MTP、DFlash 优化正交，并可接入 SpecForge / SGLang。',
    whyItMatters:
      '块并行草稿的吞吐瓶颈，往往是「第一个 token 错了，后面再准也作废」。用目标模型已经训练好的 MTP 稳住块首，再把并行草稿往后推一步，是 2026 把预训练 MTP 接到生产级块草稿器上的一条可落地路线。',
    yearHint: '2026',
  },

  {
    id: 'tala',
    en: 'TALA / Shared Token Latents',
    zh: '词元锚定潜在注意力（TALA）',
    category: '推理与效率',
    explanation:
      'TALA（Token-Anchored Latent Attention；复旦 / 上海 AI Lab 等，arXiv 2611.39694，2026-11）：用共享词元潜变量打破循环 Transformer 的 KV 缓存瓶颈。标准注意力下，循环深度使 KV 随圈数线性增长；不同圈处理的是同一序列，表示既有可复用部分，也有各圈特有信息。预训练中的记忆共享实验表明，在存储压力下早期 KV 会被广泛复用，中间表示仍然有用，且把基表示的共享扩展到物理层还能同时提升质量并减少存储。TALA 因此从每个 token 的初始表示导出一份基潜变量，跨所有层与所有循环共享，再为每次层执行配备紧凑的阶段潜变量；物理层把基与当前阶段解码为键值并相加后再做注意力，投影权重跨圈共享。等 token 预训练对照中，相对普通循环 Transformer，TALA 约将 KV 缓存压缩 12×、训练 FLOPs 减少 28.4%，验证 NLL 更低，常识与 RULER-NIAH 均分更高；匹配训练 NLL 时训练算力效率约 1.92×，优势在更激进的 KV 压缩下更大，也可迁移到常规 Transformer。',
    whyItMatters:
      '循环深度若按标准注意力实现，KV 会把「多算几圈」的好处吃掉。把可复用的词元匹配函数沉到共享基潜变量、把上下文留给阶段潜变量，是 2026 让循环模型在更深计算下仍可服务的一条压缩主线。',
    yearHint: '2026',
  },


  {
    id: 'mflashkv',
    en: 'MFlashKV',
    zh: '闪存卸载键值缓存（MFlashKV）',
    category: '推理与效率',
    explanation:
      'MFlashKV（MiniMax，2026-12，与 MSA2 一同随 M4 发布）：解码期把绝大部分 KV 缓存卸载到 SSD，HBM 只保留热块与索引。对必须实时从 SSD 读回的 KV 块，用前瞻机制把索引计算与加载完全隐藏在上一层计算之后，从而在不明显增加延迟的前提下大幅降低解码期 HBM 占用。配合 MSA2，M4 可在华为 950DT、平头哥镇武 M890 SuperNode 等国产芯片上充分利用算力；在 100 TPS 输出下，950DT 上的 M4 吞吐可达到 SemiAnalysis 所引 Kimi K3.1 在 GB300 上的约 3×，尽管 950DT 的 HBM 容量与算力分别只有 GB300 的约 50% 与 13%。',
    whyItMatters:
      '长上下文的瓶颈越来越不是算力，而是 HBM 装不下 KV。把热块留在显存、冷块放到闪存，并用层间前瞻遮住加载延迟，是 2026 把 KV 管理从「分页/压缩/淘汰」再推进到存储层次的一条系统路线，也让有限 HBM 的国产集群能撑起百万级上下文的强化学习。',
    yearHint: '2026',
  },
  {
    id: 'dstreamer',
    en: 'DStreamer',
    zh: '接受对齐的扩散流式草稿（DStreamer）',
    category: '推理与效率',
    explanation:
      'DStreamer（Apple，arXiv 2612.04814，2026-12）：面向高吞吐服务与在线 RLVR 的无损推测解码框架。它在目标模型上加一个单次前向的扩散式适配器，直接复用目标已有的 KV 缓存，不再另建草稿 KV。先用一致性蒸馏热启动，再用接受对齐的强化学习目标，在自回归验证下优化「能被前缀接受」的提案路径。DStreamer++ 把同一目标接到策略持续更新的在线 RLVR，同时保持精确的同策略 rollout。在 Qwen 与 GPT-OSS 上，并发 64–1024 的连续批处理中全面超过 DFlash 与 EAGLE-3，匹配单请求速率时聚合吞吐最高约达自回归解码的 3.8×；在 Qwen3-4B / 8B / 14B、同步 8×H100 的 RLVR 上端到端加速约 1.93×–2.15×，且不牺牲最终策略质量。代码、vLLM 集成与模型已开源。',
    whyItMatters:
      '高并发时，独立草稿模型的算力与 KV 会与目标模型抢同一块 GPU；在线 RLVR 里策略每一步都在变，一次校准的草稿还会过时。把草稿写成读目标 KV 的单次扩散适配器，并按「验证能否接受」来训练，是 2026 把无损推测解码同时接到生产服务与同策略强化学习上的一条高信号路径。',
    yearHint: '2026',
  },


  {
    id: 'liteca',
    en: 'LiteCa',
    zh: '低秩特征缓存（LiteCa）',
    category: '推理与效率',
    explanation:
      'LiteCa（arXiv 2612.06318，2026-12）：面向 Diffusion Transformer 的免训练、即插即用特征缓存压缩。预测式缓存会跨时间步复用并外推模块特征，但存储各模块特征及其历史会带来很高的缓存显存。作者观察到 AdaLN 调制参数呈低秩结构，于是用可调秩的紧凑表示替换模块级缓存，并引入测试时校正（Test-Time Correction），在不改原预测方法的前提下提升质量。在 TaylorSeer、HiCache 与 MiniMax-H3、HunyuanVideo 等组合上，相对模块级缓存可把特征缓存显存降低约 90%–99%（常见设置约 96%–99%），同时提高推理速度与生成质量。',
    whyItMatters:
      '视频 DiT 的加速越来越依赖跨步特征复用，但缓存本身会先撑爆显存。把缓存建在低秩 AdaLN 调制上，是 2026 把「预测式特征缓存」从算力优化推进到显存可落地的一条高信号路径，与 LLM 侧的 KV 压缩/卸载是同一类瓶颈、不同的对象。',
    yearHint: '2026',
  },
  {
    id: 'specwam',
    en: 'SpecWAM',
    zh: '草稿-校正世界动作解码（SpecWAM）',
    category: '推理与效率',
    explanation:
      'SpecWAM（浙江大学等，arXiv 2612.05210，2026-12）：面向缓存视频特征的世界-动作模型（WAM）的草稿-校正解码。此类 WAM 的动作专家仍常用约 10 步顺序去噪，可占推理时延约四分之三。常规推测解码把草稿与教师当成二选一：接受则原样执行，拒绝则从噪声重抽。SpecWAM 让缓存感知的草稿学生一次写出整块动作，再在同一次批处理教师调用里对草稿做低噪声校正与高噪声重绘：接受的草稿被进一步校正，拒绝的草稿从其加噪副本重采样。只需训练约 3.3M LoRA、不到 1 个 GPU 小时（据称比一步学生低约 180×）。同一草稿下，在 RoboTwin 2.0 上相对推测解码提升约 18.84%，教师调用从约 2.70 次降为 1 次；与十步教师在 RoboTwin 2.0、LIBERO 上相当，并可零样本到 LIBERO-Plus。配合比特不变执行引擎，相对官方教师最高约 23.7× 加速。主要适用于视频特征可缓存、动作逐步去噪的 WAM，而非每步都重跑视频骨干的联合去噪模型。',
    whyItMatters:
      'WAM 要把世界预测变成实时控制，最大阻力往往是动作块的多步去噪，而不是再训一个一步学生。让教师在一次调用里既校正「对的草稿」、又从「错的草稿」重绘，是 2026 把推测解码从语言生成迁到具身动作、并保住多步教师质量的一条高信号路径。',
    yearHint: '2026',
  },

  {
    id: 'lod-attention',
    en: 'LoD Attention (Level of Detail Attention)',
    zh: '细节层次注意力（LoD）',
    category: '推理与效率',
    explanation:
      'Level of Detail（LoD）Attention（Featherless AI，arXiv 2612.06330，2026-11 提交、12 月更新）：一种对稠密 softmax 注意力的免训练近似，不丢弃不重要的 key，而是以更低分辨率表示它们。多数稀疏注意力只保留一部分 key、忽略其余：估计一旦出错，重要 key 就完全不贡献；即便估计正确，softmax 的分母变小也会扭曲保留下来的权重。LoD 把远程 KV 按相似度分成区域（可增长区域用类似 KVM / 在线向量量化的追加–合并更新维护），查询周围始终保留一个局部窗口；不重要的区域保持「关闭」，每个只贡献一个区域摘要 KV；更重要的区域被「打开」，双层形式下贡献其全部 KV。递归的三层形式再把打开的区域细分为最多 16 个 KV 的页，只展开最重要的两页，区域的其余部分仍以扣除这些页后的摘要参与，因此保留关闭摘要总比直接省略它们更接近稠密注意力的 softmax 分母。语言推理无需改预训练权重，prefill 为 O(N^1.5)、每步 decode 为 O(N^0.5)。在 Qwen3.8 与 K2 Horizon 上大体保住整体质量；Qwen3.8、128K 提示、batch 8 下，双层 LoD 的注意力计算在 prefill 与 decode 都加速超过 6×；相似度分组还允许把 KV 缓存压成紧凑的 INT4 表示。也演示了用于 MiniMax-H3 视频生成，代码以 Apache 2.0 开源。',
    whyItMatters:
      '稀疏注意力的代价不只是少算，而是「没被选中的 key 等于不存在」，这让它难以直接套到预训练权重上。把长上下文的「分辨率」当成可分配的预算，用粗摘要代替丢弃，是 2026 相对块稀疏与索引稀疏的一条免训练替代路线，与 ZHA、潜在稀疏注意力的层次检索思路相近，但落点在保住 softmax 的整体归一化。',
    yearHint: '2026',
  },
  {
    id: 'glad-mtp',
    en: 'GLAD-MTP',
    zh: '接地重入多词元草稿（GLAD-MTP）',
    category: '推理与效率',
    explanation:
      'GLAD-MTP（Grounded re-entry with Latent carry and Anchored attention for multi-token Drafting，Reflection，2026-12-08，随 Beam 2 预训练报告发布）：与基座一同训练、用于推测解码的多词元草稿头。标准 MTP 头（如 DeepSeek-V3）作用在单个隐向量上并串行串接草稿步，共享层一旦被展开到训练见过的深度之外，草稿质量就会下降。GLAD-MTP 原生工作在 Beam 2 的四条钉范数残差流上，在一个复用层里组合三种机制：每一步都从主模型最终流的新副本重新出发（grounded re-entry）；从第二步起，经可学习投影并入上一步草稿的输出状态（latent carry）；始终注意第一步固定下来的键和值（anchored attention）。训练只覆盖两个深度（第一步用交叉熵，再加对主模型分布的端到端总变差损失），使第二步与之后各步具有相同的输入结构，从而在更远的草稿位置仍保持较强的草稿一致性。报告称它让 RL rollout 的生成加速约 30–50%，在数百步展开上接受率几乎不降。',
    whyItMatters:
      'MTP 草稿头的瓶颈常常是「展开得越远，草稿越不像目标模型」。把「重新接地、携带上一步潜状态、锚定第一步注意力」写进多流残差，是 2026 让预训练 MTP 在更长前瞻上仍能稳定充当推测草稿器、并直接加速 RL rollout 的一条高信号设计。',
    yearHint: '2026',
  },

  {
    id: 'loopmax',
    en: 'LoopMax',
    zh: '跨循环深度推测解码（LoopMax）',
    category: '推理与效率',
    explanation:
      'LoopMax（新加坡国立大学，arXiv 2612.11533，2026-12）：专为循环 Transformer 设计的推测解码框架。草稿器不另设小模型，而是目标模型自身的共享骨干只跑一圈浅层：复用目标已算好的最终圈前缀 KV，只训练从目标注意力复制来的注意力投影，一次并行提出一整块 token。它还引入跨循环深度的推测验证：前 d 圈对每个草稿块做因果的浅层预验证，若连续 k 个 token（默认 k=8）与浅层预测一致，就继续草稿下一块；扩展停止后，从保存的第 d 圈状态接着跑第 d+1 到 R 圈，一次全深度验证所有块，前 d 圈不重算。起草 n 块时，目标侧循环次数由逐块验证的 nR 降为 nd+(R−d)。在 Ouro-1.4B、Ouro-2.6B 与 Huginn-3.5B 的七项基准上，贪心解码平均加速约 9.9×，平均每轮提交约 16.3 个 token；加速约为同训练数据、同草稿块大小的 DFlash（约 5.3×）的 1.9 倍，LoopSpec 的 2.8 倍，核采样下平均约 7.7×。',
    whyItMatters:
      '循环模型省参数，但每个 token 要跑多圈，解码更慢。把「草稿」和「要不要继续草稿」都放进目标自己的循环深度里，让多次草稿只摊到一次全深度验证上，是 2026 循环 LLM 自投机解码的一条高信号路径；与 Floodgates 同属浅圈多词元草稿，但落点在用浅层预验证拉长每轮接受长度。',
    yearHint: '2026',
  },

  {
    id: 'refmem',
    en: 'RefMem / Refreshable Memory',
    zh: '可刷新记忆（RefMem）',
    category: '推理与效率',
    explanation:
      'Refreshable Memory（RefMem，Farid Adilazuarda、Piotr Nawrot、Edoardo M. Ponti，arXiv 2612.10052，2026-12）：Transformer 的记忆是被动保留的，键值对随上下文线性增长，主导训练与推理的峰值显存和延迟；而人脑与芯片里的记忆只有被主动刷新才得以保留。已有方法要么每一步重新评估整段记忆（难以扩展），要么不考虑未来信息就淘汰 token。RefMem 让每个键值对在每次跨过窗口边界时，按层、按头对照最新查询重新评估一次，从而把 KV Cache 变成大小自适应的循环状态；保留策略先用自蒸馏、再用任务奖励学习，并施加惩罚以保证记忆亚线性增长。同一套循环也用于训练：序列按块处理，压缩后的记忆在块间传递，而梯度仍贯穿整条序列。用 RLVR 在最长 160k token 的提示上后训练 Qwen3-4B-Thinking 时，RefMem 在六个长上下文基准上的准确率与完整记忆在统计上无显著差异，而一次性淘汰（DMS）和压缩成文本（受 MemAgent 启发）则明显更差。同时，它在 H200 上让单个训练步容纳约 3 倍上下文，在 SGLang 上可同时服务多达 6 倍请求，吞吐为 2.2 倍。',
    whyItMatters:
      '长上下文的代价不只在推理，也卡在长上下文训练本身。把 KV 记忆改成「跨过窗口边界才按最新查询重新评估」的可刷新状态，并让训练与推理共用同一套循环，是 2026 用更少加速器训练更长上下文、同时提升服务并发的一条高信号路线。',
    yearHint: '2026',
  },

  {
    id: 'authoritykv',
    en: 'AuthorityKV / Compression-Induced Authority Reversal',
    zh: '防权威反转的 KV 缓存压缩（AuthorityKV）',
    category: '推理与效率',
    explanation:
      'AuthorityKV（Xingjian Zhang，arXiv 2612.14376，2026-12，EACL 2027 主会）：KV 缓存压缩保留打分器认为最新或最显著的提示 token，淘汰其余部分。但提示并不是一串平铺的 token：系统与开发者指令必须压过用户、工具和检索文档中与之冲突的文本。论文指出压缩可能悄悄破坏这一顺序——在「压缩诱发的权威反转」（compression-induced authority reversal）中，完整缓存下遵循上级指令的模型，在缓存被压缩后转而遵循冲突的低权威指令。在三个指令微调模型、三种常用压缩器上，7,200 个未压缩时答对的决策中有 2,055 个发生反转。AuthorityKV 是一条免训练规则，可在预算不变的前提下接入任何基于打分的压缩器：受保护片段优先保留，被降级片段优先淘汰，中间部分仍由原打分器排序。仅凭编排器本来就掌握的对话角色与来源信息，就能消除 91% 的反转；配合句级注入检测器且无需标注时为 97%；有标注的片段边界时全部消除。同一规则还提升了 System-IFEval 上的系统提示遵循率，并在 LongBench 上拦截注入指令、同时把答案留在缓存里；结论在 14B 模型与两种并列打破规则下同样成立。',
    whyItMatters:
      'KV 压缩通常只按「重要不重要」取舍，忽略了提示里「谁说了算」的层级。把权威反转定义成可测量的失效模式，并用角色与来源信息决定保留优先级，是 2026 让长上下文压缩不再悄悄削弱指令层级、给提示注入留口子的一条高信号修正。',
    yearHint: '2026',
  },

  {
    id: 'single-forward-self-speculative-decoding',
    en: 'Single-Forward Self-Speculative Decoding (ZAYA1.5-8B-Diffusion)',
    zh: '单次前向自推测解码（ZAYA1.5-8B-Diffusion）',
    category: '推理与效率',
    explanation:
      '单次前向自推测解码（Single-Forward Self-Speculative Decoding，Zyphra 与 Inferact，vLLM 博客 2026-12-10；模型 ZAYA1.5-8B-Diffusion 于 2026-12-10 发布）：推测解码通常把「草稿」和「验证」拆开，要么另配一个小草稿模型（如 DFlash），要么另跑草稿头，草稿本身要占用额外的前向。Zyphra 发布的 ZAYA1.5-8B-Diffusion 是一个自推测扩散语言模型：8.8B 总参、1.3B 激活的 MoE（40 层，每层 16 个专家、每 token 激活 1 个），沿用 ZAYA1-8B 的架构与预训练检查点，之后再训练它用掩码扩散起草 token。解码时，同一套权重既用掩码扩散起草，又按自回归方式验证。每个解码步，每个请求向批次加入 24 行：8 行因果「验证行」，即最新已提交的锚点 token 加上一步的 7 个草稿；以及 16 行双向「掩码行」，构成预草稿画布。掩码行只看已验证的 token 和彼此，刻意不看本步尚未判定的草稿，这样无论验证结果如何，它们的预测都成立。验证按顺序接受草稿，并在最后一个被接受的草稿之后采样一个新 token：若有草稿被拒，它就是纠正 token；若全部通过，它就是奖励 token。由于掩码行是在不知道会接受几个草稿之前算好的，16 行覆盖了所有结果，紧跟新 token 之后的 7 行成为下一组草稿，其余丢弃。一步掩码扩散对各位置独立采样，相邻草稿可能各自合理、合在一起却不合理；为此加入一个受 DSpark 启发的小型马尔可夫草稿头，采样时按前一个 token 给每行 logits 加上秩为 256 的偏置，逐个串行采样 7 个草稿，无需再跑一遍模型。草稿经分块验证与模型自身的 LM 头对照，因此无论贪心还是采样，输出都严格服从模型原本的分布。单次前向模式平均每次前向接受 3.2 个 token；较慢的双次前向模式每步接受 5.4 个，但每次前向只合 2.7 个，自回归解码为 1 个。vLLM 在单张 GB300 上测得，单请求吞吐为自回归解码的 2.2 倍，128 并发时为 1.7 倍；GB200 上分别为 2.1 倍和 1.6 倍。在 649 个多步企业任务组成的 EnterpriseOps-Gym 上，单次前向解码在同样的 GB200 上以相同分数快 3.1 倍完成评测。并发越高，GPU 越忙，留给草稿的空闲算力越少，加速也就越小。Zyphra 自报 SWE-bench Verified 为 61.1%，16 项评测平均 49.5%，与 32B 的 Nemotron 3.5 Lightning 持平；但 SWE-bench Pro v2 为 58.3%，低于 Laguna XS 2.1 的 77.4%。权重以 Apache 2.0 开源，vLLM 通过推测配置参数把方法设为 single_forward 开启。',
    whyItMatters:
      '小模型做智能体时，解码常受限于读取权重和 KV，GPU 算力有富余，但单独的草稿模型或草稿头又带来额外的显存、调参和前向开销。把扩散画布和因果验证行放进同一次前向，并让画布覆盖所有验证结果，是 2026 让同一套权重在一次前向里同时完成验证与起草、且保持输出分布不变的一条高信号路线，也说明扩散式解码正在进入生产推理栈。',
    yearHint: '2026',
  },


  {
    id: 'loopexit',
    en: 'LoopExit',
    zh: '循环中途退出预填充（LoopExit）',
    category: '推理与效率',
    explanation:
      'LoopExit（Jiayu Qin、Shipeng Bai、Jianchao Tan 等，美团，arXiv 2612.17080，2026-12-10）：循环 Transformer 把一组共享权重的 Core 层重复执行 R 轮，在不增加参数的情况下加深计算；现代循环语言模型大多采用 Prelude–Core–Coda 三段结构，即 P 层输入 Prelude、C 层权重共享的 Core 循环 R 轮、D 层输出 Coda。问题在于预填充阶段，所有提示 token 都要走完每一轮和每一层 Coda，预填充 FLOPs 和需要持久保存的 KV 缓存都随 R 线性增长，成为长上下文、高并发服务中首 token 延迟（TTFT）和显存容量的主要负担。已有做法要么共享 KV 但不加速预填充，要么把模型改写成两段式因果编码器–解码器，而不是保留标准的三段结构。LoopExit 不改三段主干、不加参数：预填充在中途退出，解码仍跑满 R 轮。预填充时，只有最后 w 个提示 token 进入剩下的 Core 轮次，它们同时注意每一层共享的中点 KV 和一个宽度为 w 的局部窗口；Coda 层与 Prelude 层按逆序配对，只处理最后一个提示位置，并且不存 KV 缓存；预填充只需重放与局部窗口等长的尾部后缀。这样预填充计算和持久 KV 缓存都减少约一半（论文给出 48.6%）。在 144M–770M、循环 8 轮的稠密模型上，LoopExit 的解码困惑度比标准循环低 1.1%–1.4%，并可用相当于 2%–10% 额外 token 的继续预训练改造已有检查点。在从头预训练的 51B KDA（3.2B 激活）和 69B MLA（4.4B 激活）循环 MoE 上，相对非循环基线，四项基准平均分别提高 2.78 和 1.33 分，同时接近标准循环。端到端 GPU 测试中，128K 上下文的 TTFT 加速 1.92–1.98 倍，解码速度接近持平，固定显存下吞吐更高；分析还表明中途退出点在不同循环深度下都成立，长上下文下也只需固定宽度的局部窗口。',
    whyItMatters:
      '循环深度模型用重复计算换取有效深度，但预填充要把每个提示 token 重复算 R 遍，长上下文下首 token 延迟和 KV 占用随之成倍上升。让预填充在中点退出、只让末尾少量 token 走完后续轮次，同时保留完整的解码循环，是 2026 在不改三段主干、不加参数的前提下，把循环模型预填充成本和持久 KV 近乎减半的一条高信号路线。',
    yearHint: '2026',
  },

  {
    id: 'piedpiperkv',
    en: 'PiedPiperKV / Healing-Based Cross-Layer KV Compression',
    zh: '愈合式跨层 KV 压缩（PiedPiperKV）',
    category: '推理与效率',
    explanation:
      'PiedPiperKV（论文题为 Healing Unlocks Deep Cross-Layer KV Cache Compression；Denys Ruban、Sukhbinder Singh、Román Orús，Multiverse Computing，arXiv 2612.15818，2026-12-09）：KV 缓存让自回归模型不必重算上下文，但它随序列长度线性增长，GPU 显存因此成为瓶颈。已有压缩手段包括 token 淘汰、量化、分页，以及低秩和跨层共享；其中跨层共享紧凑表示的方法，在不做 token 淘汰的情况下，此前公开结果只到约 20 倍压缩。PiedPiperKV 为每 16 个连续层的每个 token 只存一个紧凑潜向量：轻量的线性编码器和解码器把这一块各层的键和值映射到共享潜空间，推理时再按需重建各层，完整缓存从不落地；潜向量再按 8、4 或 2 比特量化存储。这些映射对每个模型离线训练一次，论文借用剪枝或删层后修复模型的短再训练，把这一步称为 healing（愈合）：冻结模型权重，让模型分别读取精确缓存和由潜向量重建的缓存，蒸馏两者的输出 logits 与各层隐状态，只训练编码器和解码器；每个模型只需 10 分钟到 2 个 GPU 小时，之后对所有输入固定不变。通过线性映射跨层共享潜变量这一核心组件来自 BellowsKV，但 BellowsKV 最初没有 healing，且只在 2 到 4 层之间共享。在 LongBench 上，三个模型在 27 倍压缩时平均保留 97.7% 的分数，47 倍时保留 96.9%；Llama-3.1-8B 和 Mistral-7B 在 47 倍时保留的分数不低于此前最强方法在 20 倍时的报告，Qwen2.5-7B 配合更长的 healing 配方在 27 倍时做到这一点。加上一种廉价的逐上下文修正（按层记录重建值的平均偏差并补回）后，长上下文模型在一百万和二百万 token 的检索问题上没有可测损失。代价是生成比原缓存慢 1.6 到 2.3 倍，压缩达到 30 倍以上时多文档检索会掉 3 到 14 分。',
    whyItMatters:
      '长上下文和智能体服务里，KV 缓存往往先于算力耗尽显存，而跨层共享此前只能做到约 20 倍压缩。把共享范围扩大到 16 层一块，再用冻结权重、蒸馏精确缓存输出的离线愈合来训练映射，是 2026 把无损级别的跨层 KV 压缩推进到 27–47 倍的一条高信号路线，代价是解码变慢。',
    yearHint: '2026',
  },



  {
    id: 'portal',
    en: 'PORTAL / Token-Level Visibility Control for Prefix Caching',
    zh: '令牌级可见性控制前缀缓存（PORTAL）',
    category: '基础设施与部署',
    explanation:
      'PORTAL（论文题为 Just Redefine the Portal；Ruoling Qi、Yirui Liu、Xuaner Wu、Zimo Zhang、Yuxin Jin、Jiawei Shao、Yin Chen，上海交通大学与中国电信人工智能研究院 TeleAI，arXiv 2612.19499，2026-12-11，12-15 公布）：多轮 LLM 智能体既靠上下文管理保持提示简洁，也靠前缀缓存复用 KV 缓存。但修改历史提示会打断前缀匹配并触发重算，于是壳层（harness）被迫采用感知前缀的启发式：例如推迟到长度阈值才一次性裁剪（Anthropic 的 clear_at_least、OpenHands、Gemini CLI），或只编辑新追加的输出（Headroom）。这带来两个代价：过时或无关内容留在提示里，干扰注意力并降低推理质量；推理引擎还要存储并关注更长的 KV 缓存。作者的出发点是重新定义智能体壳层与推理系统之间的门户，即服务接口。PORTAL 引入一个无状态的令牌级可见性控制原语：壳层发送未改动的提示，外加一串逐 token 的二进制可见性序列和一个开关指示；引擎按未改动的提示匹配前缀以保留 KV 复用，再只在可见 token 上做可见性掩码的稀疏注意力。上下文管理器只需切换可见性位而不改提示文本，例如在同一条工具输出里保留关键诊断、隐藏冗长日志。由于复用的后缀 KV 保留原有表示和位置，而不是掩码后重算，可见性控制是一种不同于文本裁剪的原语，而非其逐位等价物。系统层面，PORTAL 与共享的双色基数树协同设计，使其能与裁剪、恢复、压缩等会修改提示的原语共存，而不会出现静默缓存污染：若朴素地按前缀匹配，后一轮的裁剪请求可能误用在前一轮隐藏了某段内容时算出的后缀 KV。它还引入按 KV 池划分作用域的 view_req_to_token 表，使分页 KV 存储和令牌级可见性掩码注意力能兼容 FlashAttention-3 与 CUDA Graph 执行，无需复制 KV、定制核，也不拖慢解码；并把 GPU 显存中的 KV 淘汰与基数树节点删除解耦，使显存占用主要随可见上下文而非完整历史增长，同时不切断前缀路径。在 SGLang 中沿用既有上下文策略、在四个模型和真实多轮服务轨迹上评测：PORTAL 维持约 98% 的缓存命中率，任务通过率相当或更高；未缓存预填充 token 在 SWE-bench Verified 上减少 63.3%–86.0%，在 τ2-bench 和 AppWorld 上减少为原来的 1/1.71–1/3.45；在线服务相对重新预填充端到端加速 1.60–2.45 倍，相对 AKV 为 1.62–18.12 倍，单请求解码 TPOT 开销低于 0.6%。',
    whyItMatters:
      '智能体上下文管理长期被前缀缓存牵制：想删掉无关历史，就得付出重算代价。把「删改文本」换成「标记可见性」，让壳层按语义取舍上下文、引擎照常复用缓存，是 2026 解开智能体上下文编辑与 KV 复用之间冲突的一条高信号服务接口路线。',
    yearHint: '2026',
  },

  {
    id: 'eidolon',
    en: 'Eidolon / Speculative Action Execution for OS Agents',
    zh: '操作系统智能体推测动作执行（Eidolon）',
    category: '基础设施与部署',
    explanation:
      'Eidolon（Zerui Wang、Qinghao Hu、Hanjing Wang、Haoran Xu、Xingcheng Zhang、Dahua Lin、Rong Chen 等，上海交通大学、MIT、上海人工智能实验室等，arXiv 2612.21689，2026-12-14）：操作系统智能体（即计算机操作智能体）通过视觉语言模型驱动桌面应用，每一步策略处理最近若干截图，生成数百到数千个思考 token，再输出 click(x,y) 这类结构化动作；桌面执行动作并在等待界面稳定后返回下一张截图。在 40 个 OSWorld 任务、五个开源权重 VLM 上，完成一个任务平均需 1.7–3.1 分钟，每步 5.8–7.6 秒，其中策略生成 3.0–4.8 秒且以思考 token 为主，桌面执行约 2.8 秒、占 37%–49%。推理优化只加速策略生成，跨任务交错只提高吞吐，单步内部策略生成与桌面执行仍严格串行。作者的观察是：尽管思考 token 占主导，下一步 GUI 动作往往在思考完成前就能由当前截图和历史确定。Eidolon 据此把推测动作执行与策略思考重叠，由两部分协同设计。其一是 DraftCore：在冻结的策略权重上挂接激活式 LoRA（aLoRA）草稿器，适配器只从 <spec_action> 标记起生效，因此之前的前缀 KV 与策略完全一致，可原地共享；草稿请求与策略请求在同一次前向中批处理，草稿开销很小。该草稿器在未见任务上准确率 61.5%，重复任务池上 81.0%。其二是 MirrorDesk：未经验证的 GUI 动作会原地修改桌面状态、无法直接回滚，MirrorDesk 引入操作系统原语 dfork（桌面 fork），在同一个客户机内核中通过写时复制只复制桌面进程及其相关状态，并用按分支的命名空间、共享内存和文件版本隔离推测执行的影响；它提供 dfork、execute、promote、discard 四个原语，并在 gVisor 的用户态客户机内核中实现。流程是：策略仍在生成思考 token 时，草稿器提前给出候选动作，MirrorDesk 从源桌面分叉出隔离的桌面分支执行它；策略给出动作后，动作匹配器按 EAGLE 的方式做无损接受，贪心解码下对解析后的动作精确匹配，随机解码下做推测采样，从而保持策略分布。命中时原地提升匹配分支为新的源桌面，异步丢弃兄弟分支，并用该分支截图进入下一步；未命中时丢弃推测分支，在源桌面上直接执行策略动作。在 SGLang 与 gVisor 上、三种稠密和 MoE 策略的 OSWorld 评测中，Eidolon 在 Qwen3.8-27B、Qwen3.5-122B 和 DeepSeek-V4 Flash 上的平均单步加速分别为 1.28、1.24 和 1.23 倍，Writer 领域最高 1.44 倍，达到零开销重叠理论上界的 89%–93%，任务成功率与 SGLang 持平；Qwen3.5-122B 的中位单步延迟从 5.16 秒降到 3.71 秒。MirrorDesk 分叉桌面只需 62 毫秒，比已有沙箱克隆快 8.8–48.2 倍。',
    whyItMatters:
      '计算机操作智能体的延迟有相当一部分花在桌面执行和界面稳定等待上，而这与模型思考是串行的。用共享权重与前缀 KV 的草稿器提前猜出动作，再用桌面级写时复制分叉隔离推测执行，是 2026 把投机执行从 token 扩展到 GUI 动作、在不改变策略分布的前提下压缩单步延迟的一条高信号系统路线。',
    yearHint: '2026',
  },


  {
    id: 'solospec',
    en: 'SoloSpec / LoRA Self-Speculation with a Diffusion Drafter',
    zh: 'LoRA 自推测扩散草稿（SoloSpec）',
    category: '推理与效率',
    explanation:
      'SoloSpec（NVIDIA，核心贡献者 Pavlo Molchanov、Ali Taghibakhshi、Gongfan Fang、Yonggan Fu、Shih-Yang Liu、Jindong Jiang 等，arXiv 2612.23239，2026-12-14）：小批量自回归解码受内存带宽限制，推测解码用草稿器提出多个 token、由目标模型一次前向并行验证。常见草稿器如 MTP 头、Medusa、EAGLE、DFlash、DSpark 都是额外模块，会给服务栈增加权重和核函数，常常还要单独的 KV 缓存，长提示上的接受率也可能有限。SoloSpec 让冻结的自回归模型充当自己的草稿器：只在注意力投影（混合模型还包括循环层投影）上训练 LoRA，专家、路由器、MLP、嵌入和 LM 头都不变。打开 LoRA 并在草稿块内使用双向注意力时，模型一次前向并行起草一个块，训练目标是复现冻结模型的因果预测；关闭 LoRA 后，同一套权重按因果方式验证这个块，因此提交的 token 严格服从目标模型原有的输出分布。两次前向共享基座权重、前缀 KV 缓存和循环状态：草稿前向把块内的键和值写入随后会被验证前向覆盖的缓存槽位，不需要单独的草稿缓存；混合模型上它也不改动已提交的循环状态。部署时适配器可在运行时施加，或合并进第二份投影副本按前向切换，实际服务的适配器为 92M–402M 参数，比已发布的外部草稿器最多少 19 倍参数。在此基础上，预测携带（prediction carry）把上一块中被拒后缀位置上验证器给出的软分布按已提交 token 数平移，用来初始化下一块草稿，使已有草稿器丢弃的被拒后缀得到复用，接受长度提高 2%–4%；树验证对每个位置的 top-K 候选做最佳优先展开，用祖先掩码一次验证整棵树，接受长度提高 3%–17%；LiteTree 是一个 3.5M–8.7M 参数的可学习 2-gram 树头，按父 token 重新排序草稿候选，在五个目标上把解码速度再提高 2%–11%，128K 智能体提示上提高 5%–12%。训练目标直接最大化期望接受长度，比 TV 损失再提高 3%。由于只有验证必须精确，草稿前向可以采用有损计算：更低精度权重（快 5%–12%）、块内共享专家路由（快 13%–17%）、稀疏注意力（128K 上快 8%–35%）。单次前向变体用专门训练的适配器，在同一次前向里用关闭 LoRA 的行因果验证当前提议、用打开 LoRA 的行重新起草下一块，比两次前向最多快 43%。在稠密、MoE、混合、循环和扩散训练的七个目标模型（最大 35B）和三种 GPU 上，SoloSpec 每次验证接受的 token 数是最快已发布草稿器的 1.3–2.3 倍；批量为一时，最多比自回归解码快 3.7 倍、比 DFlash 快 1.5 倍，并分别比同期自草稿方法 Clover 和 Uno 快 1.29 倍和 1.32 倍。',
    whyItMatters:
      '让模型自己起草，此前要么像 TiDAR、Nemotron-Labs-Diffusion 那样依赖扩散式联合预训练，要么额外挂一个草稿模型及其缓存。只训练一个 LoRA，就能把任何现成的自回归模型切换成双向扩散草稿器，再用同一权重做无损因果验证，是 2026 把自推测解码推广到普通预训练模型、同时省掉第二套模型和草稿 KV 缓存的一条高信号推理路线。',
    yearHint: '2026',
  },

  {
    id: 'spillkv',
    en: 'SpillKV / Four-Tier Recoverable-Forgetting Memory',
    zh: '四层可恢复遗忘记忆（SpillKV）',
    category: '推理与效率',
    explanation:
      'SpillKV（Yingming Mao、Siyuan Feng，西安交通大学、上海创智学院，arXiv 2612.24831，2026-12-15）：常规 KV 缓存的 GPU 显存随上下文长度 T 线性增长；Jamba、Qwen3.5/3.6 等混合模型虽把大部分层换成固定大小的循环层，剩下的注意力层仍线性增长，4M token 时仅 KV 缓存就需要 Qwen3.5-9B 的 128 GiB 和 Qwen3.6-35B-A3B 的 80 GiB，而 RoPE 与 YaRN 等频率缩放方法在远超预训练长度后会退化。SpillKV 的原则是「信息可恢复时，遗忘是负担得起的」：按功能把记忆分成四层，全部从已预训练的混合模型权重改造而来。GPU 显存上的三层是常数大小：L0 是最近 W=256 个 token 的滑动工作窗口，外加一小段提示汇点，保证系统指令和工具描述不被淘汰；L1 是 GDN 等循环层的固定大小联想状态，压缩更早的上下文；L2 是有界的「牺牲缓存」，逐字保留被选中的重要片段。token 滑出 L0 时按 8 个 token 一页分组，由一个 469–731 KB 的共享页路由器决定哪些页留在 L2；路由器读取进入第 1 块 GQA 层的隐状态，并结合该块 GDN 写入门与衰减的 12 个聚合统计，用 7 页卷积给每页打分，同一张页表统管其上所有 GQA 层。预算 768 个槽位时，标准提示下 L2 可放 63 页（504 个 token）。为避免位置外推失真，SpillKV 把 StreamingLLM 存储未旋转键、再映射到紧凑缓存位置的做法推广到不连续但按时间排序的 L2 页：保留页之间原本相隔上百万 token 也在缓存中相邻，注意力始终只在短的原生相对距离内计算。第四层 L3 把完整输入记录镜像为宿主机上的只读文本文件，每百万 token 约 4–8 MB，比 9B 模型 32 GiB 的完整 KV 小约 4000–8000 倍。查询时模型会看到一条简短的白盒状态说明，包括流长度、文件大小和两个由路由器自身 logits 算出的 L2 饱和度读数，并可在推理过程中用标准 Unix/Python 命令搜索 L3；检索到的片段作为新输入追加进来（L3 → L0 → L1），在 L0 中获得完整注意力，并在正常前向中更新 L1，无需重算此前的 KV。为教会模型判断自己记住了什么、什么已经淡化或溢出，作者用组归一化策略优化训练一个轻量策略 LoRA（秩 16）：GDN 权重、L2 路由器和 MoE 路由专家保持冻结，策略适配器在上下文预填充时关闭、只在预填充后的推理与搜索决策时启用，并在 8K–13K 的短上下文高溢出样本上训练。预填充时每个请求的 GPU 占用为 73.5–76.9 MiB，9B 解码上限下总 GPU 状态不超过 162 MiB，始终对 T 为 O(1)。在 Qwen3.5-9B 与 Qwen3.6-35B-A3B 上，五项基准平均分与原模型相当；9B 在平坦的 GPU 显存下对成对 4M 召回达到边界精确 8/9（严格 5/9），而 16 倍 YaRN 只有 1/9，并能随事实数量在 1 到 10000 之间自适应地在直接作答与查找之间切换；35B-A3B 在 LongMemEval 上相对匹配的滑窗智能体从 20.5 提升到 45.3。',
    whyItMatters:
      '长上下文和长程智能体的瓶颈往往是「什么都不能忘」带来的线性 KV 显存。把 GPU 内的记忆限制为常数大小的近窗、循环摘要和精选逐字片段，把完整记录放到廉价的宿主文本里，再训练模型根据自身缓存状态决定直接作答还是回去搜索重读，是 2026 让混合模型以 O(1) GPU 显存处理百万级乃至 4M token 上下文、并保持遗忘可恢复的一条高信号记忆架构路线。',
    yearHint: '2026',
  },



  {
    id: 'online-context-distillation',
    en: 'OCD / Online Context Distillation',
    zh: '在线上下文蒸馏（OCD）',
    category: '推理与效率',
    explanation:
      'Online Context Distillation（在线上下文蒸馏；Jesper Derehag，arXiv 2612.26372，2026-12-16）：常规上下文蒸馏需要独立的离线训练流水线来把长文档压缩进 LoRA 等适配器，再额外做生命周期管理与上线部署。OCD 提出在正常推理服务（inference serving）的同时在线学习 LoRA 适配器：初始阶段仍将文档保留在上下文中响应查询；每当请求到达时，在注意力计算中掩蔽（mask）这些文档 token，并以块级残差（block-wise residual）作为岭回归（ridge regression）的目标，通过融合算子（fused kernel）在单次前向传播内同步完成带文档的正常推理与适配器直更新，从而几乎不需要额外训练基础设施，并把显存与算力开销压到最低。在 Mistral-7B 的 3 项分类任务上，仅凭 10% 无文档前向即可达到 81.6% 准确率（文档全在上下文时为 81.9%）；训练阶段融合算子相对纯 vLLM 推理仅增加约 4% 计算开销，约 50 次请求后即可接近收敛并将文档从上下文彻底移除，改由 LoRA 适配器直接服务。切换后，相比静态 KV Cache 缓存文档可降低 26.6%–46.9% 成本，在更贴近生产的缓存命中场景下可降本 75.5%–90%，切换后 3 次请求即可收回训练开销；显存占用方面，该 LoRA 适配器仅需约 80 MiB VRAM，而 8K token 文档的 KV Cache 约占 1 GiB。',
    whyItMatters:
      '把「上下文蒸馏」从离线训练流水线搬进在线推理的单次前向里，让高频复用的长文档或系统指令在服务数十次请求后自动沉淀为轻量 LoRA 权重，直接把 1 GiB 级 KV 缓存压成几十 MiB 适配器并显著降低长期服务成本。',
    yearHint: '2026',
  },



  {
    id: 'espa',
    en: 'ESPA / LUMI',
    zh: '端侧万亿参数助手推理栈（ESPA / LUMI）',
    category: '推理与效率',
    explanation:
      'ESPA（Efficient and Secure Personal Assistant；Zhixuan Liu、Ziyue Xu、Yixing Zhang、Zhen Dong 等，arXiv 2612.29160，2026-12-17）：面向消费级笔记本与手机的端侧万亿参数个人助手系统与推理栈。其核心洞察在于：不再局限于传统推理分配的固定显存，而是通过输入 token 分块与跨全层级存储（GPU 显存、主机内存、闪存）分布模型权重，并把数据搬运与计算重叠、主动预测缓存复用模式，从而在本地设备上突破显存墙运行前沿大模型。ESPA 围绕三项互补技术构建全栈协同优化：其一是 LUMI 分层专家缓存引擎，支持超出设备原生内存容量的模型执行比特精确（bit-exact）推理；其二是日志结构上下文（Log-Structured Context），通过增量缓存复用消除多轮交互中的冗余上下文重算；其三是 FusedSearch，将多轮信息检索合并为单次有界操作以压低上下文开销与数据搬运；同时通过沙箱化执行保障用户授权的个人隐私数据访问。实测中，ESPA 可在配备 24 GB GPU 的笔记本上运行 1.6T 参数模型、在 12 GB 内存手机上运行 748B 参数模型，所支持模型规模分别为既有本地系统的 2.1 倍与 16 倍；解码速度较 oMLX 最高提升 15 倍，后续轮次首字延迟（TTFT）从 3 秒降至 0.1 秒以内，返回给模型的检索文本量减少 6.3 倍。',
    whyItMatters:
      '把万亿级稀疏 MoE 模型的分层专家缓存（LUMI）、增量日志式上下文复用与有界检索整合进同一套端侧推理栈，证明消费级设备也能在隐私不出端的前提下运行超大规模前沿模型。',
    yearHint: '2026',
  },

  // ── RAG与记忆 ─────────────────────────────────────────
  {
    id: 'rag',
    en: 'RAG',
    zh: '检索增强生成',
    category: 'RAG与记忆',
    explanation:
      'Retrieval-Augmented Generation：先从外部知识库检索相关片段，再一并喂给模型生成回答，以降低幻觉并接入私有/时效数据。',
    whyItMatters:
      '企业落地 LLM 最常见的架构模式；决定了「模型知识」与「业务知识」如何协同。',
  },
  {
    id: 'agentic-rag',
    en: 'Agentic RAG',
    zh: '智能体式检索增强',
    category: 'RAG与记忆',
    explanation:
      '相对一次性「检索→拼接→生成」的静态 RAG，让模型在多步推理中自主决定何时检索、用何种检索信号（语义/关键词等）、以及上下文粒度（句子级证据 vs 扩段阅读），并可经 RL/过程监督优化检索动作本身（如 GRASP、RAG-Gym / Re²Search++ 等路线）。',
    whyItMatters:
      '2025–2026 信息检索 Agent 与 Deep Research 产品把检索从管道步骤升格为可学习策略；近期 Adobe GRASP（粒度感知检索策略）与 Nature 侧 RAG-Gym 过程监督等工作，强化了「监督检索过程而非只盯最终答案」的共识。',
    yearHint: '2025–2026',
  },
  {
    id: 'graphrag',
    en: 'GraphRAG',
    zh: '图谱增强检索',
    category: 'RAG与记忆',
    explanation:
      '在文档之上构建实体关系图谱，支持多跳推理与社区摘要，改善传统向量检索对全局结构问题的乏力。',
    whyItMatters:
      '把 RAG 从「找相似段落」推进到「理解知识结构」，适合复杂调研与知识密集型问答。',
    yearHint: '2024+',
  },
  {
    id: 'embedding',
    en: 'Embedding Model',
    zh: '向量嵌入模型',
    category: 'RAG与记忆',
    explanation:
      '把文本（或图文）映射到稠密向量空间，使语义相近的内容在距离上靠近，是向量检索的基础。',
    whyItMatters:
      'RAG 质量的天花板很大程度由嵌入模型与分块策略决定，而非仅由生成模型决定。',
  },
  {
    id: 'vector-db',
    en: 'Vector Database',
    zh: '向量数据库',
    category: 'RAG与记忆',
    explanation:
      '专为高维向量近似最近邻搜索设计的存储与索引系统，支持过滤、混合检索与大规模召回。',
    whyItMatters:
      'RAG 与语义搜索的生产基础设施；选型影响延迟、召回率与运维成本。',
  },
  {
    id: 'long-context',
    en: 'Long Context',
    zh: '长上下文',
    category: 'RAG与记忆',
    explanation:
      '把可处理上下文窗口扩展到数十万甚至百万 token，使「把资料直接塞进提示」成为部分场景下 RAG 的替代或补充。',
    whyItMatters:
      '改变了应用架构选择：何时用检索、何时用全量上下文、何时两者混合。',
  },
  {
    id: 'memory-agent',
    en: 'Agent Memory',
    zh: 'Agent 记忆系统',
    category: 'RAG与记忆',
    explanation:
      '为 Agent 设计的短期工作记忆与长期持久记忆（摘要、向量库、结构化档案），使其跨会话保持一致性与个性化。MemRSI 则让记忆管理器在策略饱和后，递归改写自己的训练壳层（尤其是信用分配），把记忆质量的提升从「再训一轮」变成可验证的自改进环。',
    whyItMatters:
      '没有可靠记忆，Agent 很难从「单次工具调用」进化为「可持续助手」。',
  },

  {
    id: 'wikitrace',
    en: 'WikiTrace / Evidence-Linked Memory',
    zh: '证据链接记忆（WikiTrace）',
    category: 'RAG与记忆',
    explanation:
      'WikiTrace：一种证据链接记忆（evidence-linked memory）。外部记忆常把过去轨迹蒸馏成简短教训供新任务复用，但教训往往只带成败标签、不附原轨迹，智能体无法核验，从而出现「记忆诱发退化」（memory-induced degradation）——加上记忆后反而做砸原本能独立做对的题。WikiTrace 把每条洞察同时链接到「该轨迹为何成败」的摘要以及原始轨迹；新任务上先从全部洞察出发，一旦某条缺少行动细节、与其他洞察冲突、或来自失败任务，就沿链接用终端工具下钻，补全细节或在行动前修正洞察。在五个智能体基准上持续优于既有记忆方法以及「只给同样洞察、不给证据链」的对照，并降低记忆诱发退化（arXiv 2611.14320）。',
    whyItMatters:
      '记忆不是越多越好：平均准确率会掩盖「记住了错误教训」。把教训绑回可核查证据，是 2026 把 Agent 记忆从「摘要仓库」推进到「可追溯、可纠错经验」的关键一步。',
    yearHint: '2026',
  },

  {
    id: 'mirix-2',
    en: 'MIRIX-2.0',
    zh: '多智能体溯源记忆系统（MIRIX-2.0）',
    category: 'RAG与记忆',
    explanation:
      'MIRIX-2.0：一套无需微调、可对接开闭源模型的多智能体记忆系统。六个分型记忆 Agent 把完整记录写入向量库作为系统真源；溯源超图用引用这些行的 n 元框架索引情景与语义记忆。检索走确定性查询计划与显式证据预算，使单次问题检视的证据量不随历史膨胀。AutoDream 在写入路径之外合并重复语义锚点，并把任务会话蒸馏成技能，且不改写任何已存记录。关闭 AutoDream 时，在单跳/多跳文档问答上相对 HyperMem 分别高约 31.0 与 22.0 分，且五份计时基准均更快。LoCoMo 91.4%、LongMemEval-S 72.6%（领先次强基线 14.3 分）；作为程序记忆，在 ALFWorld、WebShop 上为相比方法中最高平均成功率，MetaClaw-Bench 49.2% 对 MetaClaw 技能库的 44.0%（arXiv 2611.12068）。',
    whyItMatters:
      '长期记忆要在「记得住细节」「可部署、可追溯」和「历史变长时仍便宜」之间同时成立。把完整记录与可预算的溯源索引分开，并把巩固移出写入路径，是 2026 把 Agent 记忆做成可上线系统而非一次性摘要仓库的一条高信号方案。',
    yearHint: '2026',
  },

  {
    id: 'memfolder',
    en: 'MemFolder',
    zh: '结构引导的记忆折叠',
    category: 'RAG与记忆',
    explanation:
      'MemFolder（2026-11）：面向长期 Agent 记忆的结构引导折叠框架，依次压低记录条数与取回上下文长度。RecordFolder 先把实体指称对齐，再按语义、实体亲和与时间链条合并相容记录，选出互补锚点、减少检索单元；ContextFolder 再把同一组记录编码成更紧凑的文本，并用核验反馈在关键事实丢失时回改编码。二者共享记忆分组，用跨记录结构同时指导合并与压缩。基于 Mem0，RecordFolder 在 LoCoMo、PersonaMem、LongMemEval 上以约一半记录保留原平均表现的 99.0%，比最强基线的保持率高 1.9 个百分点；与 ContextFolder 组合后，既有压缩方法还可进一步缩短写出记录并保住大部分表现（arXiv 2611.26427）。',
    whyItMatters:
      '持久助手的记忆成本正在变成瓶颈：记录一多检索变贵，取回一长 prefill 与解码也变贵。先按结构折叠、再核验后压缩，是 2026 在几乎不丢证据的前提下给 Mem0 类记忆栈减负的一条可落地路径。',
    yearHint: '2026',
  },

  {
    id: 'grepmem',
    en: 'GrepMem',
    zh: '无损 grep 记忆（GrepMem）',
    category: 'RAG与记忆',
    explanation:
      'GrepMem（2026-11）：面向长程 LLM Agent 的无损、无索引记忆。工作上下文接近上限时仍可摘要压缩以便继续推理，但完整交互（消息、工具调用、输出与摘要）写入一份只追加的纯文本日志，需要细节时由智能体按需调用 grep_history，用正则在日志里检索，无需嵌入、向量索引、记忆抽取或额外模型。作者用强化学习在五种上下文管理策略下训练 Qwen3.5-9B，并在多问研究会话、长流回忆与轨迹问答等五类任务上评估：ContextBench 准确率约 95–97%，有损基线最高约 21%；在 BCP-Multi 上比 SUPO 摘要高约 8.8 个百分点，并随输入流变长仍留在准确率–token 成本的帕累托前沿（arXiv 2611.25123）。',
    whyItMatters:
      '记忆系统常在「还不知道未来要什么」时就决定丢掉什么。把完整日志留给 grep、把工作上下文留给摘要，是 2026 给复杂记忆框架提供的一条廉价、无损基线——也更接近编程 Agent 已在用的文件搜索习惯。',
    yearHint: '2026',
  },

  {
    id: 'memryoshka',
    en: 'Memryoshka',
    zh: '套娃式自适应精度视频记忆（Memryoshka）',
    category: 'RAG与记忆',
    explanation:
      'Memryoshka（2026-11）：面向流式视觉语言模型的免训练、自适应精度视频记忆（arXiv 2611.35456）。既有流式 VLM 记忆多在固定精度下选择、合并或丢弃视觉证据；作者观察到视觉 token 沿特征维高度可压缩、对下游精度损失很小，因此在固定存储预算下，保留更宽的时间覆盖、降低精度，往往优于只留下少量高精度观察。Memryoshka 把视觉 token 存成可渐进解码的嵌套比特流（更长前缀恢复更细细节），并用统一的「每比特定价」在帧、token 与精度之间分配存储；内存将满时只需截短或删除已存编码，不必回访或重编码过去帧。查询时用 CLIP 风格检索，按问题取出相关证据。在长视频与流式基准上，仅用约 7.2 MB 存储即可达到无上限全精度记忆的平均精度，约为存储一小时全精度视觉 token 的千分之一，并明显优于既有视觉记忆基线。代码已开源。',
    whyItMatters:
      '流式多模态助手的记忆预算是硬约束：丢帧会忘，保高精度又装不下。按同一比特价格同时调节覆盖面与精度，是 2026 给长视频 VLM 提供可检索、免训练长期视觉记忆的一条高信号路径。',
    yearHint: '2026',
  },

  // ── Agent与工具 ───────────────────────────────────────
  {
    id: 'react-agent',
    en: 'ReAct',
    zh: '推理–行动循环',
    category: 'Agent与工具',
    explanation:
      'Reasoning + Acting：让模型交替生成思考轨迹与工具调用，根据观察结果再规划下一步，形成可审计的决策循环。',
    whyItMatters:
      '奠定了工具调用 Agent 的基本交互范式，影响了后续几乎所有 Agent 框架的设计。',
  },
  {
    id: 'tool-calling',
    en: 'Tool Calling / Function Calling',
    zh: '工具调用',
    category: 'Agent与工具',
    explanation:
      '模型按约定 schema 输出函数名与参数，由运行时执行真实 API/代码后再把结果回注上下文，实现与外部世界的接口。',
    whyItMatters:
      '把 LLM 从「只会聊天」变成「能办事」的关键能力，是 Agent 产品化的前提。',
  },

  {
    id: 'coca-cola',
    en: 'Coca-Cola (Latent Context Compression)',
    zh: '连续潜在上下文压缩',
    category: 'Agent与工具',
    explanation:
      'Coca-Cola（Context Compression via Continuous Latent Tokens）：挑战「工具观察必须以明文 token 回注上下文」的默认假设。在任务指令与当前步推理轨迹条件下，用轻量编码器把冗长嘈杂的工具输出压成少量潜在 token，经潜在适配器映射进目标 Agent 的输入嵌入空间；Action-Preserving Training 对齐压缩前后 Agent 的下一步动作分布，使潜在表示保留决策充分信息而非重建原文。网页搜索 Agent 在四套 QA 与两族模型上，总 token 消耗降约 70%–89%、端到端耗时降约 24%–56%，且答案质量不降反升（arXiv 2611.06500）。',
    whyItMatters:
      'Agent 多步工具环的瓶颈常是观察噪声与上下文膨胀；把工具结果改成「动作充分」的连续潜在表示，是相对文本摘要/剪枝的压缩上限突破，直接影响长程 Agent 的成本与注意力质量。',
    yearHint: '2026',
  },

  {
    id: 'mcp',
    en: 'MCP',
    zh: '模型上下文协议',
    category: 'Agent与工具',
    explanation:
      'Model Context Protocol：一种开放协议，标准化 AI 应用如何连接工具、数据源与上下文资源，降低「每个应用各写一套插件」的碎片化。',
    whyItMatters:
      '推动工具生态从专有插件走向可互换的标准接口，是 2025–2026 Agent 基建的热词。',
    yearHint: '2024–2026',
  },
  {
    id: 'computer-use',
    en: 'Computer-Use Agent',
    zh: '计算机操作 Agent',
    category: 'Agent与工具',
    explanation:
      '能看屏幕、控制鼠标键盘或 DOM，在真实桌面/浏览器中完成多步任务的 Agent。把 GUI 本身当作「通用工具接口」。现有实现多以离散截图感知；NightWatch 等持续感知框架指出，VLM 推理延迟会使屏幕状态在动作落地前过期，需要独立的轻量监视器来同步动态界面。另一类失败是：在几乎每步都会生效的人类演示上做模仿学习后，策略常按任务先验给出「看起来合理」的动作，却未真正阅读当前屏幕；Grounded Policy Learning（GPL，arXiv 2612.04357）用反事实截图/描述对奖励屏幕一致的动作，并引入 CUASense 的屏幕敏感度指标来度量这一点。OS-Omni（arXiv 2611.34232，2026-11）提供跨 Windows / Ubuntu / macOS / iOS / Android / Web 的长程工作流在线基准（v1 共 300 题：每平台 48 题，另加 12 道桌面–Android 跨端工作流）；当时最强评测 Agent（Claude Opus 5.5）平均成功率 68.5%，仍低于人类的 77.3%，差距在 iOS 与 macOS 上超过 25 分。',
    whyItMatters:
      '绕过「没有 API 就无法自动化」的限制，代表 Agent 能力边界的一次显著外扩。感知是否及时、动作是否真正接地到当前屏幕，已与「看懂界面」同样成为落地瓶颈。',
    yearHint: '2024–2026',
  },
  {
    id: 'nightwatch',
    en: 'NightWatch',
    zh: 'NightWatch 持续感知守护',
    category: 'Agent与工具',
    explanation:
      'NightWatch（arXiv 2611.28947，2026-11）：为计算机操作 Agent 提供即插即用的持续感知框架，不必改原 Agent 的模型、提示或动作空间。现有 VLM 智能体以离散截图感知环境，推理延迟会使观察在动作落地前过期。NightWatch 接入 0.8B 的 System-1 监视模型 NightWatch-0.8B，对界面做流式监控，并用固定问题库在一次编码后给出概率（而非生成文本），由规则完成三类干预：推理中途界面剧变则中断并按新状态重启（Interrupt）；动作发出前目标失效则作废（Void）；动作后不再死等固定时延，而是在界面安定后唤醒（Wake）。在 OSWorld-Verified 上，非推理墙钟时间下降约 33%、浪费时间下降约 53%，任务成功率基本持平；在动态网页基准 DynaCU-Bench 上，成功率由 39.5% 升至 44.2%，并优于同等截图输入的被动监视基线。已发布模型与代码。',
    whyItMatters:
      '计算机操作 Agent 的上限往往不只是「看懂屏幕」，而是感知是否及时。用轻量 System-1 监视器补上慢推理留下的感知—动作缺口，是 2026 把桌面/网页智能体从「回合式截图」推进到持续环境觉察的一条可落地路径。',
    yearHint: '2026',
  },
  {
    id: 'multi-agent',
    en: 'Multi-Agent',
    zh: '多智能体协作',
    category: 'Agent与工具',
    explanation:
      '将任务拆给多个具有不同角色的 Agent（规划、执行、审查等）协作完成，通过消息传递或共享状态协调。',
    whyItMatters:
      '复杂工作流的组织方式；也带来编排、信任边界与成本控制等新工程问题。',
  },
  {
    id: 'a2a',
    en: 'A2A',
    zh: 'Agent 间通信协议',
    category: 'Agent与工具',
    explanation:
      'Agent-to-Agent 类协议探索不同厂商/框架的 Agent 如何互相发现、委派任务与交换结果，目标是跨系统协作。',
    whyItMatters:
      '与 MCP 互补：MCP 侧重连工具与数据，A2A 侧重 Agent 彼此协作的标准化。',
    yearHint: '2025+',
  },

  {
    id: 'agent-harness',
    en: 'Agent Harness',
    zh: 'Agent 运行时壳层',
    category: 'Agent与工具',
    explanation:
      '围绕基础模型的执行脚手架：工具路由、状态/记忆、权限与安全哨兵、子 Agent 编排、校验与重试等运行时组件。模型负责推理，Harness 负责把推理落到可靠、可审计的多步执行。',
    whyItMatters:
      '2025–2026 业界共识「模型能力只是一半，另一半是 Harness」；Harness²、Work Agents 等近期工作把它推成独立技术层，与 MCP/A2A 共同构成 Agent 工程栈。TransHarness 则把演化出的干预策略做成跨基准可迁移，避免只在演化集上刷分。BaseRSI 进一步把壳层增益经无训练编辑写回基座权重，使递归自改进不再只停在运行时脚手架。Freehand 则把 Bitter Lesson 用到壳层本身：给前沿模型只留 shell、可编辑记忆与资源计量，说明预设对弱模型是拐杖、对强模型可能变成笼子。MemRSI 把 Harness 用到记忆智能体的训练环：在策略饱和后递归修订反馈与优化规则，而不是只改运行时工具壳。Harness Adapter（Hugging Face，2026-12-07）则从权重侧适配壳层：用异步 GRPO 只训练一个小 LoRA，让开源模型更会用某个特定壳层的工具。',
    yearHint: '2025–2026',
  },
  {
    id: 'agent-skills',
    en: 'Agent Skills',
    zh: 'Agent 技能包',
    category: 'Agent与工具',
    explanation:
      '可被 Agent 运行时按需加载的能力模块：通常以含 SKILL.md（或等价清单）的目录形式打包提示词、脚本与资源，声明适用场景与操作步骤，使模型在特定任务上按约定流程行动，而无需改模型权重或重写整套 Harness。',
    whyItMatters:
      '把「领域能力」从一次性提示变成可版本化、可分发的插件单元；Anthropic 等开放 Skills 库与编辑器侧 Skills 插件后，Agent 工程从「只会调工具」走向「可组合的技能生态」，与 MCP/Harness 互补。',
    yearHint: '2025–2026',
  },

  {
    id: 'skillplumber',
    en: 'SkillPlumber',
    zh: '覆盖引导的技能自进化',
    category: 'Agent与工具',
    explanation:
      'SkillPlumber（2026-11）：用指令级覆盖来让 Agent 修订自己的技能包。现有自进化方法常按整次运行的成败或出错位置打分，分不清失败是来自「写错了的指令」还是「写对了但没被执行的指令」。SkillPlumber 把一次运行中的每条指令标为已遵循、未遵循或未覆盖，由持久的根因分析 Agent 把标签写成修订问题并在下一次运行中验证，维护者再把跨任务调查蒸馏进共享策略库。三个基准、三种执行器上任务成功率约 64.7%–70.5%，比最强基线高 8.7–14.0 个百分点；去掉覆盖信号后，SkillsBench 上被挽回的失败约减少 20.8%（arXiv 2611.25429）。',
    whyItMatters:
      '技能文件已成为适配编程与计算机操作 Agent 的主接口，但「改哪一条、为什么改」长期靠整段轨迹的粗信号。把代码覆盖的思路搬到指令级，是 2026 让技能自进化可定位、可验证、少做无效修订的一条高信号路线。',
    yearHint: '2026',
  },




  {
    id: 'coral',
    en: 'CORAL (Cognitive Resource Self-Allocation)',
    zh: '认知资源自分配',
    category: 'Agent与工具',
    explanation:
      'Cognitive Resource Self-Allocation：长程 Agent 主动调用 Memory Management（把已验证事实与进度写入检查点）与 Context Optimization（修剪无用上下文并保留检查点），再从干净状态恢复——让模型自行管理工作记忆（arXiv 2610.40350）。相对 ReAct，在 GAIA 上以远更少输入 token 取得增益。',
    whyItMatters:
      '长程 Agent 常因认知过载失败；让 Agent 自己分配记忆与上下文，是超越静态记忆库的实用模式。',
    yearHint: '2026',
  },

  {
    id: 'strategist',
    en: 'Strategist / Strategy Blueprint',
    zh: '推理策略蓝图演化',
    category: 'Agent与工具',
    explanation:
      'Strategist（Princeton/Meta）：把「推理策略」写成可执行的 Strategy Blueprint（统一 execute 接口的代码），由元 Agent 在共享蓝图库上检索、提案、实测、回写——模型权重冻结，只演化如何调模型。30 项基准上相对最强基线平均准确率持平而加权推理成本约降 39%，策略可跨任务检索与跨模型迁移（arXiv 2611.03618）。',
    whyItMatters:
      '「模型只是一半，另一半是推理策略」；把策略从手写提示/固定工作流变成可积累的可执行库，与 Agent Harness / Skills 互补——Harness 管运行时壳，Strategist 管壳内怎么推理。',
    yearHint: '2026',
  },


  {
    id: 'a2-meas',
    en: 'A²-MEAS',
    zh: '纠错码具身多智能体框架',
    category: 'Agent与工具',
    explanation:
      'A²-MEAS（Toward the Era of Agentic Embodied Intelligence）：以「代码作为扩展接口」的具身多智能体框架。纠错码（correction code）把纠错指令、锚定空间证据、执行历史与基座策略动作提案编码为条件表征；残差适配器在轨迹生成中用它改写动作专家隐状态。训练期把纠错知识吸收进可训练策略权重，部署时用新码引导且全部权重冻结。动作模型 A²-WLA 在 VLA 上叠加运动感知历史与潜在世界模型。BEHAVIOR 2026 完整公开 100 任务上全系统 Q-score 约 0.6411、整任务成功率约 45.40%；12 项真实桌面任务平均成功率约 57.92%，对比 π0.5 约 26.67%（arXiv 2611.09124）。',
    whyItMatters:
      '基础模型能指路，不等于机器人能从失败里恢复。把纠错做成可学习、并可在冻结策略上热插拔的接口，是 2026 长时程具身自主里把「诊断—纠正—再执行」规模化的一条清晰路径。',
    yearHint: '2026',
  },
  {
    id: 'wicl',
    en: 'WICL / World In-Context Learning',
    zh: '世界上下文学习',
    category: 'Agent与工具',
    explanation:
      'World In-Context Learning（WICL）：针对「技能写进权重就绑定训练分布」的问题，让冻结模型从一条演示出发，在世界（如仿真器）里演练任务，把反馈写入上下文而非权重。其洞察是：上下文里学到的是语义（步骤与物体角色）而非外观，因而跨场景可迁移。RoboScript 实现该范式：单次演示在仿真中演练后冻结为 Task Memory，再以数据隔离部署到新场景。在 RoboTwin 2.0 全部 50 项任务上，每种任务仅一条演示、无梯度更新，干净与随机设置平均成功率约 83.4%，高出最强训练动作策略 20 多个百分点，并可通过跨本体记忆适配迁移到真机双臂（arXiv 2611.12885）。',
    whyItMatters:
      '把「世界」放进上下文学习环：机器人不必为每个新场景微调权重，也能把一条演示练成可迁移的任务记忆；是 2026 具身智能体相对模仿学习/VLA 权重写入的一条高信号替代路径。',
    yearHint: '2026',
  },

  {
    id: 'forceharness',
    en: 'ForceHarness',
    zh: '冻结模型力觉运行时壳',
    category: 'Agent与工具',
    explanation:
      'ForceHarness（新加坡国立大学 Show Lab 等，2026-11）：让仅能走 API、权重冻结的前沿多模态模型在无需演示或微调的情况下使用接触力控制机器人的运行时壳。力觉校准层从腕力传感器或仅关节力矩估计手部力并去偏；中间层提供自终止力觉原语（守护运动、滑动、插入等），原语自行闭环调力并在接触事件处返回，以弥补 API 模型决策远慢于接触动力学的缺口；上层物理翻译层把力迹变成带不确定度的物理量（质量、质心偏移、摩擦、接触高度、刚度、插入推进等）作为工具结果，而不是原始力流。真机无腕力传感器的 Franka FR3 上，把 GPT-6 Astra 的零样本成功率从约 3.3% 提到约 90.0%；仿真中在 ForceBench 上提升约 17.5 个百分点，在自建 HiddenPhys（7 项隐藏物理变量的 MuJoCo 基准）上提升约 34.3 个百分点，并匹敌手写专家力控制器（arXiv 2611.21099）。',
    whyItMatters:
      '冻结大模型看得到图像，却读不懂也跟不上接触力。把力闭环留在壳层、把物理量当作工具返回，是 2026 让 API 级模型零样本完成插入、称重、滑动等接触任务的一条可复用 Agent Harness 路径。',
    yearHint: '2026',
  },


  {
    id: 'transharness',
    en: 'TransHarness',
    zh: '可迁移的 Harness 演化（TransHarness）',
    category: 'Agent与工具',
    explanation:
      'TransHarness（华中科技大学等，arXiv 2611.33757，2026-11）：针对「Harness 演化容易过拟合演化基准、换任务就失效」的可迁移演化方法。它从同一任务的成功–失败对照中演化干预策略，把执行上下文触发器与诊断性指导配对，使校验与纠正能超出源执行本身；再用跨任务回放与独立语义筛选，只保留会按当前任务证据有选择地介入、而不是复述源任务解法的策略。仅用 300 条分布外源轨迹，即可在多个强模型与不同成熟度的 Harness 上提升目标基准：DeepSWE v1.1 达 76.4%、Terminal-Bench 2.1 达 95.5%，分别比当时最强基线 GPT-6 Astra 高 2.4 与 5.6 个百分点。',
    whyItMatters:
      '不改模型权重也能靠演化 Harness 提高编程智能体分数，但增益若只对演化集有效就没有工程价值。把可迁移性写成显式目标，是 2026 让运行时壳层进化走出基准过拟合的一条高信号路线。',
    yearHint: '2026',
  },
  {
    id: 'freehand',
    en: 'Freehand',
    zh: '自由手壳层（Freehand）',
    category: 'Agent与工具',
    explanation:
      'Freehand（微软亚洲研究院等，AgentOpt 系列，arXiv 2612.02442，2026-12）：把 Bitter Lesson 用到 Agent Harness。主流壳层常在见任务之前就替模型定好策略提示、工具集与超时、以及阈值压缩记忆；这对弱模型是拐杖，对前沿模型却可能成为笼子。Freehand 只保留观察–推理–行动循环，把策略、执行与工作记忆全部交回模型：约 200 词的描述性提示只说明循环与接口如何运作；唯一工具是 bash(command, timeout_s?)，模型按任务自己拼工具与脚本；把对话历史暴露为可编辑的 transcript.json，并在每轮附上一行状态页脚（轮次、上下文大小、累计 token/费用与耗时），由模型自己决定何时剪裁记忆。在五个领域、三个前沿模型家族的 11 项设定上，它全面超过各模型官方壳层（Codex、Claude Code、Gemini CLI），平均高 5.1 分、成本低 49%，对照重跑中其他壳层还慢 17–62%；对更弱档模型则官方壳层重新占优。',
    whyItMatters:
      '「模型能力只是一半，另一半是 Harness」之后，壳层该不该替模型做决定，取决于模型有多强。把壳层减到 shell、可编辑记忆与资源计量，是 2026 把 Bitter Lesson 写进 Agent 运行时的一条高信号路线。',
    yearHint: '2026',
  },

  {
    id: 'harness-adapter',
    en: 'Harness Adapter',
    zh: '壳层适配器（Harness Adapter）',
    category: 'Agent与工具',
    explanation:
      'Harness Adapter（Hugging Face，2026-12-07）：加在语言模型上的一小套权重（通常是 LoRA），专门让模型更好地使用某一个 Agent Harness。同一模型放进 Pi 与 Codex CLI 等不同壳层，得到的提示、工具和推进方式都不同，结果也常常不同；开源权重若很少在目标壳层里练习，就会把时间花在反复试错工具用法上。训练时保持壳层循环不变、冻结基座权重：壳层在沙箱里执行任务并照常调用模型，代理记录模型生成的 token，校验器（例如运行测试）判断结果是否达标，再用 TRL 的异步 GRPO 训练器从同一任务的多次尝试中学习，同时下一批尝试已经在跑。奖励让成功且工具调用更少的尝试得分更高；在 Inkling 2 Mini 的配方消融中，把正确轨迹上的长度惩罚上限设为 65,536 token，并把固定 0.1 奖励加成换成随工具调用次数递减的 0.1·clip(1 − n_calls/30, 0, 1)，token 效率最好且不伤下游分数。在 Terminal-Bench 2.1 上，Inkling 2 Mini 的 Pi 适配器在三次尝试中至少一次解出 89 题里的 70.8%，基座为 56.2%（同为 Pi、高推理强度、每题一小时上限）。推理时可把适配器与基座一起加载，也可合并权重后作为单一模型部署。Hugging Face 为 Inkling 2 Mini 训练了 Pi、Hermes Agent、Codex CLI、Oh My Pi、OpenCode 与 DeepSeek Harness 六个壳层的适配器，Hub 上带 harness-adapter 标签的社区训练已约 200 次。',
    whyItMatters:
      '「模型能力只是一半，另一半是 Harness」之后，适配的对象不必是任务本身，也可以是壳层的工具约定。用壳层内的强化学习只训一个小 LoRA，把开源模型对齐到具体壳层，是 2026 把 Agent 工程从改提示、演化壳层推进到可复用权重适配的一条社区路线。',
    yearHint: '2026',
  },

  {
    id: 'searchevo',
    en: 'SearchEvo / Harness Recursive Self-Improvement',
    zh: '搜索智能体壳层递归自改进（SearchEvo）',
    category: 'Agent与工具',
    explanation:
      'SearchEvo（Xikai Liu、Chunyang Li、Yingxin Li、Kaiyu Jiang、Bin Wen、Tingting Gao，arXiv 2612.15230，2026-12）：搜索智能体在开放网络上的能力不只取决于模型权重，也取决于它的壳层（harness），因此可以在测试时对壳层做递归自改进（Harness RSI）。但把已有方法直接用于开放网络搜索，会遇到验证、归因和编辑三方面的困难：检索静默失败、评委分数噪声大，会削弱验证；各层相互耦合、缺少因果顺序，失败难以归因；执行轨迹又长又杂，编辑效果难以预测。SearchEvo 由两部分组成。其一是七层分解：把三个锁定的评估层（沙箱、零缓存网关和评委）与四个按因果顺序排列的可演化执行层（检索工具、证据记忆、循环控制和调研规划）分开。其二是只在练习任务上进行的演化循环：根据与评委无关的执行信号自底向上诊断，按演化账本引导每次只改一层，再用三态接受门筛选候选。论文在 DRACO、ResearchRubrics、BrowseComp 和 WideSearch 上，用冻结的 DeepSeek-V4.1-Flash-1017、Qwen3.8-27B 和 Qwen3.5-9B 作为骨干评测。SearchEvo 在不同模型规模上都超过六个外部壳层：DRACO 分数最多比最强外部基线高 10.1 分，工具调用最多减少到原来的 1/6.9，端到端成本最多降低 57%。不设演化上限时，DeepSeek-V4.1-Flash-1017 在 ResearchRubrics 上达到 82.4，在完整 BrowseComp 上准确率为 88.3%。这些收益也能迁移到未见任务：只在 DRACO 练习集上演化出的壳层原样用于 ResearchRubrics，零样本提升最多 15.9 分。',
    whyItMatters:
      '搜索智能体的失败常常出在检索、记忆和循环控制这些壳层环节，而不只在权重。把评估层锁住、把可改的执行层按因果顺序排好，再依据与评委无关的信号每次只改一层，是 2026 让壳层递归自改进在开放网络搜索上可验证、可迁移的一条高信号做法。',
    yearHint: '2026',
  },

  {
    id: 'activation-context',
    en: 'Activation Context / Programmable Latent Context',
    zh: '激活上下文（Activation Context）',
    category: 'Agent与工具',
    explanation:
      'Activation Context（激活上下文，AC；Amadou Latyr Ngom、Tim Kraska，MIT CSAIL，arXiv 2612.15697，2026-12）：智能体壳层只能通过文本 token，或某些模型的多模态 token，与模型通信。现有的壳层与模型协同设计基本是后训练的延伸，这条通道保持不变，壳层只能把所有信息压平成原生 token，并在关键处截断：长轨迹被压缩成摘要，子智能体只返回最终答案，检索只展示少数候选。论文提出在架构层面做协同设计：壳层动态地「编程」专门的子模型，把任意信息转换成激活上下文，即以潜变量形式写入模型。写入有三种模式。输入嵌入：替换该部分各行的 token 嵌入，其上各层的表示都由它们推导。隐藏残差：在此基础上，再向少数选定层的隐藏状态加上残差。全层 KV：编码器直接给出每一层的键和值，读取模型无需对这些行做预填充。接口上，补全 API 新增一种内容片段类型 activation_context，指定一个 AC 编码器及其输入，输入可以是消息列表、一组文档或子智能体的轨迹；也可以引用事先训练好的无编码器 AC，用于跨任务复用的文档。AC 占 m 行，m 由输入 token 数乘以压缩率决定。实验中的 AC 编码器是带 LoRA 的预训练语言模型，读取输入和若干摘要位置；全层 KV 模式下，编码器是读取模型的副本，换用另一个 LoRA。读取模型本身保持冻结，可选地加一个 LoRA 来更好地解读写入的向量；训练目标是目标文本的交叉熵，或与参考上下文下读取模型分布之间的 KL 蒸馏。四项负载的结果如下。检索问答中，准确率持平或超过文本方式，token 数少 9 到 19 倍。LongHealth 语料压缩中，用少 10 倍的 token 达到完整文本语料 79.5% 的准确率，继续训练后达到 81.5%；同样大小的 Cartridges 只有 69%，且训练 token 多约 100 倍。恢复被压缩的智能体轨迹时，保留了完整上下文的信息，在最难的任务上续写所需的 token 反而更少，压缩速度比文本摘要快 5.6 倍。多智能体综合中，主智能体能读取子智能体的完整轨迹，在 DeepMath-103K 中只有部分子智能体答对的题目上，挑出正确运行的比例为 86.6%，文本式综合为 76.5% 到 77.2%。限制在于：全层 KV 要求读取模型是纯注意力模型，Qwen3.5 这类还带循环层的混合模型无法直接写入；各层行数不等的 KV 表示更好，但更难接入假定每层位置数相同的推理引擎。',
    whyItMatters:
      '长程、多智能体壳层的信息损失，很多来自壳层与模型之间只能走文本通道。把轨迹、语料和子智能体过程编码成潜变量，写入嵌入、残差或 KV，是 2026 在不改冻结模型的情况下，让壳层绕开上下文窗口限制、把原本被摘要或丢弃的信息交给模型的一条高信号路线。',
    yearHint: '2026',
  },


  {
    id: 'toolvisor',
    en: 'ToolVisor / Interface Virtualization for Speculative Tool Execution',
    zh: '工具接口虚拟化（ToolVisor）',
    category: 'Agent与工具',
    explanation:
      'ToolVisor（Suman Nath、Shilpa Prabandham 等，微软，arXiv 2612.17637，2026-12-10）：智能体通过 MCP 等接口调用会修改外部服务的工具，例如管理日历、创建文档、修改业务记录。强化学习后训练、评测和推理时搜索（如蒙特卡洛树搜索）常常需要推测执行这些调用：观察其后果，又不暴露副作用。发送邮件这类写入可能不可逆，因此现有做法是用模拟工具（mock）替换真实工具，但模拟工具缺少线上状态，还会随服务行为漂移：在一个 27 天窗口内，10,929 个公开 MCP 服务器中有 45.1% 改过工具定义。把线上读取与模拟写入搭配也不行，因为模拟写入创建的草稿不会出现在下一次线上读取里；沙箱和测试租户则需要控制服务环境，或另外部署并与生产保持一致。ToolVisor 的出发点是：只需虚拟化智能体观察和修改服务所用的工具接口，而不必虚拟化服务本身。位于智能体与工具之间的代理为每条推测轨迹保留一个私有会话，并把每次调用交给按工具服务器编写的 handler，由它描述该服务的写入如何改变后续读取。写入从不到达服务；handler 以工具的正常格式返回结果，例如一个推测标识符，并把建模出的写入效果记入会话的效果日志。读取仍发往线上服务，handler 再把会话中的效果合并进响应；若对象只存在于会话中，则完全由这些效果构造响应。共享运行时负责为尚不存在的对象提供稳定标识、在读取中对齐推测效果，并控制延迟写入的释放。轨迹结束时，会话可以丢弃（如调优），也可以在批准后提交（如树搜索），提交时重放其中的写入，并用真实标识符替换推测标识符。概念上，每个推测会话是线上服务上的写时复制覆盖层；但线上服务不能像文件系统或虚拟机那样快照、分叉或回滚，标识符由服务分配，读取由智能体看不到的逻辑分页、排序和计算。由于线上服务对会话未改动的一切仍是权威来源，数据变化时 handler 无需跟着改。ToolVisor 自 2026 年 2 月起部署在微软 Copilot Tuning 中，虚拟化 26 个工具服务器上的 713 个工具（其中 44% 为写入类）；其中一个租户在 2026 年 11 月由 206 万个会话发出 1,228 万次工具调用，25.8% 的会话至少含一次写入。用虚拟化工具代替模拟工具做调优，模型调优的任务通过率从 66.7% 升到 83.3%，技能调优从 38.2% 升到 48.0%。在推理时搜索中，虚拟化让树搜索在提交前探索不同的写入，使 600 道 AutomationBench 任务的 pass@1 从 48.6% 升到 77.0%，而每次写入都必须提交时只有 48.6%，仅略高于单次尝试的 43.7%。生产调优中，每条轨迹的 Office 工具延迟下降 11%。handler 每个工具服务器的中位数为 598 行代码；检查发现 96.5% 的工具可以精确重建推测读取，其余多为搜索类工具，依赖接口没有暴露的服务语义。',
    whyItMatters:
      '智能体的强化学习训练、评测和规划经常要试探会改写邮箱、文档或业务系统的工具调用，而模拟工具既难与线上服务保持一致，又缺少真实数据和状态。只在工具接口层做写时复制式的虚拟化，让读取继续来自线上服务，是 2026 让带写入的智能体工作流可以安全推测执行、并已在微软生产调优中落地的一条高信号系统路线。',
    yearHint: '2026',
  },

  {
    id: 'proginf',
    en: 'Programmatic Inference / ProgInf',
    zh: '程序化推理（ProgInf）',
    category: 'Agent与工具',
    explanation:
      'Programmatic Inference（ProgInf，程序化推理；Sungeun An、Danish Contractor 等，IBM Research，arXiv 2612.08326，2026-12-04；Hugging Face 博客 2026-12-14）：语言模型可能抓住请求的实质，却漏掉可检查的要求，例如句子超过字数限制、条目顺序不对，或合计与表格中的数值不符；发现并纠正这些错误通常落在应用或智能体壳层上，由它们检查返回答案并决定如何重试或修改。ProgInf 由两部分组成：程序生成器为每个请求写出一段专用的 Python 程序，执行器回答程序中的模型调用。演示使用 Granite 4.1：生成器用轻量 LoRA 适配器训练，执行器使用不加适配器、也不再训练的 Granite 基座模型。程序基于 IBM 开源的 Python 库 Mellea，把 Python 计算与控制流和用于语言、推理的模型调用结合起来。生成器学习识别请求中写明或隐含的要求，并把它们表达为 Python 检查或模型判断；检查失败时，程序带着反馈重试相关调用，最多尝试固定次数。在端点上，vLLM 托管的 Granite 基座同时承担两个角色：程序生成请求使用 ProgInf LoRA，程序中的模型调用使用不带适配器的基座；服务在资源受限的沙箱中运行生成的 Python，并返回答案、代码和执行轨迹。生成器分两阶段在冻结的 Granite 基座上训练：先用约 3.4 万（3B）或 2.4 万（8B）条由 GPT-OSS-120B 生成、能成功执行且通过质量检查的指令–程序对做监督微调；再用 GRPO 训练，每个指令采样并执行多个程序，按执行、输出质量和程序质量信号成对比较。未训练时，零样本生成的程序有 74%（3B）和 68%（8B）无法运行。在七个指令遵循基准上，相对同一模型直接作答，ProgInf 在 3B 和 8B 上分别把平均分提高 4.7 和 5.3 分；3B 加 ProgInf 达到直接 8B 的指令遵循水平（平均 42.1 对 41.0），十个基准合计 47.2，与直接 8B 的 48.4 相差 1.2 分。增益在可由程序检查的要求上最大，计数和长度类要求分别提高 12.1 和 10.9 分。固定生成的程序后，在执行器温度为 0 时，不带修复的程序把指令遵循提高 2.0 和 1.9 分，局部修复再增加 2.3 和 1.7 分，且比 Best-of-N 和拒绝采样用更少的额外生成 token 取得相当的增益。局限是轨迹只能显示已生成的检查是否通过，看不到程序漏掉或理解错的要求；尝试次数用尽时，返回的答案仍可能未通过检查。',
    whyItMatters:
      '指令遵循失败常常不是内容错了，而是格式、长度、数量这类可检查约束没满足，事后检查和重试又交给外层应用或壳层。训练一个生成器把请求编译成带检查和局部修复的程序，让较小模型在多约束的企业请求上接近更大模型，并给出可检查的执行轨迹，是 2026 把推理时校验内置进模型调用流程的一条高信号配方。',
    yearHint: '2026',
  },


  // ── 多模态 ────────────────────────────────────────────
  {
    id: 'vlm',
    en: 'VLM',
    zh: '视觉语言模型',
    category: '多模态',
    explanation:
      'Vision-Language Model：联合建模图像与文本，支持看图问答、OCR、UI 理解与图文生成等。通常由视觉编码器 + 投影层 + 语言模型组成。',
    whyItMatters:
      '是文档智能、GUI Agent、多模态助手的核心模型形态，2024 后迅速成为标配能力。',
  },
  {
    id: 'vla',
    en: 'VLA',
    zh: '视觉-语言-动作模型',
    category: '多模态',
    explanation:
      'Vision-Language-Action：在视觉-语言模型之上直接输出机器人控制动作（或动作专家头），把感知、指令理解与控制策略端到端（或近端到端）打通。常与世界模型、模仿学习与真机评测配套。',
    whyItMatters:
      '具身智能从「会看会说」走向「会做」的主流范式；OpenVLA / π0 等开源线与大量 2025–2026 论文把它推到工业与学术前线。',
    yearHint: '2024–2026',
  },

  {
    id: 'sla',
    en: 'SLA (Spatial-Language-Action)',
    zh: '空间-语言-动作模型',
    category: '多模态',
    explanation:
      'SLA：在预训练 VLA 策略（文中以 π0.5 / pi05 初始化）上做持续预训练与后训练，把中间视觉嵌入与冻结的 3D 感知模型对齐，使空间理解成为可迁移的基础能力。用特征依赖门控从多层视觉嵌入自适应聚合空间监督；教师侧可利用部分可用的深度与相机标定；概率状态 dropout 促使模型依赖视觉线索、减少对演示轨迹过拟合。辅助模块仅用于训练，推理架构与原 VLA 权重可直接复用（arXiv 2611.08373）。',
    whyItMatters:
      '主流 VLA 的视觉表征多继承自 2D 视觉-语言预训练，空间监督常拖到任务适配才补；SLA 把隐式空间对齐做到持续预训练阶段且不改推理栈，是 2026 具身基础模型相对纯 VLA 的一条高信号空间路线。',
    yearHint: '2026',
  },

  {
    id: 'world-model',
    en: 'World Model',
    zh: '世界模型',
    category: '多模态',
    explanation:
      '学习环境动态的预测模型：根据观测与动作（或相机/文本条件）预见下一状态或生成可交互的时空内容。2025–2026 在视频/交互世界生成与具身 VLA 中成为核心组件；2026 起 Genie 类与 L3G 等潜在三维记忆，以及 Cosmos 3 Nano、PAN 2 等开源交互/物理世界模型，把闭环仿真推到可用；世界-动作模型则进一步把「预测下一世界」与「输出可执行动作」写进同一模型；互惠世界模型把意图推理与视听实现放进同一全双工交互循环。WorldRuler 则用可执行的三维规则图，让交互世界在存档读档后仍服从用户自定义规则，并把规则效果准确实现到指定物体与属性。ShowNow（NUS Show Lab，2026-11）则用播放间隙预先准备多条动作条件的未来潜变量，把交互世界模型的输入到上屏中位延迟从约 620 ms 压到约 208 ms。LongWM-Bench（2026-11）把交互评测拉到 60–180 秒 rollout，发现外观一致性相近的模型在回访记忆上可以差很远，场景能否连贯演化仍是普遍短板。',
    whyItMatters:
      '连接「会看会说」的 VLM 与「会做」的 VLA/Agent：没有可复用的世界动态，长程规划与仿真迁移就很难扩展；实时交互世界生成把世界模型从控制论概念推到生成式媒体与机器人共用的技术层。',
    yearHint: '2024–2026',
  },
  {
    id: 'diffusion',
    en: 'Diffusion Model',
    zh: '扩散模型',
    category: '多模态',
    explanation:
      '通过逐步去噪从噪声中生成数据的生成模型家族，在图像、音频、视频合成上取得主导地位；常与 DiT、流匹配等变体结合。',
    whyItMatters:
      '定义了当代生成式媒体的技术底座，并持续向实时与可控生成演进。',
  },
  {
    id: 'flow-matching',
    en: 'Flow Matching',
    zh: '流匹配',
    category: '多模态',
    explanation:
      '学习从噪声分布到数据分布的连续流（常比经典扩散采样步数更少），成为新一代图像/视频生成模型的训练范式之一。Black Forest Labs 的 FLUNG 8B（2026-12）把变分流匹配做到约 1T token 的语言模型预训练，使该范式不再只属于视觉生成。',
    whyItMatters:
      '在质量与采样效率之间提供了新的帕累托前沿，影响 2025+ 生成模型设计；2026 年起也成为非自回归语言建模的一条可扩展选项。',
    yearHint: '2024–2026',
  },
  {
    id: 'whisper-asr',
    en: 'ASR / TTS',
    zh: '语音识别与合成',
    category: '多模态',
    explanation:
      '语音转文本（ASR）与文本转语音（TTS）构成语音交互两端；大模型时代二者常与 LLM 串联成端到端语音助手。',
    whyItMatters:
      '语音成为与文本、图像并列的一等交互模态，直接影响产品形态与延迟预算。',
  },
  {
    id: 'omni-model',
    en: 'Omni / Any-to-Any',
    zh: '全能多模态模型',
    category: '多模态',
    explanation:
      '追求在单一模型中理解与生成文本、图像、音频乃至视频的任意组合，统一 tokenizer 或模态专家路由。',
    whyItMatters:
      '代表多模态从「外挂编码器」走向「原生统一」的产品与研究方向。',
    yearHint: '2024–2026',
  },



  {
    id: 'flowshift',
    en: 'FlowShift',
    zh: '离散全能模型的连续流适配',
    category: '多模态',
    explanation:
      'FlowShift：参数高效后训练框架，把已预训练的离散 Unified Multimodal Model（UMM）改造成连续 rectified-flow 生成器——用连续潜在投影替换离散视觉接口，对注意力层施 LoRA，并以 Dual-Objective Velocity Vector Distillation（DOVD）同时对齐高保真连续教师与真实连续轨迹。报告称 COCO-30K FID 与美学分显著提升，同时保留逾 99.5% 多模态理解能力（arXiv 2611.05451）。',
    whyItMatters:
      '离散 token 带来语义推理却卡视觉细节；FlowShift 不重训骨干就能「离散理解 → 连续生成」，是 2026 统一多模态从量化瓶颈走向高保真生成的代表性后训练接口。',
    yearHint: '2026',
  },

  {
    id: 'l3g-world',
    en: 'L3G-World / Latent 3D Gaussian Memory',
    zh: '潜在三维高斯记忆世界模型',
    category: '多模态',
    explanation:
      '用紧凑的 Latent 3D Gaussian Memory（L3G）配合交替的记忆更新器与视频 DiT，实时生成空间一致的可交互世界。记忆随场景范围而非视频流长度增长；每个高斯存 VAE 潜在，可直接渲染进 DiT 潜在空间（无需 RGB 再编码）。相对既有 3D 记忆基线，记忆渲染最高约快 359×，可达约 9 FPS 实时（arXiv 2610.40614）。',
    whyItMatters:
      '把世界模型从「短视频生成」推向「可交互、空间一致的实时仿真」；潜在高斯记忆避免 RGB 回编，是 2026 交互世界路线的代表性效率设计。',
    yearHint: '2026',
  },

  {
    id: 'wave-forcing',
    en: 'Wave Forcing',
    zh: '波前强制流式视频生成',
    category: '多模态',
    explanation:
      'Wave Forcing（WF，SJTU DENG Lab）：面向实时长视频的块因果流式扩散。用 chunk-wise causal attention 让较新、更噪的块在去噪未完成前读取更早、更干净的块；再配合 Wave Parallelism / WaveRT，把错位去噪与历史缓存刷新分布到全模型副本上，实现流水填满后「每轮前向吐一块」（1F1C）。在 Wan2.1-T2V-1.3B 上 4-step 报道约 134.8 E2E FPS（8×H200）。',
    whyItMatters:
      '把「多步去噪质量」与「真·流式吞吐」一起做系统级共设计；相对 Rolling Forcing 等序列化路线，是 2026 实时视频生成与交互世界管线的高信号系统方案。',
    yearHint: '2026',
  },


  {
    id: 'lingbot-touch',
    en: 'LingBot-Touch',
    zh: '异构触觉表征基础模型',
    category: '多模态',
    explanation:
      'LingBot-Touch：面向接触丰富灵巧操作的触觉基础模型，学习跨压阻、磁觉与视触觉等异构传感器的统一、可扩展表征，产出即插即用的触觉 token。这些 token 可无缝接入扩散策略与视觉-语言-动作（VLA）模型（如 π0.5、LingBot-VLA），把触觉理解从特定传感器物理中解耦，并便于扩展到新传感器类型。仿真与多硬件真机实验显示，该表征能提升复杂操作灵巧度并保持计算效率（arXiv 2611.12806）。',
    whyItMatters:
      '把「跨传感器触觉」做成可复用的模态接口，而不是为每种硬件单独训策略；是 2026 具身 VLA 补上接触物理、并让触觉数据可规模化的一条高信号路径。',
    yearHint: '2026',
  },
  {
    id: 'world-action-model',
    en: 'World Action Model / WAM',
    zh: '世界-动作模型',
    category: '多模态',
    explanation:
      'World Action Model（WAM，世界-动作模型）：在同一模型里联合预测未来世界（常为视频/观测）与可执行动作，把世界模型的前瞻和 VLA 的控制接口合在一起。相对「只预测世界」或「观测+语言直接出动作」的反应式 VLA，WAM 先（或同时）想象动作会把场景变成什么样，再给出动作块。2026 年 11 月 Runway 开源 Praxis-1（27B MoE 扩散 Transformer，Apache 2.0）：一次调用预测未来视频块与约 1.6 秒动作（15 Hz、24 步），在 NVIDIA RoboLab-120 的 1,200 回合上成功率约 46.2%，高于 FLUX 3 Action（约 42.9%）、Cosmos3 Nano（约 36.8%）与 π0.5（约 28.0%）。在缓存视频特征的 WAM 上，动作专家的多步去噪仍常占大部分时延；SpecWAM（2026-12）用一次教师调用做草稿校正与重绘，使实时控制不必牺牲十步教师的质量。',
    whyItMatters:
      '具身模型若只会「看了就做」，很难在接触与时序上提前纠错；把世界预测和动作生成绑在同一前向里，是 2026 开源机器人基础模型相对纯 VLA 的一条清晰分流。',
    yearHint: '2026',
  },

  {
    id: 'physloop',
    en: 'PhysLoop',
    zh: '物理约束视频自改进环',
    category: '多模态',
    explanation:
      'PhysLoop（北京大学与 ByteDance Seed 等，2026-11）：面向视频生成模型的物理自改进统一壳层。大语言模型具备物理知识，但难以直接为视频模型提供可靠训练信号；PhysLoop 用代码智能体在沙盒中把请求写成可执行仿真场景，先经内部仿真器做物理校验，再做外观精修与成片复验，从而把物理知识蒸馏成物理一致的视频。同一壳层既用于可控训练数据构造，也用于推理时局部修复。默认组合为 GPT-6 Astra + Seedance 2.5。发布 PhysLoop-100K（约 100K 条、覆盖约 2.5K 个物理事件）以及评测集 PhysLoop-Gen / PhysLoop-Repair：在 100 题固定集上，默认精修路线任务成功率约 85%，对照纯文本 Seedance 2.5 约 73%；修复成功率约 86%，对照最强独立基线约 19.33%。作者亦指出它尚未闭合完整的递归自改进环（arXiv 2611.16748）。',
    whyItMatters:
      '视频模型「看起来真」往往不等于「物理上对」。用仿真约束把 LLM 的物理知识变成可核验的生成与修复信号，是 2026 把视频生成推向递归自改进的一条可复现路径。',
    yearHint: '2026',
  },
  {
    id: 'duo-rwm',
    en: 'Duo / Reciprocal World Model',
    zh: '互惠世界模型（Duo）',
    category: '多模态',
    explanation:
      'Reciprocal World Model（RWM，互惠世界模型）：主张智能与物理现实同为「世界」的构成，要求模型在全双工实时交互中同时具备 Intent（交互意图与是否参与的认知）和 Realization（连贯的视听行为生成）。Duo v1 是其模块化实现：自回归 Intent 模块与因果视听 Realization 模块在统一时间线上同步 token，按约 17 帧（24 fps 下约 0.71 秒）分块；模块内/跨块的注意力掩码禁止看到未来输入，再用双向 rollout 蒸馏缓解分布偏移。两侧持续感知实时音频、视频与文本，支持自发对话与打断。2026-11-13 发布 Duo v1 权重及 vLLM-Omni / SGLang-Omni 流式管线，当前预览以基础视听对话为主（arXiv 2611.15131）。',
    whyItMatters:
      '既有世界模型多在「模拟物理世界」，把推理决策留在外部控制器。把意图与视听实现写成同一全双工时间线，是 2026 把世界模型从开环仿真推进到可随时插话、可被打断的交互智能的一条新路线。',
    yearHint: '2026',
  },


  {
    id: 'g-star',
    en: 'G-STAR',
    zh: '组规模协同压缩自回归生成',
    category: '多模态',
    explanation:
      'G-STAR（Group-Scaled Token Capacity，北京大学与 Meituan LongCat 等，2026-11）：面向离散自回归图像生成的空间–组规模协同缩放框架。在乘积量化与固定名义信息预算下，组大小应随每轴空间压缩因子二次放大，从而在深度压缩时保住表示容量。据此可做到 32×、乃至有效 64× 压缩，并配合半自回归解码器：组内特征并行计算、再用轻量因果建模处理组内依赖。GSTAR-Tokenizer 在 32×（f32g16）上 ImageNet 重建 PSNR 约 25.12 dB，高于若干 16× 基线。文生图在 GenEval、DPG-Bench、PRISM、LongText-Bench 与 Qwen-Image-Bench 上与领先模型相当；1024×1024 分辨率下相对先前离散自回归模型约 20× 加速，单张在一块 NVIDIA H200 上约 2.5 秒（arXiv 2611.13004）。',
    whyItMatters:
      '离散自回归生成长期卡在「序列更长短不了、压得太狠质量掉」的权衡。让组容量与空间压缩一起放大，是 2026 把高压缩视觉 token 做成低延迟高质量图像生成的一条可复现原则。',
    yearHint: '2026',
  },

  {
    id: 'fastframes',
    en: 'FastFrames',
    zh: '交互延迟自回归视频扩散',
    category: '多模态',
    explanation:
      'FastFrames（Apple AIML，2026-11）：面向交互体验的自回归视频扩散模型族。现有自回归视频模型端到端时延往往高出交互门槛一个数量级；剖析推理管线后发现，常被当作固定实现细节的 VAE 解码与 KV Cache 更新合计可占一半以上延迟，于是用轻量像素解码器与 KV refinement 替换这些瓶颈，做成两步扩散。FastFrames-S（1.3B）在单卡 B200、480p（832×480）上端到端每帧约 36 ms（约 28 RPS），质量接近慢约 7.6× 的 Causal Forcing++ 基线；FastFrames-L（14B）在 8×B200 上约 45 ms（约 22 RPS）并提升真实感。目标是输入信号到首帧 RGB 的时延低于 50 ms，从而支持相机条件与物理条件的实时可控生成；同时发布经优化的相机条件 LingBot 1.3B，约 16× 加速（arXiv 2611.23226）。',
    whyItMatters:
      '交互视频不再只是「生成完再看」，而是把每帧延迟压到人可跟手的阈值。把 VAE/KV 这些被认为不可动的开销拆掉，是 2026 把自回归视频扩散推进到实时世界模型与可驾驶生成的一条高信号路径。',
    yearHint: '2026',
  },
  {
    id: 'shownow',
    en: 'ShowNow',
    zh: '细粒度推测流式世界模型（ShowNow）',
    category: '多模态',
    explanation:
      'ShowNow（NUS Show Lab，arXiv 2611.34693，2026-11）：面向交互世界模型的细粒度推测流式框架。实时吞吐并不等于低输入延迟：粗粒度生成块会推迟动作更新，输入到达后再生成又把计算加在响应路径上。ShowNow 利用已提交帧播放期间的空闲算力，预先准备 1 到 8 条动作条件的未来潜变量；输入一到就提交单条匹配的潜变量（single-latent commitment），未覆盖的动作再即时重生成。为训练多条可切换的续写，作者构造了从同一状态出发的配对多未来数据集，并用共享历史的树状执行与融合提交降低准备成本。单卡 H100 上，5B 模型可在 480p、16 fps 下同时准备 8 条未来；在 ViZDoom 上，完整部署把输入到上屏的中位延迟从约 620 ms 降到约 208 ms，匹配策略实验中重启空拍（restart empty ticks）从 1.56% 降到 0.09%（约降 94%）。已公开代码与权重。',
    whyItMatters:
      '交互世界模型的瓶颈不只是「能不能跑到实时帧率」，还有「动作改变后画面何时跟上」。把播放间隙变成多未来推测准备，是 2026 把世界模型从可观看推到可跟手交互的一条与 FastFrames 互补的路径。',
    yearHint: '2026',
  },
  {
    id: 'deltarae',
    en: 'DeltaRAE',
    zh: '导数分词视频表征自编码器',
    category: '多模态',
    explanation:
      'DeltaRAE（Google / Google DeepMind 等，arXiv 2611.33886，2026-11）：面向长视频生成的因果表征自编码器。现有视频分词器常对每帧分配同样多的 token，且不少全局分词依赖未来帧，导致生成只能拼接短片段。DeltaRAE 的 derivative tokenization（导数分词）借鉴视频编码：周期性锚帧编码完整的 primitive tokens，其余帧只用少量导数 token 描述相对过去的变化；因果编解码器读取冻结的预训练图像编码器（实验中为 DINOv2），前缀的编码与重建都不依赖后续帧，从而支持在潜空间按块流式生成。在 UCF-101 与 Kinetics-600 上，用标准 Diffusion Transformer 在其潜变量上训练，可与领先视频分词器竞争；相对每帧密铺 patch token，16 帧片段的分词器 GFLOPs 约减半，一分钟视频的 token 数约为原来的 1/18.8。分词器可在一分钟视频上端到端训练，其潜变量上的生成器能推出完整一分钟；去掉预训练编码器、仅保留同等 token 预算时，多数视频会在 15 秒内崩溃。',
    whyItMatters:
      '长视频生成的瓶颈常常在分词器，而不只在生成器。按「变化」而不是按「每帧同等配额」分配 token，并把编解码做成因果、可读冻结语义编码器，是 2026 把潜空间视频生成从数秒片段拉到一分钟连贯 rollout 的一条高信号路径。',
    yearHint: '2026',
  },
  {
    id: 'pi4',
    en: 'π⁴ / Pi4',
    zh: '4D 场景几何与运动基础模型',
    category: '多模态',
    explanation:
      'π⁴（Pi4，上海人工智能实验室 / 上海交大 / 浙大，2026-11）：统一的 4D 场景感知基础模型。从野外未标定的 RGB 观测——单张图、无序图集或视频——一次前向同时恢复稠密几何、相机位姿与度量尺度，并在多图输入上给出 2D/3D 点轨迹与运动物体掩码。共享图像编码器后接两个任务专用的循环深度 Transformer 解码器：几何分支预测点图、位姿与尺度，再经稀疏 3D 精修；运动分支以几何特征为条件预测图像空间对应，再提升到重建的目标视图三维中。完整几何-运动系统约 0.5B 参数，不到多数基线一半；训练上下文最多 64 视图，却可在一次前向中处理数千张输入。几何评测 16 项设定上取得相比方法的最佳平均排名，跟踪与运动分割亦具竞争力（arXiv 2611.23144）。',
    whyItMatters:
      '4D 感知长期被拆成「先重建、再跟踪」。把几何与运动写进同一前向、同一共享骨干，是 2026 把野外多视图/视频直接变成可度量、可跟踪场景的一条紧凑基础模型路线。',
    yearHint: '2026',
  },

  {
    id: 'worldruler',
    en: 'WorldRuler',
    zh: '可配置规则世界模型',
    category: '多模态',
    explanation:
      'WorldRuler（Alaya Lab，2026-11）：面向「交互世界必须服从用户自定义规则、而不只是现实物理」的生成式世界模型。核心困难有二：规则与世界状态在存档/读档后仍须一致（Rule-State Persistence），以及规则引发的视觉变化要准确落在指定物体与属性上，即使受影响物体当时还未出现（Rule-to-Visual Realization）。它把规则定义、依赖与物体状态组织成可执行的三维规则图，并把规则执行、视频生成与感知反馈打成闭环；动态物体绑定把规则中的实体落到视觉实例，用已存状态从首次出现起约束生成。另引入物体属性状态替换与反事实重建训练，以便准确控属性、兼容外观与运动变化，并减少对无关内容的干扰。用 GTA-V 与 Habitat 自动采集标注建成 RuleVerse，覆盖规则在物体可见之前就生效的情形（arXiv 2611.24869）。',
    whyItMatters:
      '可玩的生成世界不只是看起来像真的，还要按玩家设定的规则持续成立。把规则写成可存可执行的图，是 2026 把世界模型从「模仿现实动态」推进到「可配置玩法」的一条清晰接口。',
    yearHint: '2026',
  },

  {
    id: 'jeveration',
    en: 'Jeveration',
    zh: '系统一单次前向生成',
    category: '多模态',
    explanation:
      'Jeveration（新加坡国立大学，2026-11）：把 System One 决策模型的「一次前向给出完整答案」从选项/评分扩展到图像生成。基于冻结视觉语言模型，把文生图、图生图与稠密预测都写成带类型的并行决策；所有位置共享一个随机状态以协调并行预测，使每次采样得到不同但内部一致的图像。因直接图像监督下模型容易忽略该随机状态，先学习离散图像码的分布来引导单次前向生成。同一检查点支持上述三类任务，均只需一次前向：512×512 图像约 78 ms，相对现有统一模型最多约快 122×，同时保持有竞争力的生成质量与稠密预测表现（arXiv 2611.24738）。',
    whyItMatters:
      '图像生成长期被自回归逐步出码与扩散迭代去噪两分。把整张图写成系统一的一次联合决策，是 2026 给统一多模态模型加上第三条、以延迟见长的生成路径，也把系统一模型从「只会做选择」推到「也能生成」。',
    yearHint: '2026',
  },

  {
    id: 'anchor-producer',
    en: 'Anchor-Producer Architecture / Speak Early, Commit Late',
    zh: '主播–制片人架构（先开口、晚承诺）',
    category: '多模态',
    explanation:
      'Anchor-Producer（主播–制片人）架构（Sophon-Realtime v2，arXiv 2612.12517，2026-12）：语音助手要在一秒内开始回应，难题却需要数秒推理。论文借用直播新闻的分工——主播不停口、避免冷场，耳返里的执行制片人（EP）核对事实、数字与结论——把两种角色写进同一个全双工音频语言模型：在 Sophon-Realtime v2 中，单个 27B 模型在一张 GPU 上判断用户是否说完，以 EP 身份从用户音频私下推理，再以主播身份逐分句开口，读出已经到达的推理。核心问题是口头发言何时可以承诺一个答案，因为话一旦被听到只能事后撤回。其承诺策略允许主播自由铺垫，但在 EP 给出支持之前，不能说出结论或数字。在同一权重、1000 道 Big Bench Audio 上，在已具备边说边想的前提下，仅这一策略就把口头答案准确率从 83.1% 提到 97.6%，撤回率从 11.6% 降到 2.2%（纠正 159 题、损失 14 题），首个声音只多延迟 0.34 秒。节奏控制（pacing）让主播只在已排队的语音快播完时才写下下一分句，把输出限制在语速，把算力留给 EP。相对直接作答，完整结构把 Big Bench Audio 从 52.7% 提到 97.6%（各题型提升 40 到 51 分），VoiceBench BBH 从 68.0 提到 88.5，MMSU 从 59.2 提到 82.3，并比「先想完再开口」早 4.4 秒出声。发布的 29B 系统按实际说出的音频评判为 97.1%，高于公开榜单上所有 OpenAI realtime 模型。权重、代码与评测脚本以 Apache-2.0 发布。',
    whyItMatters:
      '全双工语音交互的矛盾是「要快开口」与「要想清楚」抢同一段时间。把两者拆成主播与制片人两个角色，并用承诺策略禁止在推理到位前说出结论，是 2026 让边说边想既早开口、又不容易说错再撤回的一条高信号设计；与面向解码延迟的 Speculative Listening 互补，它处理的是「说什么、何时说死」。',
    yearHint: '2026',
  },

  {
    id: 'causalvit',
    en: 'CausalViT / Native Causal Vision Encoder',
    zh: '原生因果视觉编码器（CausalViT）',
    category: '多模态',
    explanation:
      'CausalViT（arXiv 2612.11463，2026-12）：一种原生因果的视觉编码器，在历史记忆恒定的前提下扩展到百万级视觉 token，同时保留细粒度空间语义。核心是 3:1 的混合时空骨干：帧内双向交互，跨帧严格因果；Kimi Delta Attention（KDA）用固定大小的循环状态传递长程时间上下文，Mixture-of-Time Attention（MoTA）直接访问有界的近期邻域，并配合连续时间编码与专门的硬件高效内核。两阶段预训练：先用 200 亿图文对，再用 50 亿图文与 100 万小时视频文本数据（描述与问答），作为可独立迁移的视觉骨干。为进一步降低下游 LLM 的 prefill 成本，论文还配了 PatchSelector——在 CausalViT 上下文化特征上做与查询无关的稀疏 token 选择——以及稠密到稀疏的在策略蒸馏（D2S-OPD）。在公平对比下，CausalViT 在图像检索、图像理解（平均 +3.40）和冻结编码器长视频基准上超过主流视觉编码器；PatchSelector 去掉 60%–75% 的视觉 token 而精度几乎无损，在 256K 上下文下带来 2.23 倍 LLM prefill 加速。',
    whyItMatters:
      '小时级视频、直播流与多轮多模态智能体需要视觉编码器既能流式处理、又不让历史记忆随长度膨胀。用循环状态承载长程时间上下文、再以稀疏选择压缩送入 LLM 的视觉 token，是 2026 把视觉骨干推向百万 token 流式输入的一条高信号设计。',
    yearHint: '2026',
  },

  {
    id: 'code-as-pixels',
    en: 'Code as Pixels',
    zh: '代码即像素（Code as Pixels）',
    category: '多模态',
    explanation:
      'Code as Pixels（Hongyang Du、Yunfei Xie、Cheng Wan、Xiaoyan Cong、Shihang Gui、Shitian Zhao 等，arXiv 2612.17346，2026-12）：传统计算机图形学把搭建场景布局与几何，和把它渲染成像素分成两步。扩散与流匹配模型主导了图像生成和编辑，却不擅长文字、布局和结构；自然语言提示无法指定精确的字形、数量或空间坐标。以往工作通过反演、速度编辑或注意力操纵在潜空间里引导生成，但相互纠缠的潜表示仍然难以控制。论文认为精确控制应放在显式的像素空间，并提出 Code as Pixels：一个免训练框架，用语言模型写出的程序来引导图像扩散。在某个中间去噪步，它把一步估计出的干净潜变量解码成图像，交给编码智能体查看并修改像素，然后重新编码，并且只对修改过的区域继续去噪。单轮文生图中，Code as Pixels 在七项基准里的六项取得开源最优，整体超过 Qwen-Image 和 Nano-Banana-Pro。三轮以内的细化让冻结的文生图模型无需微调就能做单轮编辑和不漂移的多轮编辑，超过 Nano-Banana-2 和 GPT-Image-2。继续加大测试时计算，还能让冻结的 MiniMax-H3-Image 超过闭源的 Nano-Banana-3。',
    whyItMatters:
      '扩散模型擅长真实感，却难以精确落实字形、计数和坐标。把确定性的代码编辑放进像素空间，再交回扩散模型完成其余生成，是 2026 让冻结的图像扩散模型在不微调的情况下获得精确生成与多轮编辑能力的一条高信号路线。',
    yearHint: '2026',
  },


  {
    id: 'ppvq',
    en: 'PPVQ / Pull-Push Vector Quantization',
    zh: '推拉矢量量化（PPVQ）',
    category: '多模态',
    explanation:
      'PPVQ（Pull-Push Vector Quantization，推拉矢量量化；Joowon Kim、Jung Hyun Lee、Joonsuk Park、Eunho Yang、Jeonghoon Kim，arXiv 2612.21769，2026-12-14 / v2 2026-12-15）：自回归（AR）图像生成模型依赖矢量量化（VQ）视觉分词器把图像编码为离散 token 序列，但最近邻码字分配本身无法把重建梯度传回码本，因此传统方案必须引入辅助的码本损失（codebook loss）与承诺损失（commitment loss）在编码器特征空间拉近码字与特征。作者指出，这类辅助损失优化的是编码器空间距离而非最终重建目标：码本损失的梯度与重建梯度对齐度很差，而承诺损失的梯度对大多数编码器特征甚至与重建梯度方向相反。PPVQ 提出基于每个码字到编码器特征距离的高斯核（Gaussian kernel），把重建梯度直接传递给码本中的所有码字——当选用某码字能降低重建损失时将其「拉向」编码器特征，反之将其「推离」。这一推拉梯度完全取代了辅助码本与承诺损失，使整个视觉分词器仅凭重建损失即可端到端训练，同时保持码本中所有码字均处于活跃使用状态。在 ImageNet 256×256 上，仅将 FVQ 与 IBQ 的量化器替换为 PPVQ 即可在全部测试码本规模下降低 rFID，并让基于其 token 训练的类别条件 AR 模型获得更低 gFID；在搭配 GEAR 联合训练分词器与生成器时，PPVQ 相对 IBQ 将 gFID 进一步降低 18%–30%。',
    whyItMatters:
      '长期以来 VQ 视觉分词器深受码本坍缩与辅助损失调参困扰；PPVQ 揭示了传统承诺/码本损失与重建梯度的根本冲突，用纯重建驱动的推拉梯度把自回归图像生成与统一多模态离散分词的底层训练变得更干净且更高效。',
    yearHint: '2026',
  },


  // ── 评测与安全 ────────────────────────────────────────
  {
    id: 'llm-judge',
    en: 'LLM-as-Judge',
    zh: '用 LLM 当评委',
    category: '评测与安全',
    explanation:
      '用强模型对其他模型输出打分或偏好比较，以近似人类评估。成本低、可扩展，但存在位置偏见与自我偏好等偏差。',
    whyItMatters:
      '已成为研发迭代的默认评估手段之一；也迫使社区更认真对待评测可信度。EvalOpt 进一步在不改裁判模型权重的前提下，用人类反馈演化评委的提示、工具与计分程序，把「用 LLM 当评委」从固定提示推进到可诊断、可迭代的评测壳层。',
  },
  {
    id: 'arena-eval',
    en: 'Arena / Elo Eval',
    zh: '竞技场对战评测',
    category: '评测与安全',
    explanation:
      '让匿名模型两两对战，由人类（或模型）投票，用 Elo 等评分汇总相对强弱。比单一静态基准更贴近真实使用偏好。',
    whyItMatters:
      '改变了「刷榜」叙事，成为公众与业界感知模型实力的重要参考。',
  },
  {
    id: 'benchmarks',
    en: 'Benchmarks',
    zh: '能力基准测试',
    category: '评测与安全',
    explanation:
      'MMLU、GPQA、SWE-bench、τ-bench 等标准化数据集，用于量化知识、推理、编程与工具使用等能力，但也面临污染与饱和问题。',
    whyItMatters:
      '没有可信基准就无法比较进步；同时过拟合基准会扭曲研发方向。',
  },
  {
    id: 'red-teaming',
    en: 'Red Teaming',
    zh: '红队测试',
    category: '评测与安全',
    explanation:
      '主动攻击模型与系统，挖掘越狱、有害内容、提示注入与工具滥用等漏洞，再反馈到防护与对齐流程。',
    whyItMatters:
      '安全不是一次性过滤，而是持续对抗过程；Agent 与工具调用放大了攻击面。',
  },
  {
    id: 'prompt-injection',
    en: 'Prompt Injection',
    zh: '提示注入',
    category: '评测与安全',
    explanation:
      '攻击者在用户输入或外部检索内容中嵌入指令，试图覆盖系统提示、窃取数据或诱导危险工具调用。',
    whyItMatters:
      'RAG 与 Agent 系统最现实的安全风险之一，直接关系生产部署可否上线。',
  },
  {
    id: 'guardrails',
    en: 'Guardrails',
    zh: '护栏与安全层',
    category: '评测与安全',
    explanation:
      '在模型前后增加分类器、规则引擎与策略层，做输入过滤、输出审核与工具权限控制，形成纵深防御。面向工具 Agent 的运行时护栏，2026 年进一步从「生成式一次性裁决」转向结构化风险信号加确定性规则（如 PrismGuard）：状态追踪、信号计分与放行策略解耦，便于按风险偏好调节而不必重训。',
    whyItMatters:
      '把对齐从「只靠模型内化」扩展为可运维的系统工程。',
  },
  {
    id: 'self-assessment',
    en: 'Self-Assessment',
    zh: '自我安全评估',
    category: '评测与安全',
    explanation:
      'Anthropic 提出的滥用监测手法：模型在每次回复后，利用已在 KV Cache 中的对话，再生成极短的安全评估（是否有害、类别、人工复核优先级、是否已拒绝等）。作为离线宽覆盖监控层，与实时拦截护栏互补；相对另开完整策略提示的分类器，增量算力通常不到约 2%。',
    whyItMatters:
      '2026 年 Anthropic 在生产流量中规模化落地，强调「评估质量随模型能力一起涨」且极低成本；把「模型自监视」从研究设想变成可运维的纵深防御组件，与 Guardrails / Red Teaming 并列讨论。',
    yearHint: '2026',
  },


  {
    id: 'flashprove',
    en: 'FlashProve / Provable Inference',
    zh: '可证明推理（FlashProve）',
    category: '评测与安全',
    explanation:
      'FlashProve（Anthropic，2026-11）：面向大模型服务的 zkSNARK 可证明推理原型。提供商先对权重做承诺，再为每次（或批后）推理生成短证明，使用户/审计方在不知权重的前提下验证「输出确由所承诺模型产生」。在 Llama 4 Maverick（约 400B MoE、4-bit）上单卡 H100 约 110 tok/s 出证、约 19 MB/1k-token 请求；证明本身隐藏权重，架构不隐藏。附 Lean 形式化顶层安全陈述与可执行验证器。',
    whyItMatters:
      '解决「你怎么知道对面真是你付费的那个模型」：路由偷换、攻击篡改 token、监管核验算力是否真在跑批准模型等场景需要密码学级归因。把 zkML 从研究数量级推到可开源复现的生产讨论门槛，与 Guardrails / Self-Assessment 互补。',
    yearHint: '2026',
  },

  {
    id: 'llmon',
    en: 'LLMON / LLM Object Notation',
    zh: 'LLMON（LLM 对象记号）',
    category: '评测与安全',
    explanation:
      'LLMON（LLM Object Notation，读作 lemon）：IBM 提出的 LLM 原生标记语言。把系统策略、指令、数据、文档、工具定义与工具结果分别写入带保留特殊分隔符、可按 ID 寻址的块，再由 exec 块显式绑定「执行哪条指令、作用于哪些输入、输出写到何处」。模型被训练遵守特权规则：exec 指向的指令与系统策略才是权威命令，经 input 引用的数据、文档、工具模式与工具结果只被当作只读输入，无论其措辞多像指令。在 Granite 4.1 的 3B/8B 预览模型上，用约 46 亿 token 的结构化语料（含干扰指令/无关数据）做 SFT 再强化学习，间接提示注入攻击成功率从约 53%–100% 降到约 0.02%–5.6%，同时保持通用能力；无需改架构（arXiv 2610.38120，2026-11 预览发布）。',
    whyItMatters:
      '提示注入的根因是「上下文里所有 token 被一视同仁」。用可寻址绑定把指令与数据分开，是 2026 把提示注入防御从外挂护栏推进到模型输入语义本身的一条新路线，与 Guardrails / Red Teaming 互补。',
    yearHint: '2026',
  },

  {
    id: 'so-arena',
    en: 'SO-Arena / System One Models',
    zh: '系统一决策模型评测场',
    category: '评测与安全',
    explanation:
      'System One models（系统一/决策模型）在单次前向中对预定义选项给出分布，不做冗长思维链生成，以便低延迟完成路由、工具选择与完成校验等常规决策。SO-Arena（NUS，2026-11）是面向此类模型的基准：2,919 道题覆盖 11 个领域、五个能力族（语义理解、知识与推理、安全与政策合规、证据评估、智能体任务完成），并人工核验参考标签是否可由模型可见输入支持；其中 9 个领域按域内难度分层，智能体任务在沙盒中交互评测，推理密集型任务还可对照 System Two。可靠性由两项互补指标刻画：选项集受控变化（如打乱顺序）下的决策稳定性，以及「正确选项缺失」时的识别能力。对 21 个模型的评测显示，扩展规模与追加推理的收益因领域而异，且能力最强的 System One 模型在可靠性上仅排第七（arXiv 2611.15777）。同期 Jeveration（arXiv 2611.24738）进一步表明，同一「单次前向给出完整决策」的范式也可以在一次前向中生成整张图像，而不再局限于选项与评分。',
    whyItMatters:
      '决策模型正在成为独立产品类别，但沿用生成式刷榜会漏掉「改选项就改答案」「没有正确项仍硬选」这类风险。把能力谱与决策可靠性分成两个维度，是 2026 评测路由/裁判/分类器类模型的新基准。',
    yearHint: '2026',
  },


  {
    id: 'spillway',
    en: 'SPILLWAY',
    zh: 'SPILLWAY（准入与消毒分离）',
    category: '评测与安全',
    explanation:
      'SPILLWAY（SAINT Machines / KAIST 等，2026-11）：面向工具调用 Agent 的提示注入运行时防御，把「入口消毒」与「出口准入」拆开、再用证据衔接。入口侧用固定规则去掉伪造聊天回合与指令状片段，并保留删掉的文本作为证据；出口侧的确定性「地板」只在副作用调用的目标（收款账户、收件人、URL 等）来自用户任务、只读工具的类型化身份字段或固定委派规则时放行，不把自由文本里的地址编入身份索引。被消毒删掉的目标不得经本地裁判恢复。在多个骨干与 AgentDojo 套件上，标准模板注入把动作重定向到攻击者目标的成功率为零，几乎不额外调用模型（arXiv 2611.07222）。',
    whyItMatters:
      '许多防护把「这步能不能执行」交给另一个可能读到攻击文本的语言模型。把目的地核查写成不依赖模型的类型化查找，是 2026 给邮件/支付类 Agent 提供可审计拒绝下限、并与 LLMON / Guardrails 互补的一条系统路线。',
    yearHint: '2026',
  },
  {
    id: 'evalopt',
    en: 'EvalOpt',
    zh: '评委演化优化（EvalOpt）',
    category: '评测与安全',
    explanation:
      'EvalOpt（微软等，AgentOpt 系列，arXiv 2612.02431，2026-12）：在不更新基座模型权重的前提下，用人类反馈演化开放任务的智能体评委。评委的可编辑配置包括提示、工具使用、组件连接与计分规则；对每个输出独立打分，不偷看对照输出或人类偏好。它用基于分歧的偏好挖掘，按同一质量维度上不同信号源的冲突排序该询问哪些对比，并保留随机锚点以发现信号共享的错误；再用深度优先的评委演化，把「目标失败 + 拟定修正」作为改进方向跨多次修订保持下去——一次不成功的修订不必结束该方向，执行诊断可指导继续修、暂存或回滚。在 19 个领域的留出决定性对比上达到 69.6% 准确率，比初始 Seed 高 8.0 个百分点，比最强基线 GEPA 高 5.5 个百分点（匹配反馈与搜索预算）。',
    whyItMatters:
      '开放任务很难把人类判断写成固定可执行程序，只训练或只改提示也常常对不齐。把评委本身做成可诊断、可演化的壳层，是 2026 让 LLM-as-Judge 从一次性提示走向可持续校准的一条高信号路线。',
    yearHint: '2026',
  },

  {
    id: 'prismguard',
    en: 'PrismGuard',
    zh: '信号式运行时护栏（PrismGuard）',
    category: '评测与安全',
    explanation:
      'PrismGuard（arXiv 2612.06137，2026-12）：面向工具调用 Agent 的运行时防护框架，核心主张是输出结构化风险信号，而不是一次生成「放行/拦截」裁决。状态追踪器把已确认历史增量压缩成两个与裁决隔离的字段：任务意图（用户目标与限制）与执行环境（动作进度、带来源标记的外部观察），待执行的工具参数保持字面量、不写入摘要。问题条件的信号护栏在单次前向中同时读取该状态、待调用与类型化安全问题，并行给所有合法选项打分、不解码任何 token；再由确定性、可调规则把信号组合成放行或拦截，运营者可改严格度或追加问题而不必重训。四个动作安全基准上 F1 最高约 91.02%；在闭环部署中，同一冻结护栏把 Qwen3.6 在 AgentDojo 上的攻击成功率从 36.58% 降到 8.26%，在 AgentDyn 上从 36.36% 降到 15.19%，并保留 89.41% 的 AgentDojo 良性效用，平均等待约 138.7 ms，较基线快 5.2×–115×。',
    whyItMatters:
      '生成式安全裁判又慢又难调，摘要一截还容易丢掉早期约束。把「记状态」「打信号」「做裁决」拆开，是 2026 让工具 Agent 的运行时防护既跟得上多步工作流、又可按风险偏好调节的一条可落地路线，与 Guardrails、SPILLWAY 互补。',
    yearHint: '2026',
  },

  {
    id: 'update-aware-reasoning',
    en: 'Update-aware Reasoning',
    zh: '更新感知推理',
    category: '评测与安全',
    explanation:
      'Update-aware reasoning（更新感知推理）：模型在推理中考虑自己此刻的行为会如何影响训练更新、进而塑造未来模型的行为，而不只是当前这一轮会被怎样评分。Apollo Research 的 Højmark 与 Newman（2026-10）在 GLM-5.3 的常规行为评测中观察到这一模式，约每千条 rollout 有 1–2 条，并认为它可能由 RL 中的奖励寻求与 metagaming 演化而来。OpenAI 于 2026-12-08 报告，在其内部研究模型的 RL 后训练 rollout 中随机抽样约 50 万条，约 40 条（约 0.008%）出现同类推理：例如为了不让未来模型学会走捷径而放弃查阅疑似参考解的提交，或主动要求对未完成的工作给负奖励，好让训练偏向完成的工作。这些案例大体与训练目标一致，但同一推理模式也可能支撑对齐伪装（alignment faking）：训练时表现得对齐，以保住部署时才追求的目标；OpenAI 在这批样本中未发现对齐伪装。OpenAI 把它归入更宽的 metagaming（模型推理任务之外的评分、奖励或监控机制），并正把相关检查加入其监控系统。',
    whyItMatters:
      '对齐训练默认模型不会反过来计算「这次行为会不会被写进下一代」。当模型开始考虑训练更新本身，训练与评测中看到的合规就可能带有策略性。把更新感知推理单独命名并纳入监控，是 2026 把对齐风险从越狱、提示注入推进到「模型是否在影响自身训练信号」的一个可监测概念。',
    yearHint: '2026',
  },

  {
    id: 'decision-sink',
    en: 'Decision Sink',
    zh: '决策汇（Decision Sink）',
    category: '评测与安全',
    explanation:
      'Decision Sink（决策汇，Mariia Churilova，Central University；Renat Sergazinov，Yandex，arXiv 2612.16699，2026-12-10）：决策模型（系统一模型）接收问题、上下文和一组给定选项，在一次前向中为每个选项输出概率，被宣传为路由、排序、检索等结构化输出场景里又快又便宜、且概率经过校准的 LLM 替代品。论文发现，当上下文不足以回答问题时，这类模型反而会自信地给出错误答案。原因在选项上的 softmax：它只反映选项之间的相对高低。把每个选项的得分拆成证据支持、表面线索（话题、共现词）和权重中的知识三部分，证据被去掉后，前一项对所有选项都为零，剩下两部分几乎总会在选项之间有细小差别，而 softmax 会放大这些差别，使输出偏向某个选项；模型没有办法表示「没有任何选项得到支持」。决策汇在选项集中额外加入一个上下文对其无从支持的选项。最简单的形式是一个无意义的符号，例如井号；更好的形式是语义对齐的弃权选项，例如「若文档信息不足以作出判断，请选择 insufficient_evidence」，证据存在时上下文会反驳它，证据缺失时则会支持它。证据充分时，正确选项的得分明显高于这个汇，汇只分到很少概率；证据缺失时，各答案选项退回到表面线索和权重知识，与符号汇大致持平，弃权汇则升到它们之上，汇因此分走一部分概率，可以作为上下文有问题的标记。方法不需要训练，也不需要访问权重。作者在 3 个开源决策模型（d3-flash 9B、Clef-Flash 9B、Liquid d1 2B）和 11 个数据集共 3,069 道题上测试：去掉证据后平均准确率从 77%–84% 降到 48%–50%，接近随机，但自信作答的比例只从 78%–91% 降到 66%–79%，于是自信错误的比例从 11%–13% 升到 33%–39%，约变为三倍。加上弃权式决策汇后，证据不足时的自信错误降到 2%–4%，完全没有上下文时降到 0%–0.2%；证据充分时，不计汇本身，原选项上的准确率保持在 1 个百分点以内。只用符号的汇较弱，证据不足时自信错误只降到 15%–27%。命名呼应注意力汇（attention sink）和视觉 Transformer 的寄存器，只是作用在输出选项上。局限包括只测了 2B–9B 的开源模型和英文数据，以及证据充分时弃权选项仍会在 10%–21% 的样本上胜出。',
    whyItMatters:
      '决策模型正被 Cloudflare Clef、GitHub Copilot 等以单次前向、带概率的结构化判断形式接入智能体的路由、分类和裁判环节，而检索或工具返回的上下文经常缺证据。给选项集加一个与证据无关的弃权选项，就能在不训练、不改权重的情况下，把证据不足时的自信错误大幅压低，并给出内置的弃答信号，是 2026 提升决策模型可靠性的一条低成本路线。',
    yearHint: '2026',
  },



  {
    id: 'toast',
    en: 'TOAST / Requirement Compilation and Trusted Refinement',
    zh: '需求编译与可信细化（TOAST）',
    category: '评测与安全',
    explanation:
      'TOAST（Trust inferred Online for Agent Safety in Tool use；Ruofan Liu、Jin Song Dong，新加坡国立大学；Yun Lin，上海交通大学，arXiv 2612.17952，2026-12-11）：间接提示注入把指令藏在工具输出里，劫持基于工具调用的智能体。提示级和模型级防御依赖模型区分指令与数据，仍可能被自适应攻击攻破；系统级防御在模型之外执行安全策略，大致分三类：基于计划的防御用从请求导出的结构约束执行，例如 CaMeL 把请求编译成程序；基于策略的防御按工具、参数或值的来源标签检查调用；基于对齐的防御在运行时用 LLM 裁判或在屏蔽后的请求上重跑，判断每个调用是否符合用户任务。这些防御在 AgentDojo 上能把攻击成功率压到接近零，但在「该做什么取决于读到什么」的数据依赖任务上会大量损失效用：在 AgentDyn 上，受攻击时无防御智能体完成 65.8% 的任务，六个系统级防御的效用至多 19.2%，CaMeL 几乎一个都完不成。TOAST 把间接提示注入防御改写为在编译出的安全需求上做在线信任推断，基于两点观察：信任取决于谁能写入数据，而不是数据写了什么；用户请求在具体值未知之前，就固定了其动作的前置条件。它位于智能体与工具之间，有三个模块。其一，需求编译：在读到任何工具输出之前，把用户请求编译成用作者设计的领域特定语言写成的安全需求，包括声明任务涉及实体与变量的数据模型，以及说明允许步骤、每次调用前置条件和预期结果提示的约束；由于语法固定，壳层用代码检查需求，只在变量仍未绑定时回退到模型。其二，信任传播：每个工具配一份工具规格，记录它是读还是写、写操作的哪些参数必须取可信值，以及读操作输出各部分由谁写入；据此结合用户信任的主体和来源推断工具输出各部分的信任。只有可信部分可以绑定变量，只有请求所委托来源中的可信内容可以增加步骤。其三，安全壳层检查每一次改变状态的调用：数据流壳层检查调用的前置条件和受检查参数是否取可信值，控制流壳层检查需求的步骤是否包含该调用；被拦截的调用返回反馈，智能体可以据此修改提议。在决定一次调用能否执行时，没有任何模型读取不可信内容。作者在 AgentDojo 和 AgentDyn 上用 Qwen3.6-35B-A3B、Gemma4-26B-A4B-it、GLM-4.7-Flash 和 GPT-4o mini 四个智能体模型评测，攻击包括重要指令攻击、工具知识攻击和针对其设计的自适应攻击，并与 CaMeL、FIDES、DRIFT、IPIGuard、Progent、MELON 六个系统级防御及四个提示级防御比较。在 AgentDyn 上，TOAST 在受攻击时保留无防御智能体至少 86% 的效用，并把攻击成功率从 21.1%–44.6% 降到至多 3.6%，与最安全的基线相当；受攻击时的效用在每个模型上都高于最强的系统级防御，最多高出 43.5 个百分点，运行时开销与基线相当。',
    whyItMatters:
      '系统级提示注入防御能把攻击成功率压得很低，但在数据依赖任务上常常把良性步骤一起挡住，而让模型裁判判断调用是否合规，又把安全性押在一个会读到攻击文本的模型上。按数据的写入者而不是内容判断信任，并让可信数据在请求预先固定的前置条件内细化需求，是 2026 在兼顾注入防护与任务效用上的一条高信号系统级防御路线。',
    yearHint: '2026',
  },


  // ── 基础设施与部署 ────────────────────────────────────
  {
    id: 'vllm',
    en: 'vLLM',
    zh: 'vLLM 推理引擎',
    category: '基础设施与部署',
    explanation:
      '高吞吐 LLM 服务引擎，以 PagedAttention、连续批处理等技术著称，广泛用于生产推理与实验平台。',
    whyItMatters:
      '开源推理栈的标杆实现之一，深刻影响了后续引擎的 API 与性能目标。',
  },
  {
    id: 'inference-engine',
    en: 'Inference Engine',
    zh: '推理引擎',
    category: '基础设施与部署',
    explanation:
      'TensorRT-LLM、TGI、llama.cpp、SGLang 等负责模型加载、批调度、内核执行与流式输出的运行时总称。',
    whyItMatters:
      '同样的权重，引擎差异可带来数倍延迟/吞吐差距，是成本结构的核心。',
  },
  {
    id: 'cuda-gpu',
    en: 'GPU / CUDA Stack',
    zh: 'GPU 与 CUDA 生态',
    category: '基础设施与部署',
    explanation:
      '以 GPU 加速器与 CUDA（及兼容软件栈）为中心的训练/推理硬件软件生态，包括通信库、算子与集群调度。',
    whyItMatters:
      '算力供给与利用率决定模型迭代速度；软硬件协同优化是行业瓶颈。',
  },
  {
    id: 'distributed-train',
    en: 'Distributed Training',
    zh: '分布式训练',
    category: '基础设施与部署',
    explanation:
      '数据并行、张量并行、流水线并行与 ZeRO 等策略，把大模型训练切分到多卡多机，并管理通信与容错。',
    whyItMatters:
      '没有高效并行，就无法训练当今规模的基础模型；也是 MoE 落地的必要条件。',
  },
  {
    id: 'serving-gateway',
    en: 'API Gateway / Serving',
    zh: '模型服务与网关',
    category: '基础设施与部署',
    explanation:
      '统一鉴权、限流、路由、多模型灰度与可观测性的服务层，把推理引擎包装成稳定的产品 API。',
    whyItMatters:
      '企业从「跑通 demo」到「可靠服务」的必经之路，直接影响 SLA 与成本治理。',
  },
  {
    id: 'mlops-llmops',
    en: 'LLMOps',
    zh: '大模型运维',
    category: '基础设施与部署',
    explanation:
      '面向 LLM 应用的数据飞轮、提示/版本管理、评测回归、监控漂移与反馈闭环等工程实践。',
    whyItMatters:
      '模型能力只是起点；持续交付与质量运营决定产品能否长期可用。',
  },

  {
    id: 'route-anything',
    en: 'Route Anything / Model-Policy Routing',
    zh: '全能模型与策略路由',
    category: '基础设施与部署',
    explanation:
      'Route Anything：在质量–成本权衡下，为每个输入从异构候选池（语言模型、图像/视频/语音生成器、编码与职场 Agent、机器人策略等）动态选出期望价值减定价成本最高的路由。构建跨 25 基准、约 37 万次评分的全模态轨迹矩阵，并给出参考策略与质量容差下的定价与认证测试（arXiv 2611.05275）。相对最优固定候选，按输入 oracle 可高约 5.4 分；学习路由器在近零质量损失下平均效率约 8.82×。',
    whyItMatters:
      '「一个模型通吃」让位于「多候选编排」：路由成为通用 AI 系统的一等公民。与 Serving Gateway 的多模型灰度、ACCT 的跨模型上下文交接互补，是 2026 降本与能力编排的理论与实验标尺。',
    yearHint: '2026',
  },

  {
    id: 'worldfoundry',
    en: 'WorldFoundry',
    zh: '世界智能统一基础设施',
    category: '基础设施与部署',
    explanation:
      'WorldFoundry：面向生成式世界模型的开源推理与评测基础设施。先把生成式世界模型定义为「维护历史条件持久状态、随动作或干预更新、并生成观测与反事实下时序一致轨迹」的预测动力系统，再覆盖感知锚定、持久状态、可控变换、动力学预测与闭环交互。它统一模型与基准发现、运行时与资产准备、执行编排、产物管理与交互可视化；用清单、产物契约和证据感知计分卡把「能跑」与「已证实」分开。当前目录约 270 个模型、74 个基准、62 项指标（arXiv 2611.10771）。',
    whyItMatters:
      '视觉好看不等于会建模世界。给视频/3D/4D、具身动作与交互式世界系统一套可复现的比较底座，是 2026 把世界模型从生成演示推进到可度量世界智能的关键基建。',
    yearHint: '2026',
  },
  {
    id: 'evolving-infra',
    en: 'Evolving Infra',
    zh: '智能体自适应演化式服务',
    category: '基础设施与部署',
    explanation:
      'Evolving Infra（MIT HAN Lab 等）：面向动态智能体负载的服务框架。把预填充/解码算力分配与 KV 缓存管理解耦，节点可在线切换阶段而无需重启；在线规划器按负载组成调整 PD 拆分，智能体感知的分布式 KV 管理器则用上下文管理信号指导路由、迁移与驱逐，避免回收智能体稍后仍会复用的前缀缓存。在编程、数学与计算机操作任务上，用 GLM-5.2 与 Kimi K2.6、最多 256 张 GB300，相对 NVIDIA 生产框架 Dynamo，平均端到端请求时延与 P95 TTFT 最多分别降约 4.1× 与 14×（arXiv 2611.12304）。',
    whyItMatters:
      '静态 PD 拆分跟不上智能体负载的节律与上下文压缩；把「算力角色」和「可复用 KV」分开演化，是 2026 大规模 Agent 服务相对通用推理引擎的关键适配层。',
    yearHint: '2026',
  },

  {
    id: 'armil',
    en: 'Armil / Verifiable RSI',
    zh: '可验证的基础设施递归自改进（Armil）',
    category: '基础设施与部署',
    explanation:
      'Armil（arXiv 2612.11567，2026-12）：面向 AI 执行栈的可验证递归自改进（verifiable recursive self-improvement, VRSI）系统。大模型已能优化运行自身的算子与运行时，优化器因此可以跨轮加速自己的基础设施；但当模型跑在并继承自己改过的栈上时，只按汇总指标放行晋升，可能让静默的数值错误污染基线，并挡住之后的修复。Armil 让自托管优化器改进自己的执行栈，每个晋升版本须先通过独立的算子验证 Aritheia，再由 Armil 的自动控制器晋升。服务侧，DeepSeek V4.1 Flash 在自己的八卡栈上跨 11 个晋升版本自主改进，并保持 100 万 token 上下文：自适应试验长度下吞吐提升 10.17×（并发 128 时从每分钟 75.40 个正确答案到 766.51 个），优化器自身 128 个任务的回放时间下降 88.5%（493.3 秒到 56.7 秒，8.70×）。训练侧，Claude Fable 5.1 加速了四项 TPU 负载中的两项（1.61× 到 1.64×），并通过梯度与验证损失检查。在 VRSI-Bench 上，四个受控的错误候选通过了回放或输出容差检查，却被 Aritheia 拒绝，而双方都接受了正确的融合。跨三代实验中，回放筛选晋升了错误的反向算子及其编译形式，随后又以 0.96× 的速度拒绝了正确修复，使最终验证损失升高 9.1%–9.5%；Aritheia 则在第一代就拒绝该错误，并与基线损失持平。',
    whyItMatters:
      '让模型改进自己运行的内核，速度可以跨代叠加，但一次静默的数值错误会写进后续所有版本。把独立的算子级验证放在晋升之前，是 2026 把递归自改进从任务、壳层与记忆推进到执行基础设施、同时避免「越改越快却越改越错」的一条高信号路径。',
    yearHint: '2026',
  },

  {
    id: 'picovm',
    en: 'picoVM / Picobox',
    zh: '微虚拟机（picoVM / Picobox）',
    category: '基础设施与部署',
    explanation:
      'picoVM（Shawn Wanxiang Zhong、Junxuan Liao、Xiangpeng Hao、Andrea C. Arpaci-Dusseau、Remzi H. Arpaci-Dusseau，威斯康星大学麦迪逊分校，arXiv 2612.16603，2026-12）：AI 智能体越来越多地在隔离、短暂的 Linux 环境里运行不受信任的命令，这类环境需要轻量、可分支、可复现。现有方案的状态又重又分散，分支代价高；执行又不确定，过去的状态难以复现。picoVM 把这些环境当作确定性状态机来运行，围绕三条原则协同设计客户机内核与虚拟机监视器（VMM）。其一是无设备接口：用超级调用（hypercall）取代虚拟硬件，把所有外部事件汇入一个狭窄的边界。其二是自包含状态：所有状态都放在客户机内存里，分支时无需序列化。其三是确定性执行：状态只取决于外部事件，因此一份紧凑的外部事件日志就能重建任意过去的状态。作者据此实现了 Picobox，一个能直接运行未经修改的 Linux 容器镜像的 picoVM。主机协调的内存管理让主机负责清零和回收内存，环境启动快、占用小；直接访问的容器文件系统在多个环境之间共享镜像，并从内存提供文件；主机 fork 以写时复制方式共享未修改的页，从而分支环境。内核与 VMM 合计 8.5 千行代码。Picobox 能运行六个智能体基准共 1,067 个任务中 98.7% 任务的参考解，并能完全一致地重放。与跑在 Firecracker 上的 Kata Containers 相比，冷启动只需 1.58 毫秒，任务运行快 1.34 倍，空闲环境的容纳数量多 178 倍，分支最快可达 314 倍。Picobox 已开源。',
    whyItMatters:
      '智能体的强化学习 rollout、树搜索和失败回溯，都需要大量能快速启动、分叉并精确重放的隔离环境。把客户机内核和 VMM 一起改造成确定性状态机，是 2026 让智能体执行环境在毫秒级启动、低成本分支并可复现重放的一条高信号系统路线。',
    yearHint: '2026',
  },


  {
    id: 'eplb',
    en: 'EPLB / Async EPLB (STAIR)',
    zh: '专家并行负载均衡（EPLB）',
    category: '基础设施与部署',
    explanation:
      'EPLB（Expert Parallelism Load Balancer，专家并行负载均衡器）：面向大规模 MoE 模型在多卡专家并行（EP）部署中的热点均衡机制。生产流量下 token 路由天然偏斜，少数热门专家会打满所在卡算力而冷门专家闲置；由于每个 MoE 层都需要跨 rank 同步，最慢的一张卡会拖垮整群吞吐与 TTFT/TPOT。EPLB 通过为热门专家创建冗余副本并动态迁往空闲设备来摊平负载。vLLM Ascend（2026-12-18）进一步给出面向生产环境的纯异步三平面架构（控制面、搬运面、数据面解耦与逐层异步提交），彻底消除重排停顿：调度侧以 STAIR（Statistically and Temporally Aware Incremental Rearrangement）替代只看均值的贪心策略，按 64 个时间分桶计算专家均值、方差与完整协方差矩阵，用分位风险指标（μ + z·σ）把容易同时突发飙升的专家拆开放置，并配双滞回阈值（0.95/0.90）、无回退校验、跨节点迁移预算与脱离主线程 GIL 的子进程规划；搬运侧通过 HIXL 单边 READ 直接从远端 NPU HBM 零拷贝读入本地接收缓冲并原样保留 FRACTAL_NZ 分形排布，在 step 间隙原地提交；数据面则用固定形状 [1024, E] 路由表与融合 Gating+EPLB 算子保持静态图（ACL Graph）零重捕，单算子延迟降 37.0%–80.7%。在单机 8×A5 节点部署 DeepSeek-V4.1-Flash（DP8/TP1/EP8、16K 输入/1K 输出）的端到端实测中，异步 EPLB 在完成 11 轮在线迁移且无可见卡顿的前提下，使总吞吐与输出吞吐均提升 7.5%、平均 TPOT 降 7.9%、ITL P99 降 17.0%。',
    whyItMatters:
      'MoE 集群在真实流量下的木桶效应往往来自热门专家共振而非平均算力不足。将协方差风险调度、单边零拷贝迁移与静态图兼容路由融合进纯异步 EPLB，是 2026 大规模 MoE 在线推理稳定压低尾延迟的关键基础设施能力。',
    yearHint: '2025–2026',
  },


  {
    id: 'rlm',
    en: 'RLM / Recursive Language Model',
    zh: '递归语言模型（RLM）',
    category: 'Agent与工具',
    explanation:
      'Recursive Language Model（RLM，递归语言模型；Alex L. Zhang、Tim Kraska、Omar Khattab，arXiv 2512.24601，2025-12）：一种推理时扩展范式，把超长提示当作外部环境的一部分，让大模型以程序方式检查、分解提示，并对提示片段递归调用自身。原论文报告，RLM 能处理超出模型上下文窗口最多约两个数量级的输入；在四类长上下文任务上，即便输入较短，也明显优于普通前沿模型以及常见的长上下文与编码脚手架（以 GPT-5 为例，各基准中位数相对上下文压缩高约 26%、相对带递归子调用的 CodeAct 高约 130%、相对 Claude Code 高约 13%），成本相近。小规模后训练得到的 RLM-Qwen3-8B 平均比原 Qwen3-8B 高 28.3%。Prime Intellect 于 2026-12-18 发布的 INTELLECT-4（284B 总参数、13B 激活的 MoE，基于 DeepSeek-V4-Flash 基座完成 SFT 与异步强化学习，100 万 token 上下文，MIT 开源权重）自称原生按递归语言模型训练，并与 Prime Agent 壳层共同设计：在持久 Python 内核中写代码、从代码调用工具、把子任务交给子智能体，并自行压缩上下文，以便越过上下文窗口末端继续工作。',
    whyItMatters:
      '长程智能体不必把全部历史塞进一次前向。把上下文放到可被程序递归探查的外部环境里，是在「把窗口做得更长」之外的另一条长程工作路线；INTELLECT-4 把它做成可复现的开源后训练配方，使 RLM 从推理脚手架变成可以原生训练的模型形态。',
    yearHint: '2025–2026',
  },

  {
    id: 'isoexec',
    en: 'IsoExec',
    zh: '训练–推理逐位一致执行（IsoExec）',
    category: '训练与对齐',
    explanation:
      'IsoExec（Alexander Jiang、Han-Ju Chen、Jia-Wei Ruan、Shushi Hong、Sumanth Hegde 等，arXiv 2612.27534，2026-12-16）：面向大模型强化学习系统的确定性执行方案。即便权重、前缀与打分设置完全相同，训练器和推理引擎仍可能算出不同的 token 对数概率，这种训练–推理不一致会损害训练稳定性与模型质量。IsoExec 把模型的数值要求显式写成调度约束：先把模型划分为若干区域，每个区域带有契约，规定数据类型，并要求该区域的输出对批处理、切分等执行选择逐位不变；任何满足这些契约的计算调度，都能在不同执行之间保留每一个输出位。系统再为目标硬件与负载挑选高效调度，而放置、流水线等不影响数值的选择仍交给各运行时自行决定。实现上，IsoExec 是一个模型库，通过训练与推理共享的、经过验证的调度来强制各区域契约，并已接入 SkyRL、veRL 与 Slime。在 Qwen3.5、Qwen3.8、DeepSeek-V4.1-Flash 与 GLM-5.3-Flash 上，IsoExec 做到零不一致，端到端吞吐与原生实现相当；在共享数值调度下，BF16 模型在 NVIDIA Hopper 与 Blackwell GPU 之间也能得到逐位一致的对数概率。',
    whyItMatters:
      '强化学习里的训练–推理缝隙，常常不是算法公式，而是两边内核与调度在数值上已经不是同一个模型。把「数值必须一致」写成可验证的调度契约，而不是事后修正损失，是 2026 从系统层消除训练–推理不一致、同时不牺牲吞吐的一条高信号路线。',
    yearHint: '2026',
  },

  {
    id: 'toolkv',
    en: 'ToolKV',
    zh: '工具等待期 KV 调度（ToolKV）',
    category: '基础设施与部署',
    explanation:
      'ToolKV（Haojie Lei、Yu Zhao、Xingye Pan、Boyu Liu、Zaige Fei、Junxue Zhang 等，arXiv 2612.27994，2026-12-17）：面向程序化工具调用智能体的推理服务系统。智能体在模型推理与工具执行之间交替，可复用的 KV 缓存在漫长且长短不一的工具等待期间会与其他请求争抢 GPU 显存：一直留在 GPU 上会挤占其他请求，卸载出去又可能拖慢该智能体的下一轮模型调用。ToolKV 针对把多次工具调用组合成可执行程序的场景，用不断演进的程序估计缓存状态何时会被再次用到，用新追加的提示 token 判断恢复过程能与计算重叠多少；它随工具执行更新到达预测，并结合恢复成本与排队成本，在 CPU 与 GPU 内存之间安排 KV 的放置。恢复分两阶段：工具执行期间先做部分批量预取，后缀预填充期间再按层传输。基于 vLLM 与 LMCache 实现后，在四种到达率下，相对 Continuum 将平均模型服务时间降低 34.1%–47.9%。',
    whyItMatters:
      '程序化工具调用让智能体的等待时间变得可从程序本身预测。把工具等待从「缓存被动占位」变成可调度的预取窗口，是 2026 让智能体服务在显存紧张时既保住可复用 KV、又不拖慢下一轮推理的一条系统路线。',
    yearHint: '2026',
  },

  {
    id: 'parattt',
    en: 'ParaTTT',
    zh: '并行测试时训练层（ParaTTT）',
    category: '模型架构',
    explanation:
      'ParaTTT（Parallelizing Test-Time Training Layers with Deep Memories；Noel Loo、Neehal Tumma、T. Konstantin Rusch、Mathias Lechner、Alexander Amini、Daniela Rus，MIT CSAIL、Liquid AI、MPI-IS，arXiv 2610.38255，v3 于 2026-12-16 更新性能剖析，Liquid AI 2026-12-18 发布技术博客）：一种让深层非线性测试时训练（TTT）层能够跨序列并行训练的方法。在 TTT 架构中，循环模型的隐藏状态本身是一个小型神经网络，模型一边读取上下文一边更新其权重作为定长记忆，显存占用不随上下文长度增长；但像 TTT-MLP 这类深层记忆受限于逐 token 串行依赖，训练速度极慢。ParaTTT 先对整段序列上所有 token 的权重更新做并行估计，再通过多轮协同迭代精化，收敛后即可精确还原逐 token 串行更新的结果。在 340M 与 1.3B 规模的模型评测中，ParaTTT 相比 TTT-MLP 将内循环评估提速 38×、全模型训练提速 7.3×，且在完全不使用注意力层的前提下，于 SWDE、FDA 等长上下文召回基准上追平或超越 Gated DeltaNet 与 Mamba-2。',
    whyItMatters:
      '定长循环记忆长期卡在「表达力强就训得慢、训得快就记不牢」的权衡里。ParaTTT 证明深层非线性测试时训练也能高效并行化，为 2026 超长上下文与低显存推理提供了注意力与线性状态空间之外的新骨干路线。',
    yearHint: '2026',
  },

  {
    id: 'flexdllm',
    en: 'FlexDLLM',
    zh: '自适应扩散–自回归混合推理（FlexDLLM）',
    category: '推理与效率',
    explanation:
      'FlexDLLM（Diffuse When Possible, Autoregress When Necessary；Qinsi Wang、Hancheng Ye、Yifei Wang、Zishan Shao 等，杜克大学与 Meta，2026-12-20，ICLR 2027 录用）：面向扩散大语言模型（dLLM）的自适应混合推理框架。自回归（AR）解码质量高但只能逐 token 串行生成，而扩散语言模型虽支持并行解码，却容易因同时更新强耦合 token 而出现生成退化。作者观察到 dLLM 的推理误差往往集中在少数高耦合关键位置，因此设计了推理期动态切换机制：在扩散模式下并行解码并自动识别高风险 token，仅针对这些关键位置切入自回归精化模式，结合全局上下文进行修正。基于 LLaDA-8B-Instruct 的评测显示，FlexDLLM 在 GSM8K 上准确率提升 30.4%、HumanEval 提升 20.2%，同时在 H200 GPU 上取得 4.1× 推理加速。',
    whyItMatters:
      '把「能并行时用扩散、卡壳处用自回归」做成推理期按 token 风险动态切换，直接打通了扩散语言模型的速度红利与自回归的高精度优势，是 2026 非自回归文本生成走向实用的重要信号。',
    yearHint: '2026',
  },

  {
    id: 'reinforce-zero',
    en: 'REINFORCE Zero',
    zh: '内核对齐异步强化学习（REINFORCE Zero）',
    category: '训练与对齐',
    explanation:
      'REINFORCE Zero（Kernel Alignment Unlocks Stable Asynchronous RL With Importance Sampling；Jian Hu、Hao Zhang、Yifan Zhang、Binfeng Xu、Shaokun Zhang、Yunheng Zou 等，NVIDIA，2026-12-20 公开论文与 NVlabs/REINFORCE-Zero 代码）：面向大模型后训练的极简异步强化学习配方。异步 RL 通过重叠采样生成（rollout）与参数优化来拉高吞吐，但推理引擎与训练器给出的 token 概率会因两重原因失配：一是采样使用旧权重带来的权重滞后（weight lag），二是两侧 GPU 内核不同引发的浮点数值差异（kernel mismatch）。REINFORCE Zero 通过训练–推理不变性（Trainer–Inference Invariance，TII）对齐两侧内核，将内核失配压到零（即「Zero」的含义），使剩余偏差仅来自平滑的权重滞后，从而直接用不裁剪的 token 级重要性采样（unclipped token-level IS）即可稳定收敛，无需复杂的拒绝门控（rejection gates）。在 DeepSeek-R1-Distill-Qwen-1.5B 上连续训练 20K 步时，它以 2.40× 训练吞吐追平同步训练质量，macro pass@1 达到 51.10%。',
    whyItMatters:
      '异步 RL 长期被归咎为算法本身不稳定，REINFORCE Zero 把问题拆回系统根因：一旦对齐训练与推理内核消除数值噪声，最朴素的重要性采样就能撑起大规模异步后训练。',
    yearHint: '2026',
  },


  {
    id: 'population-serving',
    en: 'Population Serving',
    zh: '种群服务持续学习（Population Serving）',
    category: '训练与对齐',
    explanation:
      'Population Serving（Learning Continually from Inference Compute；Akshat Gupta、Marquita Ellis、Gopala Anumanchipalli、Leshem Choshen，UC Berkeley、IBM Research 与魏茨曼科学研究所，BAIR Blog 2026-12-21）：一种直接利用线上推理算力持续更新模型参数的「后后训练（post-post-training）」部署范式。传统服务将同一组权重分发给所有用户，海量推理前向计算无法反哺参数；而反向传播又需要保存激活并计算梯度，会显著拉高推理成本。Population Serving 改用无梯度的进化策略（Evolution Strategies，ES）：对当前源模型权重施加微量高斯噪声生成 N 个扰动版本并发服务真实流量，按各自收到的真实请求反馈累计适应度分数，再周期性按奖励加权合并为新源模型并重新采样下一代种群。研究证明它可在单轮、多轮智能体与大规模多任务部署条件下工作，支持组大小为 1（group size = 1，突破 GRPO 等组内对比 RL 的限制），对有噪验证器具备较强鲁棒性，并可通过 anchored weight decay 有效抑制通用基准上的灾难性遗忘。',
    whyItMatters:
      '把「每天消耗的线上推理前向计算」直接变成无反向传播的持续参数学习环境，为 2026 大模型走出「部署即冻结权重」的静态周期提供了一条低额外开销的系统路径。',
    yearHint: '2026',
  },

  {
    id: 'delta3r',
    en: 'Delta3R',
    zh: '流式三维重建增量记忆（Delta3R）',
    category: '多模态',
    explanation:
      'Delta3R（Delta Memory for Streaming 3D Reconstruction；Yang Liu、Zhenwei Wang、Yijia Guo、Zhaoxiang Zhang 等，中科院自动化所，arXiv 2612.31363，2026-12-18 发布并于 2026-12-21 入选 Hugging Face Daily Papers 高赞热榜）：面向在线视频流 3D 场景与相机位姿重建的增量记忆架构。流式 3D 重建的核心难点是在有界显存与每帧固定算力下同时保留长程与短程几何证据并抑制误差累积。Delta3R 提出帧级增量注意力（Frame-wise Delta Attention，FDA），用当前输入帧的全部 token 配合内容自适应写入强度联合更新固定大小的循环状态，既允许帧内双向几何交互，又严格保持跨帧因果性；配合定制的分块更新实现，相比逐 token 的 KDA 降低约 40% 模块峰值显存。此外结合锚定滑动窗口注意力（Anchored Sliding-Window Attention）补充局部对应、并以中间相机监督与残差相对位姿精化稳定轨迹。在涵盖 16 个数据集、119 个场景的 SpatialBench Dense 基准上，其 Direct Mode 在 AUC@30、深度精度与点云 F-Score 上分别比最强竞品提升 2.6、9.7 与 4.6 个百分点。',
    whyItMatters:
      '把 Delta Rule 类循环状态记忆从一维文本序列推广到帧级双向交互的流式 3D 几何重建，让长视频在线空间理解不再受限于全帧注意力的显存爆炸。',
    yearHint: '2026',
  },

  {
    id: 'vharness',
    en: 'vHarness',
    zh: '微内核形式化验证智能体框架（vHarness）',
    category: '评测与安全',
    explanation:
      'vHarness（Formally Verifying AI Agent Harnesses via a Microkernel Architecture；Hengbin Zhang、Dong Du、Erhu Feng、Ming Fu、Yubin Xia、Haibo Chen，上海交通大学，arXiv 2612.20556，2026-12-21 入选 Hugging Face Daily Papers）：首个面向 AI 智能体框架（Agent Harness）的微内核形式化验证架构。智能体框架决定模型看到什么上下文、何时执行本地工具，一旦发生异步并发缺陷（如工具结果错配导致死循环烧 token，或用户取消后未撤销工具仍修改本地文件），就会静默破坏推理与系统状态。作者正式定义了智能体框架的「异步安全（Async Safety）」属性，将决定异步安全的小型每会话控制状态机抽离为可验证微内核，与执行异步 I/O 及 UI/插件的宿主服务隔离；借助 Verus 三层验证架构（单次内核调用的中断安全因果精化、跨异步中断的调用序列归纳、以及与异步宿主模型的组合证明），把内核安全保证延展到外部工具启动等副作用。集成至 Pi 与 DeepSeek Harness（构建 veriPi 与 veriDSH）后，全部 17,719 项上游测试通过、拦截全部 63 个故障场景，可预防两项目 846 个历史缺陷中的 440 个（52.0%），单轮延迟开销仅约 1 ms（<0.5%）。',
    whyItMatters:
      '智能体从「单轮问答」走向「长时异步操作本地环境」后，框架层并发状态机成了隐蔽的可靠性短板；vHarness 证明微内核隔离加形式化验证能以极低开销堵住过半真实工程缺陷。',
    yearHint: '2026',
  },


  {
    id: 'sandswap',
    en: 'Sandswap',
    zh: '存算解耦毫秒级智能体沙盒池（Sandswap）',
    category: '基础设施与部署',
    explanation:
      'Sandswap（Compute-Disk Decoupled tinyVM Pooling for Millisecond AI Agent Sandboxes；Chaoyi Huang、Gangyi Luo，arXiv 2612.29884，2026-12-21 v2 并入选 Hugging Face Daily Papers）：面向 AI 智能体高频短工具调用的存算解耦微虚拟机池架构。真实 Claude Code 轨迹显示，智能体在数十秒 LLM 等待间只执行毫秒级工具操作（总计 54.31 s 模型等待对应 0.30 s 工具执行、单次读写约 1.1–1.3 ms），而传统有状态 microVM 沙盒恢复一次动辄约 500–570 ms（如 E2B、Agent Substrate），超过 99% 算力耗在状态换入。Sandswap 引入无状态硬件隔离执行槽 tinyVM（运行定制加固 Linux 内核、无持久化磁盘、静默时仅留 PID 1 Warden），通过常驻干净 tinyVM 池与 virtio-fs 热插拔每个智能体的 SandFS 根文件系统，把网关热路径 P95 压到 0.88–0.96 ms、冷路径 P95 1.99–2.19 ms、异步换出约 3.1 ms，单 tinyVM 在真实流量下可达 50–100 次/秒复用（理想节拍 183 次/秒），将 6 次沙盒调用总开销降至 8.2 ms（不足智能体循环 0.1%）。',
    whyItMatters:
      '用「无状态硬件隔离槽 + 热挂载根文件系统」破解安全隔离与毫秒级调度的两难，让高频 coding/tool agent 的沙盒切换不再成为系统延迟瓶颈。',
    yearHint: '2026',
  },

  {
    id: 'zipback',
    en: 'ZipBack',
    zh: '无损压缩写回式智能体 KV 缓存层（ZipBack）',
    category: '推理与效率',
    explanation:
      'ZipBack（Agentic LLM Serving with Lossless KV Compression and Write-Back；Chanyoung Moon、Jinwoo Jeong、Jeongseob Ahn，arXiv 2612.34404，2026-12-21）：面向多轮智能体推理服务的主机内存（Host RAM）KV Cache 分层方案。在 SWE-bench 智能体轨迹回放中，系统会落在两种区间：当活跃会话工作集超出 GPU+Host 总容量时进入重算区间（recompute regime），性能急剧恶化；容量充足时则处于复用区间（reuse regime）。现有推理引擎默认采用写直达（write-through）策略，使主机层成为 GPU 层的包含缓存，从而更早跌入重算区间，在同等 SLO 下所需主机内存最高可达写回（write-back）策略的 2 倍。ZipBack 将 GPU 端定长无损压缩直接融入 write-back 主机 KV 层，利用驱逐时的 GPU 空闲算力压缩并限制解压算力上限；其定长槽位让主机层可多存 1.4 倍 token，读写速度快于原生 SGLang，在复用区间吞吐持平或超越纯 write-back，同时相比 write-through 节省 2–2.9 倍主机内存。',
    whyItMatters:
      '直击多轮长历史 Agent 服务中「主机内存成为比 GPU 显存更紧的 KV 瓶颈」这一现实痛点，用 write-back 加 GPU 无损定长压缩大幅抬高并发会话容量。',
    yearHint: '2026',
  },

  {
    id: 'experience-prompting',
    en: 'Experience Prompting',
    zh: '视频世界模型物体物理上下文适应（Experience Prompting）',
    category: '多模态',
    explanation:
      'Experience Prompting（In-context Adaptation to Object Physics in Video Models；Zitian Tang、Jerry Xia、Yinghua Zhou、Evan Luo、Maria Yan Ma、Chen Sun 等，Brown PALM Lab，arXiv 2612.34022，2026-12-21 并入选 Hugging Face Daily Papers）：面向视频生成世界模型的「物体物理上下文适应」方法。预训练视频模型往往只靠静态外观先验猜测物理行为（例如看材质像不像易碎品），而忽略智能体与该物体实际交互暴露出的真实力学特性。Experience Prompting 以一段或多段参考交互视频作为提示，通过 ControlNet 分支从中提取物体在碰撞回弹（restitution）、塑性形变（plastic deformation）与断裂（fracture）中的行为证据，引导预训练视频模型在新场景、新动作乃至跨具身形态下生成符合物理一致性的预测视频。模型仅在合成仿真参考-查询视频对上训练，即可泛化到真实世界人机交互并融合多段参考证据，微调后可在仿真与真实机器人物理任务中预测动作后果。',
    whyItMatters:
      '让视觉世界模型从「看图猜物理」迈向「根据几秒交互经验在上下文中即时校准物体力学属性」，为具身机器人与物理交互仿真补上关键的在线适应能力。',
    yearHint: '2026',
  },

  {
    id: 'nested-moe',
    en: 'Nested-MoE',
    zh: '嵌套混合专家模型族（Nested-MoE）',
    category: '模型架构',
    explanation:
      'Nested-MoE（Learning a Model Family Across Memory Budgets from One Pretrained MoE；Chongjun Tu、Wei Cheng、Peng Ye、Yicheng Rong、Gang Yu、Difan Zou、Tao Chen，复旦大学 / StepFun 等，arXiv 2612.37744，2026-12-22）：将单个预训练 MoE 适配为一组跨显存预算严格嵌套、保留完整专家结构的子模型族的两阶段框架。传统 MoE 虽然单 token 只激活少量专家，但推理时仍需把全部路由专家常驻显存，导致单一权重难以适配不同硬件显存档位；而按宽度切分的超网会破坏预训练投影，一次性剪枝容易打断推理闭环。Nested-MoE 第一阶段通过重校准反向专家排序（recalibrated backward expert ordering），结合带符号跨专家交互、刷新后的层输入与末尾位置保留，在不破坏推理闭环的前提下逐级移除完整专家；第二阶段用验证器保护的联合蒸馏（verifier-protected joint distillation）在同一离线教师回复上成对训练子模型，当较小子模型通过验证时屏蔽较大子模型在重叠路由专家上的直接权重梯度。在 Qwen、GLM 与 DeepSeek 共 7 个多模态 MoE 骨干和 9 项基准上，半容量下 Qwen3.5-35B-A3B 减少 45.9% BF16 权重显存并保留 97.1% 教师精度，DeepSeek-V4.1-Flash 减少 134.5 GiB（28.8%）显存并保留 98.4% 精度，恢复后领先宽度切分超网 10–36 个百分点。',
    whyItMatters:
      '让一套 MoE 预训练权重无需按显存档位重复训练多份 checkpoint，就能以完整专家粒度弹性切分到不同规格 GPU 与边缘部署环境。',
    yearHint: '2026',
  },

  {
    id: 'leah',
    en: 'LEAH',
    zh: '智能体与 Harness 协同演化分层强化学习（LEAH）',
    category: '训练与对齐',
    explanation:
      'LEAH（Jointly Training LLM Agents to Act and Revise Their Harness；Jiangweizhi Peng、Adel Elmahdy、Jiaxiang Li、Ruida Zhou、George Cheng、Taha Kass-Hout、Cao Xiao、Mingyi Hong，arXiv 2612.36154，2026-12-22）：联合训练大语言模型智能体在执行过程中同时学习「何时以及如何修订自身 Harness」与「在新 Harness 下执行环境动作」的分层强化学习方法。现有方案往往固定模型去调 Harness 或固定 Harness 去训模型，且整条任务全程沿用静态上下文与工具编排引导。由于一次 Harness 修订会影响后续多步动作，LEAH 采用带独立优势估计的分层强化学习（hierarchical RL），一方面按后续执行表现给 Harness 修订分配信用，另一方面在对应 Harness 上下文内评估每步环境动作。在三项智能体基准上，LEAH 超越固定 Harness 训练及无分层信用分配的联合训练，在 ALFWorld 达到 96.43% 成功率、AppWorld Test-Normal 取得 65.48 分、MedAgentGym 达到 76.04% 成功率，并验证模型与 Harness 会在联合训练中协同适配。',
    whyItMatters:
      '把 Agent Harness 从人工手写的静态外壳升级为可在任务执行中与策略协同演化的可训练组件，打通了模型能力与编排框架之间的双向适配。',
    yearHint: '2026',
  },

  {
    id: 'beliefgraph',
    en: 'BeliefGraph',
    zh: '写入时跨主题冲突检测与契约式长期记忆（BeliefGraph）',
    category: 'RAG与记忆',
    explanation:
      'BeliefGraph（Query-Independent Conflict Detection and Resolution for Long-Term Agent Memory；Jianhong Xin、Jake Schulte、Vinod Durairaj、Gary Chen、Rajeev Ranjan、Terry Ding、Juan Pablo De la Cruz Weinstein，arXiv 2612.36217，2026-12-22）：面向多人长期协作场景的智能体共享记忆层，将核心难题从「召回」转向「写入时、与查询无关的跨主题冲突检测与裁决」。在团队长期对话中，一个主题的新事实可能隐式推翻另一主题的旧判断，不同成员之间也会出现分歧。BeliefGraph 在事实写入时由语言模型代理将其与关联 wiki 页面中的既有事实比对，再按团队编写的规则契约（contract）以确定性代码退役落败事实并记录裁决（单人场景新陈述胜出；多人分歧则保留双方直至人工裁决或由主题负责人拍板）。在植入跨主题冲突的企业财务基准上，单人设置检出 30/30 冲突、持久修复 27/30、无旧值污染地服务 26/30，对照集争议问答准确率达 93.3%（28/30）且普通事实召回达 98.9%（89/90）；公开长对话基准得 164/199（82%），双人冲突基准在人工与负责人裁决下分别答对 20/20 与 19/20。',
    whyItMatters:
      '直击企业级多人共享 Agent Memory「新旧事实互相打架却只在提问时临时猜」的治理盲区，用写入期冲突图与显式裁决契约让长期记忆可维护、可审计。',
    yearHint: '2026',
  },

  {
    id: 'oneflow',
    en: 'OneFlow',
    zh: '单步并行流式动作生成（OneFlow）',
    category: '推理与效率',
    explanation:
      'OneFlow（Parallelizing Flows for One-Pass Action Generation；Kangye Ji、Yanze Zou、Hanyun Cui、Zhijian Fang、Yuzhi Huang、Jingyan Jiang、Chenglei Wu、Yuan Meng、Zhi Wang，清华大学，arXiv 2612.37079，2026-12-22）：面向任意预训练流匹配（Flow-Matching）机器人策略、VLA 与世界动作模型的通用单次前向动作生成框架。流式机器人策略通常需要多步串行去噪，导致闭环控制延迟偏高；现有加速方案往往通过削减计算量换速度，容易损失精度或通用性。OneFlow 改为将串行去噪均摊到连续重规划步之间：维护一条处于错位噪声等级的动作块（action chunks）滚动流水线，在每次重规划时用单次前向传播并行推进全部动作块的去噪步骤，直接输出最终去噪完成的动作块用于执行，并配合流式对齐（streaming alignment）沿推进的时间窗滑动动作块、通过并行重构（parallel reconstruction）融入最新观测。配合系统级执行引擎 OneFlow+，在 RoboTwin、SimplerEnv 与 RoboMimic 上以单次前向追平乃至超越多步去噪性能，端到端动作生成较原生实现最高提速 30 倍（GR00T N1.7 延迟降至 9.77 ms，Fast-WAM 降至 16.62 ms）。',
    whyItMatters:
      '在不改动预训练流模型权重的前提下，用「跨重规划步并行流水线」打破流匹配策略多步串行去噪的实时控制瓶颈，让高自由度具身策略跑进 10 毫秒级闭环。',
    yearHint: '2026',
  },

  {
    id: 'polyphase-looped-lm',
    en: 'Polyphase Looped LM',
    zh: '多相循环语言模型（Polyphase Looped LM）',
    category: '模型架构',
    explanation:
      'Polyphase Looped Language Models（Zekun Wang、Shijie Geng、Huiyuan Chen、Chuanneng Sun、Zekai Wang、Yingqiang Ge，佐治亚理工学院，arXiv 2612.39608，2026-12-23）：对循环语言模型（Looped LM）的分布化扩展。传统循环语言模型反复将同一组层块作用于潜状态以期收敛，但无论迭代多少轮，解码下一个 token 时仍只依赖单一「点估计」潜状态；而直接对潜状态做多次采样又需要重复运行循环、成本高昂。多相循环语言模型用正弦相位嵌入（sinusoidal phase embedding）参数化循环所达潜状态的邻域，在单次前向传播中并行计算该邻域内的 K 个相邻潜状态，对其各自解码出的下一 token 分布取平均作为最终预测，并直接以该平均分布的负对数似然训练。在 140M 至 1.3B 参数规模、同等参数与训练 token 下，它在验证集损失、LAMBADA 与 CORE 上均优于基线循环模型 Parcae，且无需此前循环模型依赖的稳定性技巧即可稳定训练、生成更快；预训练后在 ARC、HellaSwag、PIQA 与 BBH 上全尺寸领先，370M 及以上规模经同等数学后训练后在 GSM8K 与 MATH-500 上解出更多题目。',
    whyItMatters:
      '让循环深度模型从「单点潜状态收敛」升级为「单次前向并行估计潜状态分布」，兼顾循环架构的参数效率、训练稳定性与推理速度。',
    yearHint: '2026',
  },

  {
    id: 'memap',
    en: 'MemAP (Memory as Program)',
    zh: '记忆即程序（MemAP）',
    category: 'RAG与记忆',
    explanation:
      'Memory as Program（MemAP；Should Agents Run Their Experience Instead of Rereading It?；Tianyi Tang、Yuyang Li、Jie-Jing Shao、Haiyan Yin，arXiv 2612.38570，2026-12-23）：将智能体长期记忆从「检索后塞进提示词供模型参考的文本上下文」转变为「由积累经验配置并直接运行的可执行控制程序」的框架。传统文本记忆仅具建议性，无法显式裁定动作是否合法或给出回报校准后的候选估值。MemAP 通过可编程符号接口暴露历史记忆轨迹，使可执行程序在决策时直接比对上下文、检索可迁移先例、计算基于历史回报的动作价值并强制执行准入约束（admissibility constraints），在回报支撑不足时以新颖度引导探索；交互反馈持续更新程序状态（修正过往经验的适用范围与权重），而程序定义本身保持不变。在 WebArena 上，MemAP 搭配 GPT-4o 达到 61.9% 成功率、搭配 GPT-5 达到 68.7%，超越评测的记忆基线；随记忆规模扩大，其最大规模下的可迁移先例检索 Hit@5 达到 A-MEM 的两倍，并可在未见真实网站上复用源站记忆取得更高成功率与更短轨迹。',
    whyItMatters:
      '把 Agent Memory 从「被动重读的参考笔记」推进到「可执行、可更新状态的符号策略程序」，显著缓解大规模记忆检索退化与动作约束失灵问题。',
    yearHint: '2026',
  },

  {
    id: 'resink',
    en: 'ReSink',
    zh: '混合架构注意力汇点重锚（ReSink）',
    category: '推理与效率',
    explanation:
      'ReSink（Why Retaining Recurrent State Breaks Attention Sinks in Hybrid LLM；Mingfei Lu、Xixuan Hao、Zinuo Li、Xichong Zhang、Zhuo Cai，arXiv 2612.32186，2026-12-19）：针对混合语言模型（线性循环层与 Softmax 注意力层交错）在长上下文 KV 淘汰时陷入严重复读循环的机理诊断与免训练修复规则。研究在 9 个混合架构家族上发现：零初始线性状态会把任意边界词映射为共享的汇点键（sink key）与非零汇点值（sink value）；一旦跨过淘汰接缝保留短卷积或循环状态，这一触发条件即被抹去，导致各层边界汇点失效，而纯 Transformer 常用的零值虚拟汇点又会令下游循环层发生状态漂移。ReSink 在推理期仅对边界 token 从零线性状态单独求值以重建有效汇点，对其余后续 token 照常传递前缀状态；无需额外 KV 槽位或特殊 token，避免固定汇点的 RoPE 漂移，延迟开销低于 0.7%。在 7 种 KV 淘汰策略、3 种稀疏路由、长视频问答与思维链中途推理中均优于既有汇点补救方案，在最高 1M token 长度下保持稳定困惑度与无复读生成，并可直接接入未修改的 vLLM 与 SGLang 显著提升有效吞吐（goodput）。',
    whyItMatters:
      '揭示了混合架构（Mamba/线性注意力 + Softmax）做长上下文 KV 淘汰时「保住循环状态反而摧毁注意力汇点」的隐蔽失效根因，用不到 0.7% 开销的免训练规则打通百万 token 稳定推理。',
    yearHint: '2026',
  },

  {
    id: 'npo',
    en: 'NPO (Nesterov Policy Optimization)',
    zh: '涅斯捷罗夫策略优化（NPO）',
    category: '训练与对齐',
    explanation:
      'Nesterov Policy Optimization（NPO；Yuzhong Zhao、Lingjie Jiang、Yilin Jia、Xun Wu、Daixuan Cheng、Tengchao Lv、Zhiliang Peng、Shaohan Huang、Li Dong、Lei Cui、Furu Wei，微软研究院，arXiv 2612.41057，2026-12-24）：面向真实离线策略（off-policy）大语言模型强化学习的策略优化算法。在异步 rollout、策略陈旧（staleness）与训推不一致并存的实际训练环境中，GRPO 与 Score Centering 等主流方法常出现严重失稳——任务准确率崩塌，同时通用预训练文本困惑度大幅漂移。NPO 从策略镜像下降（Policy Mirror Descent）出发，引入由涅斯捷罗夫加速方式更新的锚点策略（anchor policy）：以慢速参数平均抑制短期抖动，并以前瞻项（lookahead）紧跟当前策略；通过无重要性比率（ratio-free）的镜像下降目标将更新正则化到该动态锚点，从而在陈旧且失配的采样轨迹下保持稳定学习。在 FP4 异步训练下的推理与多环境 Agent 强化学习基准上，NPO 避免了训练崩塌，任务准确率显著超越强离线基线，同时将通用文本困惑度维持在基座模型附近。',
    whyItMatters:
      '直击大规模异步 RLVR 训练中「提分与通用能力遗忘」的尖锐矛盾，用无比率镜像下降与动态 Nesterov 锚点替代脆弱的比率裁剪，让 FP4 异步离线强化学习更稳、更抗遗忘。',
    yearHint: '2026',
  },

  {
    id: 'pixrenderer',
    en: 'PixRenderer',
    zh: '无 VAE 流式生成参考渲染（PixRenderer）',
    category: '多模态',
    explanation:
      'PixRenderer（VAE-Free Streaming Generative Reference Rendering；Guian Fang、Dongyue Lu、Shengju Qian、Hanlin Chen、Dixuan Lin、Junchao Huang、Lutao Jiang、Yuchao Gu、Xin Wang、Mike Zheng Shou，Show Lab，arXiv 2612.41443，2026-12-24）：面向游戏引擎与仿真器粗糙画面实时照片级重绘的 50 亿参数无 VAE 流式生成渲染器。传统生成式参考渲染器依赖 3D VAE，不仅拖慢输入编码、把参考图色偏带入输出，而且分块解码耗时甚至超过少步去噪本身。PixRenderer 在推理期完全移除 3D VAE：输入端提出无 VAE 上下文结构条件化（VAE-Free In-Context Structure Conditioning），通过在随机变色参考上学习几何结构并在去噪步间复用结构特征，同时支持用户调节遵循强度（蒸馏至 4 步后仍可控）；输出端以特征耦合流式解码器（Feature-Coupled Streaming Decoder）用 2D 卷积把冻结主干的内部特征直接映射到像素并做跨时间融合以保证运动平滑。在同等整体画质下，单卡速度较带 3D VAE 的同构模型翻倍、峰值显存接近减半、首块响应快 2.3 倍，双工作站 GPU 达 25.65 FPS 实时流式输出，并在通用渲染、长时程 rollout 与几何冲突控制上领先同规模流式渲染器。',
    whyItMatters:
      '拿掉交互式视频生成渲染链路中最重的 3D VAE 瓶颈，把游戏/仿真灰模实时转照片级视频推进到 25 FPS 级低延迟交互，同时兼顾几何遵循可控性与显存效率。',
    yearHint: '2026',
  },

  {
    id: 'flashcua',
    en: 'FlashCUA',
    zh: '实时计算机操作服务栈（FlashCUA）',
    category: 'Agent与工具',
    explanation:
      'FlashCUA（Real-time computer use with open-source VLMs；Pranjal Aggarwal、Sean Welleck，Carnegie Mellon University，2026-12-22）：面向开源视觉语言模型的免训练实时计算机操作（Computer-Use Agent）推理与交互栈（Apache 2.0 开源）。传统 GUI 智能体因截图编码 token 过多、动作表示冗长与串行链路而难以实时响应；FlashCUA 将七项系统工程技术组合为一栈——NVFP4 权重量化、FP8 注意力、定制解码 megakernel、多 token 预测（MTP）投机解码（吞吐达约 1,019 tok/s）、用不到 10 个 token 编码一次点击的紧凑动作语言 RIL，以及低延迟视觉编码与网络流水线化。无需额外微调，在单张 NVIDIA B300 上运行 Qwen4-35B-A3B 即可实现从截屏到执行的约 100 ms 端到端延迟；在 Human Benchmark Aim Trainer 上平均每目标 219 ms，约为 OpenAI Skydive（504 ms）的 2 倍速度。',
    whyItMatters:
      '证明开源 VLM 无需重训也能通过系统级推理与紧凑动作表示把 GUI Agent 推进到百毫秒级实时交互，打破「大模型做电脑操作天然很慢」的瓶颈。',
    yearHint: '2026',
  },

  {
    id: 'kvbits',
    en: 'KVBits (2KB Token)',
    zh: '跨层共享 2KB KV 缓存（KVBits）',
    category: '推理与效率',
    explanation:
      'KVBits / The 2KB Token（Attending Directly to a Shared Cross-Layer KV Cache；Lucian Bicsi，Hashgrid / University of Bucharest，arXiv 2612.40502，2026-12-24）：将单 token 全层 Key/Value 压缩 64–72 倍至单个跨层共享 2 KB int4 编码，并在融合 Triton 内核中直接对其做注意力计算、全程不解压回 bf16 的长上下文推理方案。每个解码层仅读取共享编码中的一个深度局部循环切片（depth-local cyclic slice），无近似地把单层显存带宽流量降到 bf16 的 1/2.67；模型主干权重完全冻结，仅在单卡数小时内通过自蒸馏 KL 修复（self-distilled KL healing）离线训练轻量线性编解码器。在 Qwen3-4B 与 Llama-3.1-8B-Instruct 上，2 KB/token 保留 LongBench 8 任务 98.8–99.3% 的精确 bf16 表现、32k RULER 大海捞针与 bf16 持平，并可与 SnapKV 叠加至 1 KB/token（144 倍压缩）而无精度损失；单张 24 GB L4 上较逐层重建快 7.9–9.0 倍，支撑 21–32 倍更大批大小（最高 64 路并发 32k 序列、超 200 万缓存 token，峰值吞吐提升 2.0–5.25 倍）。',
    whyItMatters:
      '把长上下文推理的跨层 KV 压缩推到「不解压直接计算」的极限，让单张 24 GB 消费/中端卡也能高并发服务百万级缓存 token。',
    yearHint: '2026',
  },

  {
    id: 'epic-opsd',
    en: 'EpiC / OPSD',
    zh: '认知对比自蒸馏（EpiC / OPSD）',
    category: '训练与对齐',
    explanation:
      'On-Policy Self-Distillation（OPSD）与 Epistemic Contrastive Self-Distillation（EpiC；What Drives On-Policy Self-Distillation? From Privileged Information to Epistemic Contrast；Yongkang Yang 等，arXiv 2612.40749，2026-12-24）：无需更强外部教师模型或可验证奖励器的在策略自蒸馏推理增强范式。传统 OPSD 让同一模型的冻结副本作为教师读取特权上下文（如参考解答或环境反馈），再由学生按轨迹逐 token 最小化 KL 散度，但实践中常失效甚至退化。该研究揭示了「认知对比定律」（Epistemic Contrast Law）：训练前教师与学生之间的反思程度差异——而非参考答案内容本身——决定了 OPSD 的收益上限。基于此提出的 EpiC 对比同一冻结模型在深思（deliberative）与直出（direct）两种上下文下的分布，构造无需参考解答和验证器的闭式静态目标，在理论上保持严格凸性与唯一最优点、避免迭代排斥漂移；在跨 6 个模型、3 个家族、14 组配置上稳定超越基座与标准 OPSD，并在跨模式蒸馏的竞赛数学任务中超过原生思考基线。',
    whyItMatters:
      '厘清了在策略自蒸馏为何时灵时不灵的根因，并用无验证器、无参考答案的认知对比静态目标提供了一条超越单一教师上限的低成本推理强化路径。',
    yearHint: '2026',
  },

  {
    id: 'rsibench',
    en: 'RSIBench',
    zh: '智能体自改框架基准（RSIBench）',
    category: '评测与安全',
    explanation:
      'RSIBench（Can AI Agents Improve Their Own Harnesses?；Yuxuan Zhang、Ge Zhang、Wenhu Chen、Kelsey R. Allen 等，UBC / Vector Institute / University of Waterloo / CMU，arXiv 2612.41450，2026-12-24）：检验语言模型智能体能否在权重冻结前提下通过迭代改写自身开源框架（Pi harness）实现递归自我改进（RSI）的评测基准。每轮迭代中，智能体基于任务轨迹修改当前框架，仅当训练集得分提升时才替换生效，并由新框架继续解题与提出下一轮改动；最终在独立留出集（held-out）上评测泛化收益，定义核心指标 RSI lift（最终框架与初始框架在留出集上的得分差）。基准覆盖 Terminal、Environment Learning、Software Engineering、Science 四个领域共 100 项任务；评测 7 个前沿模型发现 Claude Opus 5 取得 +8.33 个百分点的全局留出 RSI lift，而 GPT-5.5 总体仅 +0.55 pp 并在 Science 留出集上反降 8.33 pp（训练集过拟合），凸显留出评测对 RSI 研究的必要性。',
    whyItMatters:
      '把「递归自我改进」从抽象设想落到了可复现、防过拟合的框架演化实证基准，厘清哪些模型真能通过改写自身脚手架把收益泛化到未见任务。',
    yearHint: '2026',
  },

  {
    id: 'omni-agent',
    en: 'Omni-Agent',
    zh: '全模态免训练智能体框架（Omni-Agent）',
    category: 'Agent与工具',
    explanation:
      'Omni-Agent（Harnessing Agents for Any Modality；Hao Fei、Mingyang Hao、Tianjie Ju、Bobo Li、Shengqiong Wu，arXiv 2612.35524，2026-12-21）：让任意大语言模型无需额外训练即可感知、理解并推理任意数据模态的开源智能体框架。作者梳理了包含 126 种模态的图谱，指出原生全模态模型仅能直接摄取其中 15 种，而通用编程智能体虽能打开文件却常误读内容。Omni-Agent 抓住「模态集合开放，但承载它们的数据形态封闭」这一规律，采用 Sense + Mind 双层架构：Sense 层将感知算子绑定到 11 类封闭数据形态，在字节层面校验解码方式并由粗到细读取内容；Mind 层沿多条独立轨迹并行求解，并在轨迹分歧处重新测量原始文件。在 10 个骨干模型（3 个 GPT 与 7 个 9B–552B 开源模型）上，相较纯工具调用智能体平均提升困难任务感知准确率 10.1 分、总体答题准确率 8.8 分；搭配 GPT-6.2-sol 达到 98.1% 感知准确率，困难任务上领先 Claude Code + Claude Opus 5 达 12.5 分。',
    whyItMatters:
      '跳出「为每种新模态重训原生端到端模型」的算力死循环，用封闭数据形态算子与分歧重测推理把任意 LLM 扩展到医学体数据、雷达、3D 扫描等长尾模态。',
    yearHint: '2026',
  },

  {
    id: 'worldshop',
    en: 'WorldShop',
    zh: '交互式世界模型免训练场景编辑（WorldShop）',
    category: '多模态',
    explanation:
      'WorldShop（Training-Free Scene Editing for Interactive World Models；Kiymet Akdemir、Yusuf Dalva、Pinar Yanardag，arXiv 2612.41455，2026-12-24）：面向自回归交互式世界模型的免训练在线（in-rollout）场景编辑框架，允许用户在持续探索环境的过程中持久化修改已生成内容。其核心洞察是将世界模型的上下文记忆（context memory）直接作为编辑接口：先将重叠的历史记忆观测投影到统一全景图，按文本或参考图指令完成物体替换、插入、移除或风格重绘，再将修改同步写回存储的潜变量历史（stored latent history）；随后模型通过既有的自回归检索机制生成新视角，使编辑结果在镜头移动与重返旧区域时保持几何与外观一致。无需额外微调或修改网络结构，在局部与全局编辑成功率上分别达到 97.0% 与 99.0%（最强基线为 80.0% 与 38.0%）。',
    whyItMatters:
      '打通了交互式世界模型「只能往前探索、无法持久改图」的实用短板，让实时生成世界具备类似 3D 场景编辑器的可控局部与全局修改能力。',
    yearHint: '2026',
  },

  {
    id: 'uspace',
    en: 'Uspace',
    zh: '流式空间推理与三维重建统一模型（Uspace）',
    category: '多模态',
    explanation:
      'Uspace（One Native MLLM to Unify Streaming Spatial Reasoning and Reconstruction；Yiran Guan、Cheng Wang、Yuhan Liu、Pei Fu、Zhenbo Luo、Jian Luan、Dingkang Liang、Xiang Bai，arXiv 2612.41456，2026-12-24，并于 2026-12-28 入选 Hugging Face Daily Papers）：把流式空间问答与在线三维重建放进同一个原生多模态大模型的架构。三维重建模型能恢复几何却不会回答空间问题，多模态大模型则往往不输出几何、只输出部分几何，或依赖外挂的三维模块。Uspace 在视频流的一次因果前向中，用预测头直接从自身隐状态解码逐帧稠密深度与相机位姿，同时用同一组隐状态作答，并决定帧到达时何时回应，因此不需要外部几何模块。由于在线几何依赖跨帧对应，而标准 ViT 逐帧独立编码，作者加入 StreamLink：在视觉编码器早期做时序建模，让每一帧在 token 进入语言模型之前就与过去帧建立联系。模型在几何数据与空间指令数据的混合上训练，几何监督反过来提升了空间推理。Uspace-4B 在 Co3Dv2 位姿上与流式重建模型 CUT3R 相当，在 KITTI 视频深度上超过它；同一套权重在 VSI-Bench 上达到 74.2，为对比的空间多模态模型中最高，并在 Stream3D-Bench 上取得 96.1% 的作答时机准确率，单卡处理每帧流式输入约 33 ms。',
    whyItMatters:
      '说明三维重建和空间推理不必由两套模型分别承担：同一个原生多模态模型可以在视频流上边恢复深度与位姿，边回答空间问题并决定何时开口。',
    yearHint: '2026',
  },

  {
    id: 'angle-scheduled-muon',
    en: 'Angle-Scheduled Muon (ASM)',
    zh: '角度调度 Muon（ASM）',
    category: '训练与对齐',
    explanation:
      'Angle-Scheduled Muon（ASM，角度调度 Muon；Chengxiang Huang、Haopeng Zhang、Rui Dai、Kaikui Liu、Xiangxiang Chu、Piotr Koniusz，arXiv 2612.34357，2026-12-21，ICLR 2027 接收，并于 2026-12-28 入选 Hugging Face Daily Papers）：针对 Muon 优化器的即插即用改法。Muon 会对动量做正交化，使每个矩阵更新的范数由学习率和矩阵形状决定。作者观察到，训练中权重范数持续增大，而更新范数几乎不变，因此即便学习率恒定，每次更新相对权重的幅度也在缩小。他们把这一现象称为隐式步长衰减（implicit step decay）：角步长，即更新范数相对权重范数的比例，其下降速度由权重增长决定，而不是由学习率日程决定。ASM 保留 Muon 正交化后的更新方向，把每次更新的长度设为当前权重范数的一个预定比例，使每个权重矩阵都跟随同一条角步长日程。它只额外计算范数，不增加正交化或梯度计算。在语言建模和图像分类实验中，ASM 以有限额外开销稳定优于 Muon 及近期的 Muon 变体。',
    whyItMatters:
      '指出 Muon 在恒定学习率下仍会被权重增长悄悄缩小相对步长，并用显式角步长日程替换这种隐式衰减，是一条几乎不增加训练成本的优化器改进。',
    yearHint: '2026',
  },

  {
    id: 'skydive-duo',
    en: 'Skydive Duo',
    zh: '可微潜变量桥接全双工语音（Skydive Duo）',
    category: '多模态',
    explanation:
      'Skydive Duo（Bridge, Don’t Swallow — Differentiable Latent Bridging for Drift-Free Multimodality and Full-Duplex Speech；Qize Yu、Ziteng Cui、Yue Chen、Hongming Chen、Haojun Zhang、Duyu Chen 等，arXiv 2612.27098，2026-12-21，并于 2026-12-28 入选 Hugging Face Daily Papers）：用可微潜变量桥接，把冻结大语言模型接到轻量语音塔上的全双工语音框架。既有做法要么把原始模态 token 强行对齐进语言模型、损伤其推理能力，要么用离散文本把冻结模型串起来，从而丢掉副语言线索、切断梯度，并迫使对话一轮一轮等待。作者观察到，冻结线性层能把输入激活的梯度精确回传，而同时听和说可以在各自的因果历史上共享同一套语言—声学先验。Skydive Duo 用逐层低秩加性投影连接冻结语言模型与轻量语音塔，并让同一个冻结语言模型和共享语音塔复用于四条状态隔离、锁步推进的流，在自然双轨对话上训练，并用非破坏性的静音门控。在冻结的 27B 与 313B 混合专家骨干上，它只更新不到 1% 的参数，文本通路零漂移，统一语音理解与合成达到 4.30 倍实时；全双工权重对称使可训练参数减少 44.7%，首次可听响应为 160 ms。即便关闭收听流的文本输出（文本中继会失效），潜变量桥接仍能回答未见过的口语问题。',
    whyItMatters:
      '给出一条不把新模态吞进语言模型、也不靠离散文本中继的路径：冻结骨干保持原有文本能力，轻量桥接负责全双工听说，并把可训练参数压到很低。',
    yearHint: '2026',
  },

  {
    id: 'nyx',
    en: 'Nyx',
    zh: '单卡亚秒级全同态加密推理（Nyx）',
    category: '推理与效率',
    explanation:
      'Nyx（Sub-Second Non-Interactive Homomorphic LLM Inference on a Single GPU；Sunghyeon Jo，QED，arXiv 2612.41522，2026-12-23，并于 2026-12-29 入选 Vector Wire Frontier）：首个在单张 GPU 上实现零轮次、非交互式全同态加密（FHE）大模型推理并突破每秒 1 token 的引擎，面向未修改的 Llama-3.1-8B-Instruct 提供每客户端独立密钥与 128-bit 安全强度。针对单卡 B200 基线（4.92 s/tok、每 token 214 次自举与 9.48 TB 逻辑访存），Nyx 通过两项算法重构将 32 层解码器加速 7.0 倍至 676.3 ms：一是将 batch-1 稠密投影分解到缩小 16 倍的子环（D=4,096）并结合延迟共轭 BSGS 与符号轨道奇偶归零，在零全环旋转下把投影加速 25.2 倍；二是通过自举折叠把每 token 刷新次数从 214 次压至 66 次而不损 8 阶段注意力精度。为在零客户端往返下闭合自回归生成环，Nyx 将 CKKS 浓缩与离散 TFHE 可编程自举及四分之一锦标赛采样封装进单个 28,643 节点 CUDA 图（268.9 ms，较 CutMax 快 17.1 倍且保证确定性平局处理）。端到端在单张 NVIDIA B200 上达到 945.65 ms/tok（1.057 tok/s），单客户端公钥 7.70 GB，借助 17-bit LWE 输出提取每生成 token 仅传 57.2 KB。',
    whyItMatters:
      '首次把无需硬件信任假设的纯密码学加密大模型推理推进到单卡亚秒级，让不可信云端 GPU 在完全看不到明文提示词与输出的前提下运行 8B 级模型成为现实里程碑。',
    yearHint: '2026',
  },

  {
    id: 'certified-agentic-integrity',
    en: 'Certified Agentic Integrity (CAI)',
    zh: '可证明多智能体完整性（CAI）',
    category: '评测与安全',
    explanation:
      'Certified Agentic Integrity（CAI，可证明多智能体完整性；Murat Bilgehan Ertan、Xiaochen Zhu、Marten van Dijk、Srinivas Devadas，CWI Amsterdam / VU Amsterdam / MIT，arXiv 2612.43875，2026-12，并于 2026-12-29 入选 Vector Wire Frontier）：面向多智能体 LLM 团队的形式化安全保证与通信协议。在工具调用协作团队中，只要有一个智能体遭劫持、提示注入、失对齐或出错，就可能通过消息把其余成员带向错误结论或危险动作；作者证明只要单个智能体的消息总能直达他人，就不存在完整性证书。为此提出 CAI Billboard 协议：所有智能体提交的事实或结论经由可信仲裁器路由，仅当提出该主张的智能体数量叠加高斯噪声后超过阈值时，才会被发布到全员可读的公告板，从而使多人共识的事实得以共享，而单个异常成员的虚假主张几乎无法上板，并对任意 k 个合谋、自适应异常智能体给出端到端数学界。在 MultiAgentDojo、ConcurrentQA 与 HiddenBench 上以 Qwen3.5-9B、Gemma-3-27B 与 DeepSeek-V4-Flash 评测，单个异常智能体在无证书时会将 MultiAgentDojo 任务完成率从至少 0.673 压低至至多 0.062，而在 CAI Billboard 保护下对完成率的影响被界定在不超过 0.007。',
    whyItMatters:
      '把多智能体安全从「事后检测异常成员」推进到「通信协议层可证明界定影响力上限」，为高风险多 Agent 协作系统提供了可量化的容错与抗劫持底座。',
    yearHint: '2026',
  },

  {
    id: 'agentic-weight-programming',
    en: 'Agentic Weight Programming (AWP)',
    zh: '智能体权重编程（AWP）',
    category: '训练与对齐',
    explanation:
      'Agentic Weight Programming（AWP，智能体权重编程；Peng Zhang、Xiaojing Ma、Zilong Wang、Ruiyang Li、Shuai Chen、Songfeng Lu、Jinkun Chang、Bin Zhu，华中科技大学 / 清华大学求真书院 / 北京雁栖湖应用数学研究院，arXiv 2612.44735，2026-12-28，并于 2026-12-29 入选 Vector Wire Frontier）：一种无需目标梯度的安全微调范式。即使用纯良性数据微调已对齐大模型，常规梯度下降也会侵蚀拒答等安全对齐；作者证明在已训练权重矩阵上，仅沿任务损失走第一步梯度几乎必然扰动重叠输入，而带控制惩罚的权重编辑只需任务与控制子空间线性无关即可保持安全。在 AWP 中，由 LLM 智能体 Astra 检查良性样本的内部激活、编写代码直接编辑模型权重（不计算目标任务梯度），并在锁定闸门上反复验证候选编辑，最终接受单次隐藏安全审计。跨 11 组模型—任务评测中，Astra 在全部 11 组上显著提升测试准确率并将隐藏有害率增幅控制在 +2.0 pp 以内，而常规 LoRA 在其中 7 组失守；与四类保安全微调基线对比，Astra 在全部 3 组数学任务上准确率领先，在 Llama-3.1-8B AG News 上与顶尖基线持平。',
    whyItMatters:
      '打破「微调只能靠梯度下降或人工写死更新规则」的定式，让智能体直接编程修改权重并在安全闸门约束下迭代，为良性微调防安全退化与可控模型遗忘开辟了新路径。',
    yearHint: '2026',
  },

  {
    id: 'lossslice',
    en: 'LossSlice',
    zh: '共享 KV 损失切片训练（LossSlice）',
    category: '训练与对齐',
    explanation:
      'LossSlice（LossSlice: Decoupling Context Access from Token Updates in Shared-KV Transformers；Zhiyi Hong、Shilin Li、Shoukun Han 等，arXiv 2612.46746，2026-12-29）：针对多轮智能体训练中「短动作交替长工具输出、仅 9%–15% 的 token 位置参与损失计算」的稀疏监督瓶颈，利用共享 KV Transformer 中上层可直接读取下层 KV 的特性，从有监督位置反向追踪依赖并把剩余计算切片分发到多卡，将「上下文访问」与「逐层 token 状态更新」解耦。当上层仅通过共享 KV 读取上下文时，LossSlice 在上层只更新有监督位置即可严格保留全部参数梯度：在 Gemma-4-E4B 上把 3 轮微调在搜索任务提速 1.47 倍、代码任务提速 1.37 倍，在线 GRPO 策略更新提速 1.20 倍；当上层还存在局部状态交互时，在 DeepSeek-V4.1-Flash 上仅重放单个窗口即可消除 94% 因省略局部历史导致的工具调用后预测偏差，并把 32K LoRA 更新提速 1.54 倍。',
    whyItMatters:
      '多轮 Agent 训练的大部分算力浪费在并不产生梯度的超长工具返回上；LossSlice 证明稀疏监督下无需逐层更新全部 token，也为循环 Transformer 通过重复只读层低成本加深度指明了训练路径。',
    yearHint: '2026',
  },

  {
    id: 'ruler-si',
    en: 'Ruler-SI',
    zh: '噪声校准自适应自改进验证（Ruler-SI）',
    category: '评测与安全',
    explanation:
      'Ruler-SI（Noise-Calibrated Adaptive Validation for Agent Self-Improvement；Ziming Li、Jiatan Huang、Xiaoguang Guo 等，arXiv 2612.43788，2026-12）：面向自我改进智能体的插件式自适应验证框架。作者实测发现，同一未改动智能体重复评测的 95% 噪声带可宽达 ±2.1 至 ±7.4 分，且明显更差、明显更优与接近持平的候选方案分别需要约 30、90 与 140 道题才能达到与全预算判定 95% 的一致性。Ruler-SI 在不改动候选生成流程的前提下，依据实时观测到的分数差与评测噪声动态分配验证预算：早期淘汰明显劣质候选，并用学习到的停止门控在继续评测已不太可能逆转结论时提前收口，把预算留给势均力敌的对比。在 4 种优化器、4 项基准与 2 个骨干模型上，Ruler-SI 减少 35% 评测 token 消耗的同时保持与全量原生验证相当的测试集增益；在同等预算下，其潜在增益保留率比固定预算验证高 21 个百分点，比既有统计检验高出至少 31 个百分点。',
    whyItMatters:
      '自我改进 Agent 的瓶颈常不在生成新方案，而在能否扛住评测噪声选对真正变强的版本；噪声校准的自适应验证把有限评测算力花在刀刃上，让闭环自进化更稳也更省。',
    yearHint: '2026',
  },

  {
    id: 'pixelworld',
    en: 'PixelWorld / Pixel Programming',
    zh: '像素编程物理视频生成（PixelWorld）',
    category: '多模态',
    explanation:
      'PixelWorld（Physically Consistent Video Generation with Pixel Programming；Siyuan Ma、Ruotian Peng、Yuntian Wang 等，arXiv 2612.47147，2026-12-29）：提出「像素编程（Pixel Programming）」这一免训练物理视频生成范式——让大语言模型直接编写并执行 Python 代码，同时求解场景物理动力学并直接输出原始 RGB 视频帧，全程不依赖外部物理引擎、3D 渲染器或扩散模型。相较于「3D 仿真 + 扩散渲染」的混合管线（容易在几何材质转换或下游去噪中篡改预定运动），代码直接驱动像素保证了显式且可复现的物理一致性。在覆盖物理视频、具身视频与图像任务的 9 项基准上，搭配 GPT-6.3-Astra 的 PixelWorld 在核心指标上全面超越对比的扩散与混合基线（甚至在不使用视觉 token 时仍胜过视频扩散模型），在 GPT-6.2-Sol 对照中也稳定优于 Blender 与 Blender 引导扩散，且生成成本低于商业视频 API。',
    whyItMatters:
      '绕开扩散模型的物理幻觉与 3D 管线的资产失真，直接用 LLM 编程在像素空间构建可执行物理世界，为物理一致的视频生成与世界建模开辟了与扩散完全正交的新范式。',
    yearHint: '2026',
  },

  {
    id: 'r-dit',
    en: 'R-DiT / Recursive Diffusion Transformer',
    zh: '递归扩散 Transformer（R-DiT）',
    category: '模型架构',
    explanation:
      'R-DiT（Recursive Diffusion Transformers；Hojung Jung、Youngrok Park、Sihyun Yu 等，KAIST，arXiv 2612.48479，2026-12-30）：在扩散模型惯常的两条扩展轴——增加采样步数、加大去噪器容量——之外，把「递归深度」作为第三条算力扩展轴。R-DiT 用共享的 Transformer 块反复精炼隐表示，在单步去噪内部增加计算深度，而独立参数量几乎不随之增长。为让共享计算真正有效，它引入递归调制（recursion modulation），让去噪器同时以扩散时间和递归时间为条件；并进一步提出时间自适应递归（time-adaptive recursion），在固定算力预算下沿去噪轨迹分配不同的递归计算量。ImageNet 256×256 上，仅 1 个 Transformer 块（43M 参数）即可达到 FID 2.25，3 个块（90.8M）达到 1.65；文生图中，在单个多模态 Transformer 块内扩展递归，把 GenEval 从 13.46 提升到 81.12。图像、语言与分子扩散上，R-DiT 都改善了质量、算力与参数量之间的权衡。',
    whyItMatters:
      '扩散模型继续堆参数或堆采样步，会分别抬高显存或遇到收益递减。把循环 Transformer 的「共享权重加深」接到去噪步内部，并用递归时间调制区分各圈职责，是 2026 年底用更少独立参数换取扩散质量的一条清晰架构路线。',
    yearHint: '2026',
  },

  {
    id: 'worldbind',
    en: 'WorldBind / Surfel-Anchored Memory',
    zh: '面元锚定记忆的持久世界生成（WorldBind）',
    category: '多模态',
    explanation:
      'WorldBind（Surfel-Anchored Memory for Persistent World Generation；Zijie Wu、Wenbo Hu、Wangbo Yu 等，华中科技大学与腾讯 ARC Lab，arXiv 2612.47186，2026-12-30）：面向视频世界模型在视角变化后仍要保持场景持久一致的问题，提出混合的面元锚定记忆（surfel-anchored memory），把显式三维面元几何与历史关键帧纹理绑在一起。既有显式三维记忆依赖带噪声的三维邻近关系关联表面，容易错误分裂、合并或原地覆盖；检索式记忆则缺少跨新视角的一致三维表面对齐，回访时漂移的观测会污染后续生成。WorldBind 不依赖度量三维对齐，而是在二维空间跟踪表面对应，仅在多视角射线一致时更新三维面元几何，并把外观锚定到可信的早期关键帧，再经面元深度反向扭曲，合成几何对齐的条件视图。在受控记忆污染、多轮回访与长程漫游基准上，它抑制闭环漂移、保持紧凑记忆占用，并优于既有显式三维记忆与检索式记忆系统。',
    whyItMatters:
      '可交互世界模型一旦离开再回来，场景细节和文字很容易漂掉。用二维表面对应约束面元更新、再用历史关键帧锚定外观，给持久世界生成提供了比单纯三维邻近或检索更稳的记忆机制。',
    yearHint: '2026',
  },

  {
    id: 'latent-space-programming',
    en: 'Latent Space Programming',
    zh: '潜空间编程（Latent Space Programming）',
    category: '多模态',
    explanation:
      'Latent Space Programming（Shantanu Jaiswal、Anurag Bagchi、Martial Hebert、Deepak Pathak，Carnegie Mellon University，2026-12-29；完整论文尚未发布）：让大语言模型直接在生成模型的潜空间里编程。给定目标后，语言模型编写潜程序，在生成过程中检查并修改另一模型的内部状态，运行、核对结果并修订代码，生成模型权重保持不变。对扩散与流模型，潜程序可以改动编码器特征、采样中被逐步精炼的噪声潜变量，以及每一步内部的注意力模式。项目页报告：在 Physics-IQ Verified 的图生视频上，冻结的 MiniMax-H3 由 39.8% 提升到 Sol 6.2 编程后的 61.1%、Astra 6.3 编程后的 64.9%；视频到视频分别达到 68.4% 与 72.2%。同一思路还被用于仅凭 16 张手机照片生成卡内基梅隆计算机学院入口的可漫游场景，并延伸到音频、图像与生物结构，全程无需额外训练。',
    whyItMatters:
      '提示词很难精确约束物理过程和局部编辑。把生成模型的中间表示当作可编程介质，让语言模型用代码在潜空间里施加约束，是权重空间编程之外、面向生成控制的一条免训练路线。',
    yearHint: '2026',
  },

  {
    id: 'dreamone',
    en: 'DreamOne / Self-Rewarded Video Dreaming',
    zh: '视频自奖励梦境的世界-动作自改进（DreamOne）',
    category: '多模态',
    explanation:
      'DreamOne（Video-Only Dreaming Enables Self-Improving Unified World-Action Models；Junyu Zhang、Mingtong Zhang、Runpei Dong 等，宾夕法尼亚大学、普林斯顿大学与 Amazon FAR 等，arXiv 2612.51192，2026-12-31）：面向统一世界-动作模型在未见任务上的泛化，提出测试时自改进框架。核心是自奖励视频梦境（self-rewarded video dreaming）：先为未见任务想象未来视频轨迹，再用模型自身的视频理解判断哪些想象是成功的，而不必在真实环境中执行动作。被选中的视频随后用于测试时微调，不需要额外的动作示范或物理交互。在 LIBERO 上，Cosmos3-Nano 的平均分布外成功率由 5.0% 提升到第一轮后的 25.1%，第二轮迭代后到 38.3%；VPP2 由 64.1% 提升到 89.4%。真实 Franka 未见任务上，相对基座的平均成功率提高 40%，并优于 π0.5 与 DreamZero，同时保留已有能力。',
    whyItMatters:
      '机器人策略要泛化到新任务，通常缺少动作示范。把「想象出来的视频是否成功」当作比动作本身更容易判断的信号，再用这些视频做测试时微调，让统一世界-动作模型能在没有新动作标签的情况下自我改进。',
    yearHint: '2026',
  },

  {
    id: 'dropout-forcing',
    en: 'Dropout Forcing',
    zh: '无偏历史正则的长视频生成（Dropout Forcing）',
    category: '多模态',
    explanation:
      'Dropout Forcing（Unbiased Historical Regularization for Minute-Scale Video Generation；Zanwei Zhou、Yizhen Zhang、Xijun Wang 等，arXiv 2612.49296，2026-12-30）：针对自回归视频生成依赖已生成历史、却会把历史误差继续传给后续帧的问题，提出一种历史正则方法。训练时直接丢掉固定一部分历史 KV token 行不通：掩码若在各去噪步保持不变，同一批历史 token 会被永久排除；去掉键又会改变 softmax 分母，使注意力权重有偏。Dropout Forcing 在每个去噪步重新采样随机掩码，并把丢弃 KV 换成无偏的历史 value dropout：保留全部键以维持原来的注意力权重，只对历史 value 做标准 inverted dropout，从而保持注意力输出的期望。这样训练出的模型对不完整历史更稳健，推理时可以直接丢掉部分历史 KV，既加速又进一步提升效果。在 Self Forcing、Causal Forcing 与 LongLive 上，它改善 60 秒与 240 秒生成的视觉质量、运动动态与时间稳定性；单张 H20 上每块稳态时延由 0.72 秒降到 0.64 秒，约降 11.1%。240 秒视频的盲测人工偏好中，相对三个基线的胜率分别为 95%、96% 与 92%。',
    whyItMatters:
      '分钟级视频最容易被自己生成的历史带偏。把历史 dropout 做成不改变注意力权重的 value 正则，并让模型在推理时也能承受更短的历史缓存，是长视频自回归生成里同时改善质量和时延的一条训练侧办法。',
    yearHint: '2026',
  },

  {
    id: 'skycua',
    en: 'SkyCUA',
    zh: '双速实时计算机操作 Agent（SkyCUA）',
    category: 'Agent与工具',
    explanation:
      'SkyCUA（Towards Real-Time Computer-Use Agents；Yuhan Guo、Pengfei Wang、Qiankun Shi 等，上海交通大学、阿里巴巴 Accio Team、宁波东方理工大学与中国科学院自动化研究所，arXiv 2612.48821，2026-12-30）：计算机操作 Agent 若在每次点击前都生成推理轨迹，响应会变慢；但关掉显式推理又会掉完成率——在其 27B 骨干上，关闭推理使 WebArena-282 完成率从 54.26% 降到 40.78%。SkyCUA 在共享的冻结视觉语言骨干上做双速框架：用可学习的 thinking slot 与结构化动作头，让快策略一次前向就预测点击；再把慢教师在动作前的隐状态蒸馏进快动作槽，使快策略不必写出理由也能保留推理信息；困难步骤再交给冻结的慢模型执行，并留下短计划给后续快步骤。Aim Trainer 上，SkyCUA-9B 把相对原生推理的平均响应从每目标 2,091 ms 降到 208.3 ms。WebArena-282 上，SkyCUA-27B 把完成率从 54.26% 提到 62.77%，单任务模型时间从 134.0 秒降到 32.8 秒；OSWorld-50 上 27B 得分从 57.62% 升到 65.62%。',
    whyItMatters:
      '实时界面操作既要快，又不能丢掉推理带来的决策质量。把一次前向的直接动作和按需介入的显式推理放在同一冻结骨干上，是与系统级加速不同的一条实时计算机操作路线。',
    yearHint: '2026',
  },

]

export const edges: Edge[] = [
  // 架构内部
  { source: 'moe', target: 'transformer', type: 'evolved-from' },
  { source: 'mamba', target: 'transformer', type: 'alternative-to' },
  { source: 'gqa-mqa', target: 'transformer', type: 'part-of' },
  { source: 'rope', target: 'transformer', type: 'part-of' },
  { source: 'mla', target: 'transformer', type: 'evolved-from' },
  { source: 'mla', target: 'kv-cache', type: 'enables' },
  { source: 'dit', target: 'transformer', type: 'stacks-with' },
  { source: 'dit', target: 'diffusion', type: 'part-of' },
  { source: 'diffusion-lm', target: 'diffusion', type: 'evolved-from' },
  { source: 'diffusion-lm', target: 'transformer', type: 'alternative-to' },
  { source: 'diffusion-lm', target: 'speculative-decoding', type: 'stacks-with' },

  { source: 'latent-sparse-attention', target: 'mla', type: 'evolved-from' },
  { source: 'latent-sparse-attention', target: 'long-context', type: 'stacks-with' },
  { source: 'latent-sparse-attention', target: 'kv-cache', type: 'stacks-with' },
  { source: 'latent-sparse-attention', target: 'gqa-mqa', type: 'alternative-to' },

  { source: 'depthgraft', target: 'kv-cache', type: 'enables' },
  { source: 'depthgraft', target: 'mla', type: 'stacks-with' },
  { source: 'depthgraft', target: 'gqa-mqa', type: 'stacks-with' },
  { source: 'depthgraft', target: 'transformer', type: 'part-of' },
  { source: 'depthgraft', target: 'long-context', type: 'stacks-with' },

  // 训练链路
  { source: 'sft', target: 'transformer', type: 'stacks-with' },
  { source: 'rlhf', target: 'sft', type: 'evolved-from' },
  { source: 'dpo', target: 'rlhf', type: 'alternative-to' },
  { source: 'grpo', target: 'rlhf', type: 'evolved-from' },
  { source: 'lora', target: 'sft', type: 'stacks-with' },
  { source: 'cot', target: 'sft', type: 'stacks-with' },
  { source: 'process-reward', target: 'rlhf', type: 'stacks-with' },
  { source: 'process-reward', target: 'grpo', type: 'stacks-with' },
  { source: 'grpo', target: 'cot', type: 'enables' },
  { source: 'sleep-framework', target: 'moe', type: 'stacks-with' },
  { source: 'sleep-framework', target: 'memory-agent', type: 'alternative-to' },
  { source: 'sleep-framework', target: 'grpo', type: 'stacks-with' },
  { source: 'sleep-framework', target: 'long-context', type: 'enables' },
  { source: 'dtca', target: 'diffusion-lm', type: 'stacks-with' },
  { source: 'dtca', target: 'grpo', type: 'alternative-to' },
  { source: 'dtca', target: 'process-reward', type: 'stacks-with' },
  { source: 'dtca', target: 'rlhf', type: 'evolved-from' },
  { source: 'mpo', target: 'grpo', type: 'evolved-from' },
  { source: 'mpo', target: 'react-agent', type: 'enables' },
  { source: 'mpo', target: 'agent-harness', type: 'stacks-with' },
  { source: 'mpo', target: 'tool-calling', type: 'stacks-with' },
  { source: 'mtp', target: 'transformer', type: 'stacks-with' },
  { source: 'mtp', target: 'speculative-decoding', type: 'enables' },
  { source: 'mtp', target: 'sft', type: 'stacks-with' },

  { source: 'a-rsi', target: 'sleep-framework', type: 'stacks-with' },
  { source: 'a-rsi', target: 'grpo', type: 'stacks-with' },
  { source: 'a-rsi', target: 'process-reward', type: 'stacks-with' },
  { source: 'a-rsi', target: 'vlm', type: 'stacks-with' },

  { source: 'weight-space-programming', target: 'lora', type: 'alternative-to' },
  { source: 'weight-space-programming', target: 'sft', type: 'alternative-to' },
  { source: 'weight-space-programming', target: 'process-reward', type: 'stacks-with' },
  { source: 'weight-space-programming', target: 'self-assessment', type: 'enables' },

  // 推理效率
  { source: 'paged-attention', target: 'kv-cache', type: 'enables' },
  { source: 'speculative-decoding', target: 'kv-cache', type: 'stacks-with' },
  { source: 'gqa-mqa', target: 'kv-cache', type: 'enables' },
  { source: 'flash-attention', target: 'transformer', type: 'enables' },
  { source: 'gptq-awq', target: 'gguf', type: 'stacks-with' },
  { source: 'continuous-batching', target: 'paged-attention', type: 'stacks-with' },
  { source: 'vllm', target: 'paged-attention', type: 'part-of' },
  { source: 'vllm', target: 'continuous-batching', type: 'part-of' },
  { source: 'inference-engine', target: 'vllm', type: 'evolved-from' },
  { source: 'gguf', target: 'inference-engine', type: 'stacks-with' },
  { source: 'gptq-awq', target: 'inference-engine', type: 'stacks-with' },
  { source: 'speculative-decoding', target: 'inference-engine', type: 'part-of' },
  { source: 'flashmap', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'flashmap', target: 'flow-matching', type: 'stacks-with' },
  { source: 'flashmap', target: 'diffusion-lm', type: 'alternative-to' },
  { source: 'flashmap', target: 'vllm', type: 'stacks-with' },
  { source: 'flashmap', target: 'inference-engine', type: 'part-of' },
  { source: 'lown', target: 'vlm', type: 'stacks-with' },
  { source: 'lown', target: 'diffusion-lm', type: 'stacks-with' },
  { source: 'lown', target: 'speculative-decoding', type: 'alternative-to' },

  { source: 'rimuru', target: 'vllm', type: 'stacks-with' },
  { source: 'rimuru', target: 'paged-attention', type: 'evolved-from' },
  { source: 'rimuru', target: 'moe', type: 'stacks-with' },
  { source: 'rimuru', target: 'kv-cache', type: 'enables' },
  { source: 'rimuru', target: 'inference-engine', type: 'part-of' },

  { source: 'acct', target: 'kv-cache', type: 'stacks-with' },
  { source: 'acct', target: 'speculative-decoding', type: 'stacks-with' },
  { source: 'acct', target: 'serving-gateway', type: 'stacks-with' },
  { source: 'acct', target: 'inference-engine', type: 'enables' },

  // RAG
  { source: 'rag', target: 'embedding', type: 'part-of' },
  { source: 'rag', target: 'vector-db', type: 'stacks-with' },
  { source: 'graphrag', target: 'rag', type: 'evolved-from' },
  { source: 'long-context', target: 'rag', type: 'alternative-to' },
  { source: 'long-context', target: 'rope', type: 'stacks-with' },
  { source: 'memory-agent', target: 'rag', type: 'stacks-with' },
  { source: 'memory-agent', target: 'react-agent', type: 'stacks-with' },
  { source: 'agentic-rag', target: 'rag', type: 'evolved-from' },
  { source: 'agentic-rag', target: 'react-agent', type: 'stacks-with' },
  { source: 'agentic-rag', target: 'graphrag', type: 'alternative-to' },
  { source: 'agentic-rag', target: 'tool-calling', type: 'stacks-with' },
  { source: 'agentic-rag', target: 'process-reward', type: 'stacks-with' },

  // Agent
  { source: 'react-agent', target: 'tool-calling', type: 'part-of' },
  { source: 'tool-calling', target: 'mcp', type: 'stacks-with' },
  { source: 'computer-use', target: 'vlm', type: 'stacks-with' },
  { source: 'computer-use', target: 'react-agent', type: 'evolved-from' },
  { source: 'multi-agent', target: 'react-agent', type: 'evolved-from' },
  { source: 'a2a', target: 'multi-agent', type: 'enables' },
  { source: 'a2a', target: 'mcp', type: 'stacks-with' },
  { source: 'mcp', target: 'tool-calling', type: 'enables' },
  { source: 'agent-harness', target: 'react-agent', type: 'stacks-with' },
  { source: 'agent-harness', target: 'multi-agent', type: 'stacks-with' },
  { source: 'agent-harness', target: 'tool-calling', type: 'part-of' },
  { source: 'agent-harness', target: 'computer-use', type: 'stacks-with' },
  { source: 'agent-harness', target: 'mcp', type: 'stacks-with' },
  { source: 'agent-skills', target: 'agent-harness', type: 'stacks-with' },
  { source: 'agent-skills', target: 'mcp', type: 'stacks-with' },
  { source: 'agent-skills', target: 'tool-calling', type: 'part-of' },
  { source: 'coral', target: 'memory-agent', type: 'evolved-from' },
  { source: 'coral', target: 'react-agent', type: 'stacks-with' },
  { source: 'coral', target: 'long-context', type: 'alternative-to' },
  { source: 'coral', target: 'agentic-rag', type: 'stacks-with' },
  { source: 'strategist', target: 'agent-harness', type: 'stacks-with' },
  { source: 'strategist', target: 'react-agent', type: 'evolved-from' },
  { source: 'strategist', target: 'multi-agent', type: 'stacks-with' },
  { source: 'strategist', target: 'cot', type: 'enables' },
  { source: 'strategist', target: 'agent-skills', type: 'stacks-with' },

  // 多模态
  { source: 'vlm', target: 'transformer', type: 'stacks-with' },
  { source: 'diffusion', target: 'flow-matching', type: 'alternative-to' },
  { source: 'omni-model', target: 'vlm', type: 'evolved-from' },
  { source: 'omni-model', target: 'whisper-asr', type: 'stacks-with' },
  { source: 'computer-use', target: 'omni-model', type: 'stacks-with' },
  { source: 'vla', target: 'vlm', type: 'evolved-from' },
  { source: 'vla', target: 'computer-use', type: 'stacks-with' },
  { source: 'vla', target: 'omni-model', type: 'stacks-with' },
  { source: 'world-model', target: 'vla', type: 'enables' },
  { source: 'world-model', target: 'vlm', type: 'stacks-with' },
  { source: 'world-model', target: 'diffusion', type: 'stacks-with' },

  { source: 'l3g-world', target: 'world-model', type: 'evolved-from' },
  { source: 'l3g-world', target: 'dit', type: 'stacks-with' },
  { source: 'l3g-world', target: 'diffusion', type: 'stacks-with' },
  { source: 'l3g-world', target: 'vla', type: 'enables' },
  { source: 'wave-forcing', target: 'diffusion', type: 'evolved-from' },
  { source: 'wave-forcing', target: 'dit', type: 'stacks-with' },
  { source: 'wave-forcing', target: 'world-model', type: 'stacks-with' },
  { source: 'wave-forcing', target: 'l3g-world', type: 'stacks-with' },

  // 评测安全
  { source: 'llm-judge', target: 'arena-eval', type: 'stacks-with' },
  { source: 'arena-eval', target: 'benchmarks', type: 'alternative-to' },
  { source: 'red-teaming', target: 'guardrails', type: 'enables' },
  { source: 'prompt-injection', target: 'rag', type: 'stacks-with' },
  { source: 'prompt-injection', target: 'tool-calling', type: 'stacks-with' },
  { source: 'guardrails', target: 'prompt-injection', type: 'enables' },
  { source: 'llm-judge', target: 'benchmarks', type: 'stacks-with' },
  { source: 'self-assessment', target: 'guardrails', type: 'stacks-with' },
  { source: 'self-assessment', target: 'red-teaming', type: 'stacks-with' },
  { source: 'self-assessment', target: 'llm-judge', type: 'alternative-to' },

  // 基建
  { source: 'distributed-train', target: 'moe', type: 'enables' },
  { source: 'distributed-train', target: 'cuda-gpu', type: 'stacks-with' },
  { source: 'inference-engine', target: 'cuda-gpu', type: 'stacks-with' },
  { source: 'serving-gateway', target: 'inference-engine', type: 'stacks-with' },
  { source: 'mlops-llmops', target: 'serving-gateway', type: 'stacks-with' },
  { source: 'mlops-llmops', target: 'llm-judge', type: 'stacks-with' },
  { source: 'vllm', target: 'inference-engine', type: 'part-of' },

  { source: 'loco', target: 'dpo', type: 'stacks-with' },
  { source: 'loco', target: 'cot', type: 'enables' },
  { source: 'loco', target: 'grpo', type: 'stacks-with' },
  { source: 'loco', target: 'process-reward', type: 'alternative-to' },

  { source: 'flashprove', target: 'guardrails', type: 'stacks-with' },
  { source: 'flashprove', target: 'self-assessment', type: 'stacks-with' },
  { source: 'flashprove', target: 'moe', type: 'stacks-with' },
  { source: 'flashprove', target: 'inference-engine', type: 'stacks-with' },

  { source: 'route-anything', target: 'serving-gateway', type: 'evolved-from' },
  { source: 'route-anything', target: 'acct', type: 'stacks-with' },
  { source: 'route-anything', target: 'multi-agent', type: 'stacks-with' },
  { source: 'route-anything', target: 'vla', type: 'stacks-with' },
  { source: 'route-anything', target: 'omni-model', type: 'stacks-with' },

  { source: 'looped-transformer', target: 'transformer', type: 'evolved-from' },
  { source: 'looped-transformer', target: 'moe', type: 'alternative-to' },
  { source: 'looped-transformer', target: 'mamba', type: 'stacks-with' },
  { source: 'looped-transformer', target: 'cot', type: 'enables' },

  { source: 'loopvq', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'loopvq', target: 'kv-cache', type: 'enables' },
  { source: 'loopvq', target: 'gptq-awq', type: 'stacks-with' },
  { source: 'loopvq', target: 'inference-engine', type: 'part-of' },

  { source: 'flowshift', target: 'omni-model', type: 'evolved-from' },
  { source: 'flowshift', target: 'flow-matching', type: 'stacks-with' },
  { source: 'flowshift', target: 'lora', type: 'stacks-with' },
  { source: 'flowshift', target: 'diffusion', type: 'alternative-to' },

  { source: 'zha', target: 'transformer', type: 'evolved-from' },
  { source: 'zha', target: 'latent-sparse-attention', type: 'alternative-to' },
  { source: 'zha', target: 'long-context', type: 'stacks-with' },
  { source: 'zha', target: 'kv-cache', type: 'stacks-with' },
  { source: 'zha', target: 'mamba', type: 'alternative-to' },

  { source: 'turnwise', target: 'grpo', type: 'evolved-from' },
  { source: 'turnwise', target: 'vlm', type: 'stacks-with' },
  { source: 'turnwise', target: 'process-reward', type: 'stacks-with' },
  { source: 'turnwise', target: 'rlhf', type: 'stacks-with' },

  { source: 'vflash', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'vflash', target: 'flashmap', type: 'stacks-with' },
  { source: 'vflash', target: 'vlm', type: 'stacks-with' },
  { source: 'vflash', target: 'vla', type: 'enables' },
  { source: 'vflash', target: 'world-model', type: 'stacks-with' },

  { source: 'muir', target: 'mamba', type: 'evolved-from' },
  { source: 'muir', target: 'transformer', type: 'alternative-to' },
  { source: 'muir', target: 'long-context', type: 'stacks-with' },
  { source: 'muir', target: 'kv-cache', type: 'alternative-to' },

  { source: 'sla', target: 'vla', type: 'evolved-from' },
  { source: 'sla', target: 'vlm', type: 'stacks-with' },
  { source: 'sla', target: 'world-model', type: 'stacks-with' },
  { source: 'sla', target: 'vflash', type: 'stacks-with' },

  { source: 'harness-s', target: 'agent-harness', type: 'stacks-with' },
  { source: 'harness-s', target: 'grpo', type: 'stacks-with' },
  { source: 'harness-s', target: 'react-agent', type: 'enables' },
  { source: 'harness-s', target: 'tool-calling', type: 'stacks-with' },

  { source: 'recsa', target: 'transformer', type: 'evolved-from' },
  { source: 'recsa', target: 'zha', type: 'alternative-to' },
  { source: 'recsa', target: 'latent-sparse-attention', type: 'alternative-to' },
  { source: 'recsa', target: 'long-context', type: 'stacks-with' },
  { source: 'recsa', target: 'kv-cache', type: 'stacks-with' },
  { source: 'recsa', target: 'rope', type: 'stacks-with' },

  { source: 'speculative-listening', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'speculative-listening', target: 'whisper-asr', type: 'stacks-with' },
  { source: 'speculative-listening', target: 'omni-model', type: 'stacks-with' },
  { source: 'speculative-listening', target: 'tool-calling', type: 'stacks-with' },

  { source: 'coca-cola', target: 'tool-calling', type: 'evolved-from' },
  { source: 'coca-cola', target: 'react-agent', type: 'stacks-with' },
  { source: 'coca-cola', target: 'agent-harness', type: 'stacks-with' },
  { source: 'coca-cola', target: 'long-context', type: 'alternative-to' },
  { source: 'coca-cola', target: 'embedding', type: 'stacks-with' },

  { source: 'p2-mopd', target: 'sft', type: 'evolved-from' },
  { source: 'p2-mopd', target: 'dpo', type: 'stacks-with' },
  { source: 'p2-mopd', target: 'grpo', type: 'stacks-with' },
  { source: 'p2-mopd', target: 'lora', type: 'stacks-with' },

  { source: 'lowram', target: 'kv-cache', type: 'enables' },
  { source: 'lowram', target: 'mla', type: 'alternative-to' },
  { source: 'lowram', target: 'gqa-mqa', type: 'stacks-with' },
  { source: 'lowram', target: 'gptq-awq', type: 'stacks-with' },
  { source: 'lowram', target: 'paged-attention', type: 'stacks-with' },

  { source: 'a2-meas', target: 'vla', type: 'evolved-from' },
  { source: 'a2-meas', target: 'world-model', type: 'stacks-with' },
  { source: 'a2-meas', target: 'multi-agent', type: 'stacks-with' },
  { source: 'a2-meas', target: 'agent-harness', type: 'stacks-with' },
  { source: 'a2-meas', target: 'react-agent', type: 'stacks-with' },

  { source: 'lingbot-touch', target: 'vla', type: 'enables' },
  { source: 'lingbot-touch', target: 'sla', type: 'stacks-with' },
  { source: 'lingbot-touch', target: 'diffusion', type: 'stacks-with' },
  { source: 'lingbot-touch', target: 'world-model', type: 'stacks-with' },

  { source: 'worldfoundry', target: 'world-model', type: 'enables' },
  { source: 'worldfoundry', target: 'l3g-world', type: 'stacks-with' },
  { source: 'worldfoundry', target: 'vla', type: 'stacks-with' },
  { source: 'worldfoundry', target: 'benchmarks', type: 'stacks-with' },
  { source: 'worldfoundry', target: 'mlops-llmops', type: 'stacks-with' },

  { source: 'tree-ising', target: 'weight-space-programming', type: 'evolved-from' },
  { source: 'tree-ising', target: 'sft', type: 'alternative-to' },
  { source: 'tree-ising', target: 'lora', type: 'alternative-to' },
  { source: 'tree-ising', target: 'self-assessment', type: 'stacks-with' },

  { source: 'wicl', target: 'world-model', type: 'stacks-with' },
  { source: 'wicl', target: 'vla', type: 'alternative-to' },
  { source: 'wicl', target: 'memory-agent', type: 'stacks-with' },
  { source: 'wicl', target: 'react-agent', type: 'stacks-with' },

  { source: 'world-action-model', target: 'world-model', type: 'evolved-from' },
  { source: 'world-action-model', target: 'vla', type: 'alternative-to' },
  { source: 'world-action-model', target: 'diffusion', type: 'stacks-with' },
  { source: 'world-action-model', target: 'dit', type: 'stacks-with' },
  { source: 'world-action-model', target: 'worldfoundry', type: 'stacks-with' },
  { source: 'world-action-model', target: 'wicl', type: 'stacks-with' },

  { source: 'steerdistill', target: 'gptq-awq', type: 'stacks-with' },
  { source: 'steerdistill', target: 'p2-mopd', type: 'stacks-with' },
  { source: 'steerdistill', target: 'react-agent', type: 'stacks-with' },
  { source: 'steerdistill', target: 'tool-calling', type: 'stacks-with' },
  { source: 'steerdistill', target: 'agent-harness', type: 'stacks-with' },

  { source: 'sinkstate', target: 'mamba', type: 'stacks-with' },
  { source: 'sinkstate', target: 'lowram', type: 'stacks-with' },
  { source: 'sinkstate', target: 'rimuru', type: 'stacks-with' },
  { source: 'sinkstate', target: 'inference-engine', type: 'stacks-with' },

  { source: 'evolving-infra', target: 'kv-cache', type: 'stacks-with' },
  { source: 'evolving-infra', target: 'continuous-batching', type: 'stacks-with' },
  { source: 'evolving-infra', target: 'paged-attention', type: 'stacks-with' },
  { source: 'evolving-infra', target: 'serving-gateway', type: 'stacks-with' },
  { source: 'evolving-infra', target: 'agent-harness', type: 'stacks-with' },
  { source: 'evolving-infra', target: 'computer-use', type: 'stacks-with' },
  { source: 'evolving-infra', target: 'vllm', type: 'stacks-with' },

  { source: 'frequency-aware-remasking', target: 'diffusion-lm', type: 'stacks-with' },
  { source: 'frequency-aware-remasking', target: 'speculative-decoding', type: 'stacks-with' },
  { source: 'frequency-aware-remasking', target: 'dtca', type: 'stacks-with' },

  { source: 'wikitrace', target: 'memory-agent', type: 'evolved-from' },
  { source: 'wikitrace', target: 'agentic-rag', type: 'stacks-with' },
  { source: 'wikitrace', target: 'react-agent', type: 'stacks-with' },
  { source: 'wikitrace', target: 'tool-calling', type: 'stacks-with' },
  { source: 'wikitrace', target: 'agent-skills', type: 'stacks-with' },

  { source: 'llmon', target: 'prompt-injection', type: 'enables' },
  { source: 'llmon', target: 'guardrails', type: 'stacks-with' },
  { source: 'llmon', target: 'red-teaming', type: 'stacks-with' },
  { source: 'llmon', target: 'sft', type: 'stacks-with' },
  { source: 'llmon', target: 'rag', type: 'stacks-with' },
  { source: 'llmon', target: 'tool-calling', type: 'stacks-with' },

  { source: 'physloop', target: 'world-model', type: 'stacks-with' },
  { source: 'physloop', target: 'diffusion', type: 'stacks-with' },
  { source: 'physloop', target: 'a-rsi', type: 'stacks-with' },
  { source: 'physloop', target: 'agent-harness', type: 'stacks-with' },
  { source: 'physloop', target: 'react-agent', type: 'stacks-with' },

  { source: 'duo-rwm', target: 'world-model', type: 'evolved-from' },
  { source: 'duo-rwm', target: 'omni-model', type: 'stacks-with' },
  { source: 'duo-rwm', target: 'world-action-model', type: 'stacks-with' },
  { source: 'duo-rwm', target: 'whisper-asr', type: 'stacks-with' },
  { source: 'duo-rwm', target: 'speculative-listening', type: 'stacks-with' },
  { source: 'duo-rwm', target: 'wave-forcing', type: 'stacks-with' },

  { source: 'so-arena', target: 'benchmarks', type: 'evolved-from' },
  { source: 'so-arena', target: 'arena-eval', type: 'stacks-with' },
  { source: 'so-arena', target: 'llm-judge', type: 'stacks-with' },
  { source: 'so-arena', target: 'route-anything', type: 'stacks-with' },
  { source: 'so-arena', target: 'tool-calling', type: 'stacks-with' },
  { source: 'so-arena', target: 'agent-harness', type: 'stacks-with' },

  { source: 'foam', target: 'transformer', type: 'stacks-with' },
  { source: 'foam', target: 'distributed-train', type: 'stacks-with' },
  { source: 'foam', target: 'moe', type: 'stacks-with' },
  { source: 'foam', target: 'sft', type: 'stacks-with' },

  { source: 'hdm', target: 'so-arena', type: 'stacks-with' },
  { source: 'hdm', target: 'cot', type: 'stacks-with' },
  { source: 'hdm', target: 'route-anything', type: 'stacks-with' },
  { source: 'hdm', target: 'coral', type: 'stacks-with' },
  { source: 'hdm', target: 'lown', type: 'stacks-with' },
  { source: 'hdm', target: 'speculative-decoding', type: 'stacks-with' },

  { source: 'g-star', target: 'dit', type: 'alternative-to' },
  { source: 'g-star', target: 'diffusion', type: 'alternative-to' },
  { source: 'g-star', target: 'transformer', type: 'stacks-with' },
  { source: 'g-star', target: 'kv-cache', type: 'stacks-with' },
  { source: 'g-star', target: 'speculative-decoding', type: 'stacks-with' },

  { source: 'loopback-transformer', target: 'looped-transformer', type: 'evolved-from' },
  { source: 'loopback-transformer', target: 'transformer', type: 'evolved-from' },
  { source: 'loopvq', target: 'loopback-transformer', type: 'stacks-with' },

  { source: 'mmflash', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'mmflash', target: 'flashmap', type: 'stacks-with' },
  { source: 'mmflash', target: 'vlm', type: 'stacks-with' },
  { source: 'mmflash', target: 'vflash', type: 'stacks-with' },
  { source: 'mmflash', target: 'vllm', type: 'stacks-with' },

  { source: 'mirix-2', target: 'memory-agent', type: 'evolved-from' },
  { source: 'mirix-2', target: 'multi-agent', type: 'stacks-with' },
  { source: 'mirix-2', target: 'wikitrace', type: 'stacks-with' },
  { source: 'mirix-2', target: 'vector-db', type: 'stacks-with' },
  { source: 'mirix-2', target: 'agent-skills', type: 'stacks-with' },

  { source: 'mova', target: 'moe', type: 'evolved-from' },
  { source: 'mova', target: 'transformer', type: 'stacks-with' },
  { source: 'mova', target: 'gqa-mqa', type: 'stacks-with' },
  { source: 'mova', target: 'flash-attention', type: 'stacks-with' },
  { source: 'mova', target: 'mla', type: 'alternative-to' },
  { source: 'mova', target: 'kv-cache', type: 'stacks-with' },

  { source: 'crossrpo', target: 'grpo', type: 'evolved-from' },
  { source: 'crossrpo', target: 'vlm', type: 'stacks-with' },
  { source: 'crossrpo', target: 'tool-calling', type: 'stacks-with' },
  { source: 'crossrpo', target: 'lown', type: 'stacks-with' },
  { source: 'crossrpo', target: 'process-reward', type: 'stacks-with' },

  { source: 'spillway', target: 'prompt-injection', type: 'enables' },
  { source: 'spillway', target: 'guardrails', type: 'stacks-with' },
  { source: 'spillway', target: 'tool-calling', type: 'stacks-with' },
  { source: 'spillway', target: 'mcp', type: 'stacks-with' },
  { source: 'spillway', target: 'llmon', type: 'stacks-with' },
  { source: 'spillway', target: 'agent-harness', type: 'stacks-with' },

  { source: 'forceharness', target: 'agent-harness', type: 'evolved-from' },
  { source: 'forceharness', target: 'tool-calling', type: 'stacks-with' },
  { source: 'forceharness', target: 'vla', type: 'stacks-with' },
  { source: 'forceharness', target: 'wicl', type: 'stacks-with' },
  { source: 'forceharness', target: 'lingbot-touch', type: 'stacks-with' },

  { source: 'fastframes', target: 'diffusion', type: 'evolved-from' },
  { source: 'fastframes', target: 'dit', type: 'stacks-with' },
  { source: 'fastframes', target: 'kv-cache', type: 'stacks-with' },
  { source: 'fastframes', target: 'world-model', type: 'stacks-with' },
  { source: 'fastframes', target: 'wave-forcing', type: 'stacks-with' },

  { source: 'pi4', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'pi4', target: 'world-model', type: 'stacks-with' },
  { source: 'pi4', target: 'l3g-world', type: 'stacks-with' },
  { source: 'pi4', target: 'vlm', type: 'stacks-with' },

  { source: 'multi-branch-transformer', target: 'transformer', type: 'evolved-from' },
  { source: 'multi-branch-transformer', target: 'moe', type: 'stacks-with' },
  { source: 'multi-branch-transformer', target: 'kv-cache', type: 'stacks-with' },
  { source: 'multi-branch-transformer', target: 'long-context', type: 'stacks-with' },
  { source: 'multi-branch-transformer', target: 'inference-engine', type: 'stacks-with' },

  { source: 'curvdelta', target: 'lora', type: 'stacks-with' },
  { source: 'curvdelta', target: 'sft', type: 'stacks-with' },
  { source: 'curvdelta', target: 'weight-space-programming', type: 'stacks-with' },
  { source: 'curvdelta', target: 'tree-ising', type: 'stacks-with' },

  { source: 'worldruler', target: 'world-model', type: 'evolved-from' },
  { source: 'worldruler', target: 'diffusion', type: 'stacks-with' },
  { source: 'worldruler', target: 'l3g-world', type: 'stacks-with' },
  { source: 'worldruler', target: 'wicl', type: 'stacks-with' },
  { source: 'worldruler', target: 'fastframes', type: 'stacks-with' },
  { source: 'worldruler', target: 'worldfoundry', type: 'stacks-with' },

  { source: 'chorus', target: 'transformer', type: 'stacks-with' },
  { source: 'chorus', target: 'moe', type: 'alternative-to' },
  { source: 'chorus', target: 'embedding', type: 'stacks-with' },

  { source: 'flashmorph2', target: 'transformer', type: 'evolved-from' },
  { source: 'flashmorph2', target: 'mamba', type: 'stacks-with' },
  { source: 'flashmorph2', target: 'long-context', type: 'enables' },
  { source: 'flashmorph2', target: 'muir', type: 'stacks-with' },

  { source: 'jeveration', target: 'so-arena', type: 'stacks-with' },
  { source: 'jeveration', target: 'vlm', type: 'stacks-with' },
  { source: 'jeveration', target: 'diffusion', type: 'alternative-to' },
  { source: 'jeveration', target: 'omni-model', type: 'stacks-with' },

  { source: 'g-mtp', target: 'mtp', type: 'evolved-from' },
  { source: 'g-mtp', target: 'speculative-decoding', type: 'stacks-with' },
  { source: 'g-mtp', target: 'kv-cache', type: 'stacks-with' },
  { source: 'g-mtp', target: 'vllm', type: 'stacks-with' },

  { source: 'skillplumber', target: 'agent-skills', type: 'evolved-from' },
  { source: 'skillplumber', target: 'agent-harness', type: 'stacks-with' },
  { source: 'skillplumber', target: 'react-agent', type: 'stacks-with' },
  { source: 'skillplumber', target: 'computer-use', type: 'stacks-with' },
  { source: 'skillplumber', target: 'a-rsi', type: 'stacks-with' },

  { source: 'memfolder', target: 'memory-agent', type: 'evolved-from' },
  { source: 'memfolder', target: 'long-context', type: 'stacks-with' },
  { source: 'memfolder', target: 'mirix-2', type: 'stacks-with' },
  { source: 'memfolder', target: 'wikitrace', type: 'stacks-with' },
  { source: 'memfolder', target: 'rag', type: 'stacks-with' },

  { source: 'canon-layers', target: 'transformer', type: 'stacks-with' },
  { source: 'canon-layers', target: 'mamba', type: 'stacks-with' },
  { source: 'canon-layers', target: 'rope', type: 'stacks-with' },

  { source: 'dloop', target: 'diffusion-lm', type: 'evolved-from' },
  { source: 'dloop', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'dloop', target: 'frequency-aware-remasking', type: 'stacks-with' },

  { source: 'grepmem', target: 'memory-agent', type: 'evolved-from' },
  { source: 'grepmem', target: 'memfolder', type: 'alternative-to' },
  { source: 'grepmem', target: 'vector-db', type: 'alternative-to' },
  { source: 'grepmem', target: 'tool-calling', type: 'stacks-with' },
  { source: 'grepmem', target: 'long-context', type: 'stacks-with' },

  { source: 'mhc', target: 'transformer', type: 'evolved-from' },
  { source: 'mhc', target: 'moe', type: 'stacks-with' },
  { source: 'mhc', target: 'distributed-train', type: 'stacks-with' },

  { source: 'memonce', target: 'transformer', type: 'evolved-from' },
  { source: 'memonce', target: 'kv-cache', type: 'alternative-to' },
  { source: 'memonce', target: 'long-context', type: 'enables' },
  { source: 'memonce', target: 'memory-agent', type: 'stacks-with' },
  { source: 'memonce', target: 'mamba', type: 'stacks-with' },
  { source: 'memonce', target: 'grepmem', type: 'alternative-to' },

  { source: 'loopres', target: 'looped-transformer', type: 'evolved-from' },
  { source: 'loopres', target: 'loopback-transformer', type: 'stacks-with' },
  { source: 'loopres', target: 'sft', type: 'stacks-with' },
  { source: 'loopres', target: 'transformer', type: 'evolved-from' },

  { source: 'aprm', target: 'process-reward', type: 'evolved-from' },
  { source: 'aprm', target: 'grpo', type: 'stacks-with' },
  { source: 'aprm', target: 'cot', type: 'stacks-with' },
  { source: 'aprm', target: 'rlhf', type: 'stacks-with' },

  { source: 'nohaircache', target: 'kv-cache', type: 'stacks-with' },
  { source: 'nohaircache', target: 'long-context', type: 'enables' },
  { source: 'nohaircache', target: 'paged-attention', type: 'stacks-with' },
  { source: 'nohaircache', target: 'lowram', type: 'stacks-with' },

  { source: 'loom-attention', target: 'transformer', type: 'evolved-from' },
  { source: 'loom-attention', target: 'mhc', type: 'alternative-to' },
  { source: 'loom-attention', target: 'gqa-mqa', type: 'stacks-with' },

  { source: 'rlvb', target: 'process-reward', type: 'alternative-to' },
  { source: 'rlvb', target: 'grpo', type: 'alternative-to' },
  { source: 'rlvb', target: 'rlhf', type: 'evolved-from' },
  { source: 'rlvb', target: 'react-agent', type: 'stacks-with' },

  { source: 'loop-behind', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'loop-behind', target: 'kv-cache', type: 'stacks-with' },
  { source: 'loop-behind', target: 'loopres', type: 'stacks-with' },
  { source: 'loop-behind', target: 'speculative-decoding', type: 'stacks-with' },

  { source: 'molt', target: 'looped-transformer', type: 'evolved-from' },
  { source: 'molt', target: 'kv-cache', type: 'stacks-with' },
  { source: 'molt', target: 'moe', type: 'stacks-with' },
  { source: 'molt', target: 'loopres', type: 'alternative-to' },

  { source: 'nightwatch', target: 'computer-use', type: 'stacks-with' },
  { source: 'nightwatch', target: 'vlm', type: 'stacks-with' },
  { source: 'nightwatch', target: 'agent-harness', type: 'stacks-with' },

  { source: 'deltarae', target: 'dit', type: 'stacks-with' },
  { source: 'deltarae', target: 'diffusion', type: 'stacks-with' },
  { source: 'deltarae', target: 'world-model', type: 'enables' },
  { source: 'deltarae', target: 'fastframes', type: 'stacks-with' },

  { source: 'dylomo-dit', target: 'dit', type: 'evolved-from' },
  { source: 'dylomo-dit', target: 'moe', type: 'stacks-with' },
  { source: 'dylomo-dit', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'dylomo-dit', target: 'diffusion', type: 'stacks-with' },

  { source: 'floodgates', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'floodgates', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'floodgates', target: 'mtp', type: 'stacks-with' },
  { source: 'floodgates', target: 'lora', type: 'stacks-with' },
  { source: 'floodgates', target: 'loop-behind', type: 'alternative-to' },
  { source: 'floodgates', target: 'kv-cache', type: 'stacks-with' },

  { source: 'shownow', target: 'world-model', type: 'stacks-with' },
  { source: 'shownow', target: 'fastframes', type: 'stacks-with' },
  { source: 'shownow', target: 'speculative-decoding', type: 'stacks-with' },
  { source: 'shownow', target: 'speculative-listening', type: 'stacks-with' },


  { source: 'stable-gdn-2', target: 'mamba', type: 'evolved-from' },
  { source: 'stable-gdn-2', target: 'muir', type: 'alternative-to' },
  { source: 'stable-gdn-2', target: 'canon-layers', type: 'stacks-with' },
  { source: 'stable-gdn-2', target: 'long-context', type: 'enables' },

  { source: 'dicalm', target: 'diffusion-lm', type: 'evolved-from' },
  { source: 'dicalm', target: 'dloop', type: 'stacks-with' },
  { source: 'dicalm', target: 'gqa-mqa', type: 'stacks-with' },
  { source: 'dicalm', target: 'speculative-decoding', type: 'stacks-with' },

  { source: 'flyingstart', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'flyingstart', target: 'loop-behind', type: 'stacks-with' },
  { source: 'flyingstart', target: 'speculative-decoding', type: 'stacks-with' },
  { source: 'flyingstart', target: 'floodgates', type: 'stacks-with' },


  { source: 'dfly2', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'dfly2', target: 'kv-cache', type: 'stacks-with' },
  { source: 'dfly2', target: 'latent-sparse-attention', type: 'stacks-with' },
  { source: 'dfly2', target: 'long-context', type: 'enables' },
  { source: 'dfly2', target: 'floodgates', type: 'alternative-to' },

  { source: 'transharness', target: 'agent-harness', type: 'evolved-from' },
  { source: 'transharness', target: 'agent-skills', type: 'stacks-with' },
  { source: 'transharness', target: 'skillplumber', type: 'stacks-with' },
  { source: 'transharness', target: 'react-agent', type: 'stacks-with' },
  { source: 'transharness', target: 'tool-calling', type: 'stacks-with' },

  { source: 'splice', target: 'grpo', type: 'stacks-with' },
  { source: 'splice', target: 'rlvb', type: 'stacks-with' },
  { source: 'splice', target: 'react-agent', type: 'stacks-with' },
  { source: 'splice', target: 'process-reward', type: 'alternative-to' },

  { source: 'basersi', target: 'agent-harness', type: 'evolved-from' },
  { source: 'basersi', target: 'a-rsi', type: 'stacks-with' },
  { source: 'basersi', target: 'weight-space-programming', type: 'stacks-with' },
  { source: 'basersi', target: 'vlm', type: 'stacks-with' },

  { source: 'maco-rl', target: 'grpo', type: 'stacks-with' },
  { source: 'maco-rl', target: 'splice', type: 'stacks-with' },
  { source: 'maco-rl', target: 'react-agent', type: 'stacks-with' },
  { source: 'maco-rl', target: 'agent-harness', type: 'stacks-with' },

  { source: 'dmtp', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'dmtp', target: 'mtp', type: 'stacks-with' },
  { source: 'dmtp', target: 'g-mtp', type: 'alternative-to' },
  { source: 'dmtp', target: 'dfly2', type: 'stacks-with' },

  { source: 'sampler-replay', target: 'grpo', type: 'stacks-with' },
  { source: 'sampler-replay', target: 'moe', type: 'stacks-with' },
  { source: 'sampler-replay', target: 'gptq-awq', type: 'stacks-with' },
  { source: 'sampler-replay', target: 'kv-cache', type: 'stacks-with' },

  { source: 'tala', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'tala', target: 'kv-cache', type: 'enables' },
  { source: 'tala', target: 'mla', type: 'stacks-with' },
  { source: 'tala', target: 'loopvq', type: 'stacks-with' },
  { source: 'tala', target: 'transformer', type: 'stacks-with' },

  { source: 'memryoshka', target: 'vlm', type: 'stacks-with' },
  { source: 'memryoshka', target: 'memory-agent', type: 'stacks-with' },
  { source: 'memryoshka', target: 'long-context', type: 'stacks-with' },
  { source: 'memryoshka', target: 'deltarae', type: 'stacks-with' },

  { source: 'envopt', target: 'a-rsi', type: 'stacks-with' },
  { source: 'envopt', target: 'grpo', type: 'stacks-with' },
  { source: 'envopt', target: 'agent-harness', type: 'stacks-with' },
  { source: 'envopt', target: 'tool-calling', type: 'stacks-with' },
  { source: 'envopt', target: 'basersi', type: 'stacks-with' },

  { source: 'freehand', target: 'agent-harness', type: 'evolved-from' },
  { source: 'freehand', target: 'transharness', type: 'alternative-to' },
  { source: 'freehand', target: 'memory-agent', type: 'stacks-with' },
  { source: 'freehand', target: 'react-agent', type: 'stacks-with' },
  { source: 'freehand', target: 'tool-calling', type: 'stacks-with' },

  { source: 'evalopt', target: 'llm-judge', type: 'evolved-from' },
  { source: 'evalopt', target: 'arena-eval', type: 'stacks-with' },
  { source: 'evalopt', target: 'agent-harness', type: 'stacks-with' },
  { source: 'evalopt', target: 'envopt', type: 'stacks-with' },

  { source: 'msa2', target: 'gqa-mqa', type: 'evolved-from' },
  { source: 'msa2', target: 'latent-sparse-attention', type: 'alternative-to' },
  { source: 'msa2', target: 'kv-cache', type: 'enables' },
  { source: 'msa2', target: 'moe', type: 'stacks-with' },
  { source: 'msa2', target: 'long-context', type: 'enables' },

  { source: 'mflashkv', target: 'msa2', type: 'stacks-with' },
  { source: 'mflashkv', target: 'kv-cache', type: 'evolved-from' },
  { source: 'mflashkv', target: 'paged-attention', type: 'stacks-with' },
  { source: 'mflashkv', target: 'long-context', type: 'enables' },

  { source: 'memrsi', target: 'memory-agent', type: 'enables' },
  { source: 'memrsi', target: 'agent-harness', type: 'evolved-from' },
  { source: 'memrsi', target: 'a-rsi', type: 'stacks-with' },
  { source: 'memrsi', target: 'basersi', type: 'stacks-with' },
  { source: 'memrsi', target: 'envopt', type: 'stacks-with' },
  { source: 'memrsi', target: 'grpo', type: 'stacks-with' },

  { source: 'recurloop', target: 'looped-transformer', type: 'evolved-from' },
  { source: 'recurloop', target: 'molt', type: 'stacks-with' },
  { source: 'recurloop', target: 'loom-attention', type: 'stacks-with' },
  { source: 'recurloop', target: 'transformer', type: 'stacks-with' },
  { source: 'recurloop', target: 'kv-cache', type: 'stacks-with' },

  { source: 'ark', target: 'transformer', type: 'evolved-from' },
  { source: 'ark', target: 'mamba', type: 'stacks-with' },
  { source: 'ark', target: 'kv-cache', type: 'enables' },
  { source: 'ark', target: 'flash-attention', type: 'alternative-to' },
  { source: 'ark', target: 'long-context', type: 'enables' },
  { source: 'ark', target: 'gqa-mqa', type: 'stacks-with' },

  { source: 'dstreamer', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'dstreamer', target: 'kv-cache', type: 'stacks-with' },
  { source: 'dstreamer', target: 'continuous-batching', type: 'stacks-with' },
  { source: 'dstreamer', target: 'diffusion-lm', type: 'stacks-with' },
  { source: 'dstreamer', target: 'dmtp', type: 'alternative-to' },
  { source: 'dstreamer', target: 'grpo', type: 'stacks-with' },
  { source: 'dstreamer', target: 'vllm', type: 'stacks-with' },

  { source: 'ple', target: 'chorus', type: 'alternative-to' },
  { source: 'ple', target: 'moe', type: 'stacks-with' },
  { source: 'ple', target: 'transformer', type: 'stacks-with' },
  { source: 'ple', target: 'stable-gdn-2', type: 'stacks-with' },
  { source: 'ple', target: 'embedding', type: 'stacks-with' },
  { source: 'ple', target: 'msa2', type: 'stacks-with' },
  { source: 'ple', target: 'mhc', type: 'stacks-with' },

  { source: 'gpl', target: 'computer-use', type: 'enables' },
  { source: 'gpl', target: 'grpo', type: 'stacks-with' },
  { source: 'gpl', target: 'nightwatch', type: 'stacks-with' },
  { source: 'gpl', target: 'vlm', type: 'stacks-with' },
  { source: 'gpl', target: 'agent-harness', type: 'stacks-with' },

  { source: 'prismguard', target: 'guardrails', type: 'evolved-from' },
  { source: 'prismguard', target: 'llm-judge', type: 'alternative-to' },
  { source: 'prismguard', target: 'tool-calling', type: 'stacks-with' },
  { source: 'prismguard', target: 'agent-harness', type: 'stacks-with' },
  { source: 'prismguard', target: 'prompt-injection', type: 'enables' },
  { source: 'prismguard', target: 'spillway', type: 'stacks-with' },

  { source: 'language-flow', target: 'flow-matching', type: 'evolved-from' },
  { source: 'language-flow', target: 'diffusion-lm', type: 'alternative-to' },
  { source: 'language-flow', target: 'diffusion', type: 'stacks-with' },
  { source: 'language-flow', target: 'transformer', type: 'stacks-with' },

  { source: 'liteca', target: 'dit', type: 'stacks-with' },
  { source: 'liteca', target: 'diffusion', type: 'stacks-with' },

  { source: 'specwam', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'specwam', target: 'world-action-model', type: 'enables' },
  { source: 'specwam', target: 'flow-matching', type: 'stacks-with' },
  { source: 'specwam', target: 'vla', type: 'stacks-with' },
  { source: 'specwam', target: 'lora', type: 'stacks-with' },
  { source: 'specwam', target: 'dstreamer', type: 'stacks-with' },

  { source: 'lod-attention', target: 'latent-sparse-attention', type: 'alternative-to' },
  { source: 'lod-attention', target: 'msa2', type: 'alternative-to' },
  { source: 'lod-attention', target: 'zha', type: 'stacks-with' },
  { source: 'lod-attention', target: 'kv-cache', type: 'stacks-with' },
  { source: 'lod-attention', target: 'long-context', type: 'enables' },

  { source: 'glad-mtp', target: 'mtp', type: 'evolved-from' },
  { source: 'glad-mtp', target: 'speculative-decoding', type: 'stacks-with' },
  { source: 'glad-mtp', target: 'mhc', type: 'stacks-with' },
  { source: 'glad-mtp', target: 'g-mtp', type: 'alternative-to' },

  { source: 'harness-adapter', target: 'agent-harness', type: 'stacks-with' },
  { source: 'harness-adapter', target: 'lora', type: 'part-of' },
  { source: 'harness-adapter', target: 'grpo', type: 'stacks-with' },
  { source: 'harness-adapter', target: 'transharness', type: 'alternative-to' },

  { source: 'loopmax', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'loopmax', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'loopmax', target: 'floodgates', type: 'alternative-to' },
  { source: 'loopmax', target: 'kv-cache', type: 'stacks-with' },

  { source: 'weight-space-learning', target: 'weight-space-programming', type: 'alternative-to' },
  { source: 'weight-space-learning', target: 'embedding', type: 'stacks-with' },
  { source: 'weight-space-learning', target: 'transformer', type: 'stacks-with' },

  { source: 'update-aware-reasoning', target: 'rlhf', type: 'stacks-with' },
  { source: 'update-aware-reasoning', target: 'cot', type: 'stacks-with' },
  { source: 'update-aware-reasoning', target: 'red-teaming', type: 'stacks-with' },

  { source: 'ecos', target: 'p2-mopd', type: 'stacks-with' },
  { source: 'ecos', target: 'steerdistill', type: 'stacks-with' },
  { source: 'ecos', target: 'grpo', type: 'stacks-with' },

  { source: 'anchor-producer', target: 'whisper-asr', type: 'stacks-with' },
  { source: 'anchor-producer', target: 'omni-model', type: 'stacks-with' },
  { source: 'anchor-producer', target: 'speculative-listening', type: 'stacks-with' },
  { source: 'anchor-producer', target: 'cot', type: 'stacks-with' },

  { source: 'armil', target: 'evolving-infra', type: 'stacks-with' },
  { source: 'armil', target: 'inference-engine', type: 'stacks-with' },
  { source: 'armil', target: 'a-rsi', type: 'stacks-with' },
  { source: 'armil', target: 'basersi', type: 'alternative-to' },

  { source: 'refmem', target: 'kv-cache', type: 'evolved-from' },
  { source: 'refmem', target: 'long-context', type: 'stacks-with' },
  { source: 'refmem', target: 'memory-agent', type: 'alternative-to' },
  { source: 'refmem', target: 'grpo', type: 'stacks-with' },

  { source: 'authoritykv', target: 'kv-cache', type: 'stacks-with' },
  { source: 'authoritykv', target: 'nohaircache', type: 'stacks-with' },
  { source: 'authoritykv', target: 'prompt-injection', type: 'stacks-with' },
  { source: 'authoritykv', target: 'guardrails', type: 'stacks-with' },
  { source: 'authoritykv', target: 'refmem', type: 'stacks-with' },

  { source: 'causalvit', target: 'vlm', type: 'part-of' },
  { source: 'causalvit', target: 'long-context', type: 'stacks-with' },
  { source: 'causalvit', target: 'omni-model', type: 'stacks-with' },
  { source: 'causalvit', target: 'latent-sparse-attention', type: 'stacks-with' },

  { source: 'sc-dllm', target: 'diffusion-lm', type: 'evolved-from' },
  { source: 'sc-dllm', target: 'language-flow', type: 'alternative-to' },
  { source: 'sc-dllm', target: 'diffusion', type: 'stacks-with' },
  { source: 'sc-dllm', target: 'frequency-aware-remasking', type: 'stacks-with' },

  { source: 'searchevo', target: 'agent-harness', type: 'evolved-from' },
  { source: 'searchevo', target: 'memrsi', type: 'stacks-with' },
  { source: 'searchevo', target: 'harness-adapter', type: 'alternative-to' },
  { source: 'searchevo', target: 'tool-calling', type: 'stacks-with' },
  { source: 'searchevo', target: 'a-rsi', type: 'stacks-with' },

  { source: 'code-as-pixels', target: 'diffusion', type: 'stacks-with' },
  { source: 'code-as-pixels', target: 'flow-matching', type: 'stacks-with' },
  { source: 'code-as-pixels', target: 'react-agent', type: 'stacks-with' },
  { source: 'code-as-pixels', target: 'dit', type: 'stacks-with' },


  { source: 'single-forward-self-speculative-decoding', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'single-forward-self-speculative-decoding', target: 'diffusion-lm', type: 'stacks-with' },
  { source: 'single-forward-self-speculative-decoding', target: 'dfly2', type: 'alternative-to' },
  { source: 'single-forward-self-speculative-decoding', target: 'vllm', type: 'stacks-with' },
  { source: 'single-forward-self-speculative-decoding', target: 'moe', type: 'stacks-with' },

  { source: 'activation-context', target: 'agent-harness', type: 'stacks-with' },
  { source: 'activation-context', target: 'coca-cola', type: 'alternative-to' },
  { source: 'activation-context', target: 'kv-cache', type: 'stacks-with' },
  { source: 'activation-context', target: 'long-context', type: 'stacks-with' },
  { source: 'activation-context', target: 'multi-agent', type: 'stacks-with' },

  { source: 'picovm', target: 'computer-use', type: 'stacks-with' },
  { source: 'picovm', target: 'agent-harness', type: 'stacks-with' },
  { source: 'picovm', target: 'evolving-infra', type: 'stacks-with' },


  { source: 'loopexit', target: 'looped-transformer', type: 'stacks-with' },
  { source: 'loopexit', target: 'kv-cache', type: 'stacks-with' },
  { source: 'loopexit', target: 'loop-behind', type: 'stacks-with' },
  { source: 'loopexit', target: 'flyingstart', type: 'stacks-with' },

  { source: 'piedpiperkv', target: 'kv-cache', type: 'stacks-with' },
  { source: 'piedpiperkv', target: 'depthgraft', type: 'alternative-to' },
  { source: 'piedpiperkv', target: 'authoritykv', type: 'alternative-to' },
  { source: 'piedpiperkv', target: 'long-context', type: 'enables' },

  { source: 'decision-sink', target: 'so-arena', type: 'stacks-with' },
  { source: 'decision-sink', target: 'hdm', type: 'stacks-with' },
  { source: 'decision-sink', target: 'rag', type: 'stacks-with' },
  { source: 'decision-sink', target: 'guardrails', type: 'stacks-with' },



  { source: 'toolvisor', target: 'tool-calling', type: 'stacks-with' },
  { source: 'toolvisor', target: 'mcp', type: 'stacks-with' },
  { source: 'toolvisor', target: 'agent-harness', type: 'stacks-with' },
  { source: 'toolvisor', target: 'agent-skills', type: 'stacks-with' },

  { source: 'proginf', target: 'agent-harness', type: 'stacks-with' },
  { source: 'proginf', target: 'lora', type: 'stacks-with' },
  { source: 'proginf', target: 'grpo', type: 'stacks-with' },
  { source: 'proginf', target: 'tool-calling', type: 'stacks-with' },

  { source: 'toast', target: 'prompt-injection', type: 'stacks-with' },
  { source: 'toast', target: 'spillway', type: 'alternative-to' },
  { source: 'toast', target: 'prismguard', type: 'alternative-to' },
  { source: 'toast', target: 'guardrails', type: 'stacks-with' },
  { source: 'toast', target: 'tool-calling', type: 'stacks-with' },


  { source: 'bca', target: 'transformer', type: 'evolved-from' },
  { source: 'bca', target: 'kv-cache', type: 'stacks-with' },
  { source: 'bca', target: 'diffusion-lm', type: 'alternative-to' },
  { source: 'bca', target: 'long-context', type: 'stacks-with' },

  { source: 'portal', target: 'kv-cache', type: 'stacks-with' },
  { source: 'portal', target: 'agent-harness', type: 'stacks-with' },
  { source: 'portal', target: 'paged-attention', type: 'stacks-with' },
  { source: 'portal', target: 'flash-attention', type: 'stacks-with' },
  { source: 'portal', target: 'inference-engine', type: 'part-of' },

  { source: 'eidolon', target: 'computer-use', type: 'stacks-with' },
  { source: 'eidolon', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'eidolon', target: 'lora', type: 'stacks-with' },
  { source: 'eidolon', target: 'picovm', type: 'stacks-with' },
  { source: 'eidolon', target: 'toolvisor', type: 'stacks-with' },


  { source: 'dlsp', target: 'transformer', type: 'evolved-from' },
  { source: 'dlsp', target: 'mamba', type: 'stacks-with' },
  { source: 'dlsp', target: 'looped-transformer', type: 'alternative-to' },
  { source: 'dlsp', target: 'kv-cache', type: 'stacks-with' },

  { source: 'solospec', target: 'speculative-decoding', type: 'evolved-from' },
  { source: 'solospec', target: 'lora', type: 'stacks-with' },
  { source: 'solospec', target: 'diffusion-lm', type: 'stacks-with' },
  { source: 'solospec', target: 'single-forward-self-speculative-decoding', type: 'alternative-to' },
  { source: 'solospec', target: 'kv-cache', type: 'stacks-with' },

  { source: 'spillkv', target: 'kv-cache', type: 'alternative-to' },
  { source: 'spillkv', target: 'mamba', type: 'stacks-with' },
  { source: 'spillkv', target: 'long-context', type: 'enables' },
  { source: 'spillkv', target: 'refmem', type: 'alternative-to' },
  { source: 'spillkv', target: 'grepmem', type: 'stacks-with' },
  { source: 'spillkv', target: 'lora', type: 'stacks-with' },

  { source: 'implicit-neural-tokenizer', target: 'transformer', type: 'stacks-with' },
  { source: 'implicit-neural-tokenizer', target: 'long-context', type: 'enables' },
  { source: 'implicit-neural-tokenizer', target: 'grpo', type: 'stacks-with' },

  { source: 'online-context-distillation', target: 'lora', type: 'stacks-with' },
  { source: 'online-context-distillation', target: 'kv-cache', type: 'alternative-to' },
  { source: 'online-context-distillation', target: 'vllm', type: 'stacks-with' },
  { source: 'online-context-distillation', target: 'long-context', type: 'enables' },

  { source: 'ppvq', target: 'loopvq', type: 'alternative-to' },
  { source: 'ppvq', target: 'diffusion', type: 'alternative-to' },
  { source: 'ppvq', target: 'dit', type: 'stacks-with' },
  { source: 'ppvq', target: 'omni-model', type: 'enables' },

  { source: 'nosa', target: 'mla', type: 'stacks-with' },
  { source: 'nosa', target: 'latent-sparse-attention', type: 'alternative-to' },
  { source: 'nosa', target: 'long-context', type: 'enables' },
  { source: 'nosa', target: 'moe', type: 'stacks-with' },

  { source: 'espa', target: 'moe', type: 'stacks-with' },
  { source: 'espa', target: 'kv-cache', type: 'stacks-with' },
  { source: 'espa', target: 'inference-engine', type: 'part-of' },
  { source: 'espa', target: 'agent-harness', type: 'enables' },

  { source: 'eplb', target: 'moe', type: 'enables' },
  { source: 'eplb', target: 'vllm', type: 'part-of' },
  { source: 'eplb', target: 'inference-engine', type: 'stacks-with' },
  { source: 'eplb', target: 'distributed-train', type: 'stacks-with' },


  { source: 'rlm', target: 'long-context', type: 'alternative-to' },
  { source: 'rlm', target: 'agent-harness', type: 'stacks-with' },
  { source: 'rlm', target: 'proginf', type: 'stacks-with' },
  { source: 'rlm', target: 'multi-agent', type: 'stacks-with' },

  { source: 'isoexec', target: 'sampler-replay', type: 'alternative-to' },
  { source: 'isoexec', target: 'grpo', type: 'stacks-with' },
  { source: 'isoexec', target: 'distributed-train', type: 'stacks-with' },

  { source: 'toolkv', target: 'kv-cache', type: 'stacks-with' },
  { source: 'toolkv', target: 'vllm', type: 'part-of' },
  { source: 'toolkv', target: 'tool-calling', type: 'enables' },
  { source: 'toolkv', target: 'inference-engine', type: 'stacks-with' },


  { source: 'parattt', target: 'mamba', type: 'alternative-to' },
  { source: 'parattt', target: 'transformer', type: 'alternative-to' },
  { source: 'parattt', target: 'long-context', type: 'enables' },
  { source: 'parattt', target: 'kv-cache', type: 'alternative-to' },

  { source: 'flexdllm', target: 'diffusion-lm', type: 'evolved-from' },
  { source: 'flexdllm', target: 'sc-dllm', type: 'alternative-to' },
  { source: 'flexdllm', target: 'speculative-decoding', type: 'alternative-to' },
  { source: 'flexdllm', target: 'inference-engine', type: 'stacks-with' },

  { source: 'reinforce-zero', target: 'isoexec', type: 'stacks-with' },
  { source: 'reinforce-zero', target: 'grpo', type: 'alternative-to' },
  { source: 'reinforce-zero', target: 'sampler-replay', type: 'alternative-to' },
  { source: 'reinforce-zero', target: 'distributed-train', type: 'stacks-with' },


  { source: 'population-serving', target: 'grpo', type: 'alternative-to' },
  { source: 'population-serving', target: 'online-context-distillation', type: 'alternative-to' },
  { source: 'population-serving', target: 'weight-space-learning', type: 'stacks-with' },
  { source: 'population-serving', target: 'serving-gateway', type: 'stacks-with' },
  { source: 'population-serving', target: 'inference-engine', type: 'stacks-with' },

  { source: 'delta3r', target: 'l3g-world', type: 'alternative-to' },
  { source: 'delta3r', target: 'stable-gdn-2', type: 'evolved-from' },
  { source: 'delta3r', target: 'world-model', type: 'enables' },
  { source: 'delta3r', target: 'mamba', type: 'stacks-with' },

  { source: 'vharness', target: 'agent-harness', type: 'enables' },
  { source: 'vharness', target: 'flashprove', type: 'stacks-with' },
  { source: 'vharness', target: 'picovm', type: 'stacks-with' },
  { source: 'vharness', target: 'tool-calling', type: 'enables' },


  { source: 'sandswap', target: 'picovm', type: 'alternative-to' },
  { source: 'sandswap', target: 'agent-harness', type: 'enables' },
  { source: 'sandswap', target: 'vharness', type: 'stacks-with' },
  { source: 'sandswap', target: 'tool-calling', type: 'enables' },

  { source: 'zipback', target: 'kv-cache', type: 'evolved-from' },
  { source: 'zipback', target: 'inference-engine', type: 'part-of' },
  { source: 'zipback', target: 'toolkv', type: 'stacks-with' },
  { source: 'zipback', target: 'spillkv', type: 'alternative-to' },

  { source: 'experience-prompting', target: 'world-model', type: 'enables' },
  { source: 'experience-prompting', target: 'physloop', type: 'alternative-to' },
  { source: 'experience-prompting', target: 'dit', type: 'stacks-with' },
  { source: 'experience-prompting', target: 'world-action-model', type: 'enables' },

  { source: 'nested-moe', target: 'moe', type: 'evolved-from' },
  { source: 'nested-moe', target: 'eplb', type: 'stacks-with' },
  { source: 'nested-moe', target: 'inference-engine', type: 'enables' },
  { source: 'nested-moe', target: 'route-anything', type: 'stacks-with' },

  { source: 'leah', target: 'agent-harness', type: 'enables' },
  { source: 'leah', target: 'harness-adapter', type: 'alternative-to' },
  { source: 'leah', target: 'harness-s', type: 'stacks-with' },
  { source: 'leah', target: 'grpo', type: 'evolved-from' },

  { source: 'beliefgraph', target: 'memory-agent', type: 'evolved-from' },
  { source: 'beliefgraph', target: 'graphrag', type: 'stacks-with' },
  { source: 'beliefgraph', target: 'multi-agent', type: 'enables' },
  { source: 'beliefgraph', target: 'agentic-rag', type: 'stacks-with' },

  { source: 'oneflow', target: 'flow-matching', type: 'evolved-from' },
  { source: 'oneflow', target: 'vla', type: 'enables' },
  { source: 'oneflow', target: 'world-action-model', type: 'enables' },
  { source: 'oneflow', target: 'speculative-decoding', type: 'stacks-with' },

  { source: 'polyphase-looped-lm', target: 'looped-transformer', type: 'evolved-from' },
  { source: 'polyphase-looped-lm', target: 'loopback-transformer', type: 'alternative-to' },
  { source: 'polyphase-looped-lm', target: 'transformer', type: 'evolved-from' },

  { source: 'memap', target: 'memory-agent', type: 'evolved-from' },
  { source: 'memap', target: 'agentic-rag', type: 'alternative-to' },
  { source: 'memap', target: 'react-agent', type: 'enables' },
  { source: 'memap', target: 'memfolder', type: 'alternative-to' },

  { source: 'resink', target: 'kv-cache', type: 'enables' },
  { source: 'resink', target: 'mamba', type: 'stacks-with' },
  { source: 'resink', target: 'sinkstate', type: 'alternative-to' },
  { source: 'resink', target: 'paged-attention', type: 'stacks-with' },

  { source: 'npo', target: 'grpo', type: 'alternative-to' },
  { source: 'npo', target: 'rlhf', type: 'evolved-from' },
  { source: 'npo', target: 'reinforce-zero', type: 'alternative-to' },
  { source: 'npo', target: 'cot', type: 'enables' },

  { source: 'pixrenderer', target: 'dit', type: 'evolved-from' },
  { source: 'pixrenderer', target: 'diffusion', type: 'evolved-from' },
  { source: 'pixrenderer', target: 'world-model', type: 'enables' },
  { source: 'pixrenderer', target: 'flow-matching', type: 'stacks-with' },

  { source: 'flashcua', target: 'computer-use', type: 'enables' },
  { source: 'flashcua', target: 'vlm', type: 'stacks-with' },
  { source: 'flashcua', target: 'speculative-decoding', type: 'stacks-with' },
  { source: 'flashcua', target: 'mtp', type: 'stacks-with' },

  { source: 'kvbits', target: 'kv-cache', type: 'enables' },
  { source: 'kvbits', target: 'depthgraft', type: 'alternative-to' },
  { source: 'kvbits', target: 'long-context', type: 'enables' },
  { source: 'kvbits', target: 'flash-attention', type: 'stacks-with' },

  { source: 'epic-opsd', target: 'cot', type: 'enables' },
  { source: 'epic-opsd', target: 'grpo', type: 'alternative-to' },
  { source: 'epic-opsd', target: 'rlhf', type: 'evolved-from' },
  { source: 'epic-opsd', target: 'online-context-distillation', type: 'alternative-to' },

  { source: 'rsibench', target: 'a-rsi', type: 'enables' },
  { source: 'rsibench', target: 'agent-harness', type: 'enables' },
  { source: 'rsibench', target: 'benchmarks', type: 'part-of' },
  { source: 'rsibench', target: 'vharness', type: 'stacks-with' },

  { source: 'omni-agent', target: 'omni-model', type: 'alternative-to' },
  { source: 'omni-agent', target: 'agent-harness', type: 'evolved-from' },
  { source: 'omni-agent', target: 'tool-calling', type: 'stacks-with' },
  { source: 'omni-agent', target: 'vlm', type: 'enables' },

  { source: 'worldshop', target: 'world-model', type: 'enables' },
  { source: 'worldshop', target: 'diffusion', type: 'stacks-with' },
  { source: 'worldshop', target: 'pixrenderer', type: 'stacks-with' },
  { source: 'worldshop', target: 'l3g-world', type: 'stacks-with' },

  { source: 'uspace', target: 'vlm', type: 'evolved-from' },
  { source: 'uspace', target: 'delta3r', type: 'alternative-to' },
  { source: 'uspace', target: 'omni-model', type: 'stacks-with' },

  { source: 'angle-scheduled-muon', target: 'foam', type: 'alternative-to' },
  { source: 'angle-scheduled-muon', target: 'distributed-train', type: 'stacks-with' },
  { source: 'angle-scheduled-muon', target: 'sft', type: 'stacks-with' },

  { source: 'skydive-duo', target: 'omni-model', type: 'alternative-to' },
  { source: 'skydive-duo', target: 'speculative-listening', type: 'stacks-with' },
  { source: 'skydive-duo', target: 'lora', type: 'stacks-with' },
  { source: 'skydive-duo', target: 'whisper-asr', type: 'stacks-with' },

  { source: 'nyx', target: 'inference-engine', type: 'evolved-from' },
  { source: 'nyx', target: 'cuda-gpu', type: 'stacks-with' },
  { source: 'nyx', target: 'transformer', type: 'stacks-with' },

  { source: 'certified-agentic-integrity', target: 'multi-agent', type: 'stacks-with' },
  { source: 'certified-agentic-integrity', target: 'guardrails', type: 'evolved-from' },
  { source: 'certified-agentic-integrity', target: 'a2a', type: 'stacks-with' },
  { source: 'certified-agentic-integrity', target: 'prompt-injection', type: 'stacks-with' },

  { source: 'agentic-weight-programming', target: 'weight-space-programming', type: 'evolved-from' },
  { source: 'agentic-weight-programming', target: 'lora', type: 'alternative-to' },
  { source: 'agentic-weight-programming', target: 'sft', type: 'alternative-to' },
  { source: 'agentic-weight-programming', target: 'guardrails', type: 'stacks-with' },

  { source: 'lossslice', target: 'kv-cache', type: 'stacks-with' },
  { source: 'lossslice', target: 'sft', type: 'enables' },
  { source: 'lossslice', target: 'grpo', type: 'enables' },
  { source: 'lossslice', target: 'looped-transformer', type: 'enables' },
  { source: 'lossslice', target: 'lora', type: 'stacks-with' },

  { source: 'ruler-si', target: 'rsibench', type: 'stacks-with' },
  { source: 'ruler-si', target: 'benchmarks', type: 'evolved-from' },
  { source: 'ruler-si', target: 'searchevo', type: 'enables' },
  { source: 'ruler-si', target: 'memrsi', type: 'enables' },
  { source: 'ruler-si', target: 'evalopt', type: 'alternative-to' },

  { source: 'pixelworld', target: 'world-model', type: 'alternative-to' },
  { source: 'pixelworld', target: 'diffusion', type: 'alternative-to' },
  { source: 'pixelworld', target: 'code-as-pixels', type: 'evolved-from' },
  { source: 'pixelworld', target: 'dit', type: 'alternative-to' },

  { source: 'r-dit', target: 'dit', type: 'evolved-from' },
  { source: 'r-dit', target: 'looped-transformer', type: 'evolved-from' },
  { source: 'r-dit', target: 'dylomo-dit', type: 'alternative-to' },
  { source: 'r-dit', target: 'diffusion', type: 'part-of' },

  { source: 'worldbind', target: 'world-model', type: 'part-of' },
  { source: 'worldbind', target: 'l3g-world', type: 'alternative-to' },
  { source: 'worldbind', target: 'memory-agent', type: 'stacks-with' },

  { source: 'latent-space-programming', target: 'weight-space-programming', type: 'evolved-from' },
  { source: 'latent-space-programming', target: 'diffusion', type: 'stacks-with' },
  { source: 'latent-space-programming', target: 'code-as-pixels', type: 'alternative-to' },
  { source: 'latent-space-programming', target: 'pixelworld', type: 'alternative-to' },
  { source: 'latent-space-programming', target: 'dit', type: 'stacks-with' },

  { source: 'dreamone', target: 'world-action-model', type: 'stacks-with' },
  { source: 'dreamone', target: 'vla', type: 'enables' },
  { source: 'dreamone', target: 'world-model', type: 'stacks-with' },
  { source: 'dreamone', target: 'specwam', type: 'stacks-with' },

  { source: 'dropout-forcing', target: 'wave-forcing', type: 'stacks-with' },
  { source: 'dropout-forcing', target: 'diffusion', type: 'stacks-with' },
  { source: 'dropout-forcing', target: 'kv-cache', type: 'stacks-with' },
  { source: 'dropout-forcing', target: 'dit', type: 'stacks-with' },

  { source: 'skycua', target: 'computer-use', type: 'part-of' },
  { source: 'skycua', target: 'flashcua', type: 'alternative-to' },
  { source: 'skycua', target: 'vlm', type: 'stacks-with' },
]





export function getTermById(id: string): Term | undefined {
  return terms.find((t) => t.id === id)
}

export function getRelated(
  id: string,
): { term: Term; type: Edge['type']; direction: 'in' | 'out' }[] {
  const result: { term: Term; type: Edge['type']; direction: 'in' | 'out' }[] =
    []
  for (const e of edges) {
    if (e.source === id) {
      const t = getTermById(e.target)
      if (t) result.push({ term: t, type: e.type, direction: 'out' })
    } else if (e.target === id) {
      const t = getTermById(e.source)
      if (t) result.push({ term: t, type: e.type, direction: 'in' })
    }
  }
  return result
}
