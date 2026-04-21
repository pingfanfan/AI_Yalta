export interface Agent {
  id: string;
  name: string;
  nameEn: string;
  company: string;
  role: string;
  roleLabel: string;
  color: string;
  colorBg: string;
  image: string;
  stance: string;
  quote: string;
}

export interface DialogueEntry {
  speaker: string;
  speakerId: string;
  text: string;
  isHost?: boolean;
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  hostOpening: string;
  dialogues: DialogueEntry[];
  consensus: string;
}

export interface Resolution {
  id: string;
  title: string;
  content: string[];
  mechanism: string[];
}

export const agents: Agent[] = [
  {
    id: 'dario',
    name: 'Dario Amodei',
    nameEn: 'DARIO',
    company: 'Anthropic',
    role: '安全派',
    roleLabel: 'SAFETY FIRST',
    color: '#E63946',
    colorBg: 'rgba(230, 57, 70, 0.15)',
    image: '/images/agent-dario.jpg',
    stance: '主张建立具有法律约束力的全球许可制度，强调安全评估与对齐研究',
    quote: '想象一个模型能够自主设计新型病原体——开源这样的模型，就如同将核武器的设计图纸上传到GitHub',
  },
  {
    id: 'sam',
    name: 'Sam Altman',
    nameEn: 'SAM',
    company: 'OpenAI',
    role: '增长派',
    roleLabel: 'GROWTH AGENT',
    color: '#FFD166',
    colorBg: 'rgba(255, 209, 102, 0.15)',
    image: '/images/agent-sam.jpg',
    stance: '支持基于能力评估的分级体系，反对僵化的参数门槛，强调广泛部署的价值',
    quote: '把"10T参数"这个数字写在任何国际条约里，就像用马匹的腿长来衡量汽车的速度',
  },
  {
    id: 'demis',
    name: 'Demis Hassabis',
    nameEn: 'DEMIS',
    company: 'Google DeepMind',
    role: '科学派',
    roleLabel: 'SCIENCE LEAD',
    color: '#8D99AE',
    colorBg: 'rgba(141, 153, 174, 0.15)',
    image: '/images/agent-demis.jpg',
    stance: '倡导能力评估+应用场景风险评估的双轨框架，主张AI for Science快速通道',
    quote: '参数数量并不等同于能力，更不等同于风险。一个10T参数的通用聊天机器人与一个10T参数的科学模型完全不同',
  },
  {
    id: 'yang',
    name: '杨植麟',
    nameEn: 'YANG',
    company: 'Moonshot AI',
    role: '开源派',
    roleLabel: 'OPEN SOURCE',
    color: '#00CED1',
    colorBg: 'rgba(0, 206, 209, 0.15)',
    image: '/images/agent-yang.jpg',
    stance: '坚决反对参数门槛保护主义，主张开源是AI生态的基础设施而非可选配件',
    quote: '10T参数许可制度是一面写着"安全"旗号的保护主义铁幕。美欧巨头画一条线，中国、东南亚、非洲的开发者连门票都买不到',
  },
  {
    id: 'liang',
    name: '梁文锋',
    nameEn: 'LIANG',
    company: 'DeepSeek',
    role: '效率派',
    roleLabel: 'EFFICIENCY',
    color: '#4ECDC4',
    colorBg: 'rgba(78, 205, 196, 0.15)',
    image: '/images/agent-liang.jpg',
    stance: '主张基于实际风险场景的结果导向测试，反对反工程、反效率的参数门槛',
    quote: 'DeepSeek-V3总参数671B，训练成本约557万美元，性能逼近GPT-4。监管应该盯着"能做什么"，而不是"有多大"',
  },
];

export const topics: Topic[] = [
  {
    id: 'topic1',
    title: '议题一：10T参数红线',
    summary: '是否应当对参数量达到10T及以上的前沿基础模型建立全球统一的许可与审批制度？',
    hostOpening: '各位阁下，请入座。八十年后的今天，我们围坐于此——这里是AI雅尔塔，2026年。我们手中握着的不再是地图与军队部署表，而是决定人类智能边界的算法与算力。',
    dialogues: [
      { speaker: 'Dario Amodei', speakerId: 'dario', text: '我支持建立一个具有法律约束力的全球许可制度。10T参数作为一个门槛，代表了一个有意义的临界点——模型的涌现能力开始触及我们可能无法完全预测和控制的领域。' },
      { speaker: 'Sam Altman', speakerId: 'sam', text: '把"10T参数"这个数字写在任何国际条约里，就像用马匹的腿长来衡量汽车的速度。如果我们把AI变成只有少数被祝福的参与者才能触碰的圣杯，我们就失去了通过广泛部署来学习和改进的机会。' },
      { speaker: 'Demis Hassabis', speakerId: 'demis', text: '参数数量并不等同于能力，更不等同于风险。我认为更科学的路径是能力评估+应用场景风险评估的双轨框架。对于AI for Science的场景，我们应该建立科学快速通道。' },
      { speaker: '杨植麟', speakerId: 'yang', text: '10T参数许可制度是一面写着"安全"旗号的保护主义铁幕，我坚决反对。Parameter count和模型实际能力、安全风险之间没有线性关系。开源不是optional的nice-to-have，它是整个AI生态的infrastructure。' },
      { speaker: '梁文锋', speakerId: 'liang', text: '参数门槛是个伪指标，本质是反工程、反效率、反竞争的。如果今天设个10T门槛，DeepSeek哪怕做出比10T模型更强的东西，也自动被排除在监管之外。监管应该盯着"能做什么"，而不是"有多大"。' },
      { speaker: 'Dario Amodei', speakerId: 'dario', text: '杨植麟，如果你认为安全评估与反垄断不可兼得，那你混淆了问题的层次。安全审查并不阻止你进入市场，它只是要求你在起飞前检查飞机的结构完整性。' },
      { speaker: 'Sam Altman', speakerId: 'sam', text: '植麟，如果中国公司愿意接受同等透明度和能力测试，我支持它们参与国际标准制定。不是因为我是慈善家——而是因为一个不包括全球五分之一用户的框架，根本算不上"全球标准"。' },
      { speaker: '杨植麟', speakerId: 'yang', text: 'Sam，"基于能力的评估"听起来很合理，但游戏规则是你写的。Dario，请现在明确承诺——任何安全评估制度，不得对开源模型发布设置前置许可。' },
      { speaker: '梁文锋', speakerId: 'liang', text: '我做一个让步：我支持对已部署的商业API端点进行强制安全审计。但我坚决反对对训练过程、权重发布设置前置许可。API端点你管得着，实验室里的显卡你管不着。' },
    ],
    consensus: '以固定参数规模作为监管门槛已被否定，转向基于能力的动态评估框架。双轨制获得广泛支持。事后监管比前置许可更具政治可行性。',
  },
  {
    id: 'topic2',
    title: '议题二：开源边界',
    summary: '开源的理想与安全的现实——开源模型权重的边界，应该画在哪？',
    hostOpening: '议题1的辩论已经反复触碰一个更深层的张力：开源的理想与安全的现实。现在请各位直面这个尖锐问题：开源模型权重的边界，应该画在哪？',
    dialogues: [
      { speaker: 'Dario Amodei', speakerId: 'dario', text: '是的，确实存在某些能力阈值的模型，开源其权重是不负责任的。我主张以"能力阈值"而非参数规模来划定边界。我支持"延迟开源"机制：模型发布后经历一个封闭的安全评估期。' },
      { speaker: 'Sam Altman', speakerId: 'sam', text: '全开源和全封闭都是坏答案。OpenAI选择不开放GPT-4及以后的权重，是因为在能力跃迁的时刻，未知风险大于已知收益。如果你们想要开源的自由，就必须接受透明评估的责任。' },
      { speaker: 'Demis Hassabis', speakerId: 'demis', text: '从皇家学会的《哲学汇刊》到人类基因组计划，每一次科学革命都建立在开放共享的基石之上。但我提出"有条件开源"框架：开放模型权重，但必须附带强制性安全评估报告与部署后监测机制。' },
      { speaker: '杨植麟', speakerId: 'yang', text: '是的，存在极少数情况下权重不应该被公开发布。但那个门槛必须极高，而且要客观定义。关于"开源即不可逆"——正因为不可逆，限制开源的决定更不能由单一实体做出。' },
      { speaker: '梁文锋', speakerId: 'liang', text: '我们开源R1之后，全球超过三万个安全研究者在七十二小时内做了独立审计，发现了十七个潜在风险点，其中十四个在四十八小时内就被社区提交了修复方案。这就是开源的安全优势。' },
      { speaker: '杨植麟', speakerId: 'yang', text: 'Dario，这个"核武器"类比很抓眼球，但它经不起技术拆解。核设计图是制造手册，模型权重是一堆浮点数，它们本身什么都做不了。闭源给你的不是安全，是一个虚假的kill switch幻觉。' },
      { speaker: '梁文锋', speakerId: 'liang', text: 'Sam，延迟90天开源，谁最受益？不是安全，是商业。90天足够OpenAI、Google把你的架构抄一遍。发布前做标准化安全测试——但测试结果一出来就开源，一天不延迟。' },
      { speaker: 'Dario Amodei', speakerId: 'dario', text: '植麟、文锋，你们的批评有其道理。但我仍想请你们考虑：并非所有开源都是等价的。我愿意提出一个新的妥协框架："同步安全审计"机制——模型可以立即发布，独立安全审计同步启动。' },
      { speaker: 'Demis Hassabis', speakerId: 'demis', text: 'Dario的"同步审计"提案是一个真正聪明的折中。全球开源模型安全注册表——模型发布时自动提交安全评估报告，全球安全社区可以实时查阅、审计和复现。这不是政治审查，而是学术规范。' },
    ],
    consensus: '绝大多数模型应自由开源。"同步安全审计"已取代"延迟开源"成为更被接受的安全框架。需要建立全球通用的开源模型安全测试标准。',
  },
  {
    id: 'topic3',
    title: '议题三：AI就业冲击',
    summary: 'AI代码Agent造成的岗位流失谁该负责？责任归属、社会成本分摊、被替代开发者的权利保护。',
    hostOpening: '让我们把目光从技术本身转向技术的社会影响。Cursor、Devin、GitHub Copilot等AI代码Agent正以惊人速度替代初级程序员的工作。',
    dialogues: [
      { speaker: 'Dario Amodei', speakerId: 'dario', text: '整体繁荣与个体尊严之间不存在自动的等价关系。当一个初级开发者因代码Agent而失去第一份工作时，我们不能对他说"长期来看society is better off"——这不是安慰，这是冷漠。' },
      { speaker: 'Sam Altman', speakerId: 'sam', text: '初级开发者正在受到伤害，这是事实，而我们这些卖模型和工具的人，从中赚了最多的钱。我支持"AI转型税"——对使用AI工具替代人力的企业，按其节省人力成本的2-3%征收税费。' },
      { speaker: 'Demis Hassabis', speakerId: 'demis', text: '历史反复上演这一幕——19世纪纺织工人砸毁机器，20世纪拖拉机取代农工。AI公司如同制造锤子的工匠，雇主才是决定用锤子钉钉子还是砸人饭碗的那只手。' },
      { speaker: '杨植麟', speakerId: 'yang', text: '我觉得这个问题从一开始就问错了。问"谁该负责"，就像问蒸汽机该为纺织工人失业负责一样。我支持强制性的企业再培训义务——任何因为引入AI而裁掉岗位的公司，必须为被裁员工提供至少6个月的带薪再培训期。' },
      { speaker: '梁文锋', speakerId: 'liang', text: '如果AI代码Agent把效率提升50%，新增价值是1.5万亿美元。从中抽0.5%——75亿美元——足够建立一个覆盖全球的"技术转型基金"。所以必须是全球统一税率，否则企业会迁移到低税司法管辖区。' },
      { speaker: '杨植麟', speakerId: 'yang', text: 'Demis，你这个锤子类比很优雅，但它有一个根本性的错误——锤子不会自己决定钉哪根钉子，但AI Agent会。当你的产品核心KPI就是"让一个人干三个人的活"时，说"我只是个造锤子的"，是不是有点推卸责任了？' },
      { speaker: 'Dario Amodei', speakerId: 'dario', text: '我想提出"双层责任框架"。第一层，企业承担直接再培训义务。第二层，AI公司按收入比例向"行业转型基金"注资。这不是慈善，这是行业自保——如果我们不主动消化转型痛苦，政治反弹终将到来。' },
      { speaker: 'Sam Altman', speakerId: 'sam', text: '文锋，你说服我了。2-3%确实可能让人想办法绕过去，1%更现实。Dario的双层框架我很认可。植麟对Demis锤子论的拆解，我完全同意——当你的产品每月20美元就能替代初级开发者80%的工作时，你不能假装自己只是提供了"一个工具"。' },
      { speaker: 'Demis Hassabis', speakerId: 'demis', text: '杨植麟的批评是公允的。我的"锤子制造商"类比确实过度简化了。但Dario的"双层责任框架"是建设性的折中——雇主承担直接再培训义务，AI公司投入行业转型基金。' },
    ],
    consensus: '"双层责任框架"达成重要共识：企业负有直接再培训义务，AI公司须按全球统一税率（0.5%-1%）缴纳行业转型基金。AI公司承担超越工具制造商的社会责任。',
  },
  {
    id: 'topic4',
    title: '议题四：中美AI竞争',
    summary: '"共存"路线主张保持技术交流与人才流动，"脱钩"路线主张关键技术必须自主可控。',
    hostOpening: '这是我们今天最敏感、最艰难的议题。芯片禁令层层加码，投资限制不断收紧，顶尖人才被两边争夺，技术标准各树一帜。',
    dialogues: [
      { speaker: 'Sam Altman', speakerId: 'sam', text: '"共存"与"脱钩"不是非此即彼的选择。真正的答案是务实共存。基础研究层完全开放，应用层各国按自己的价值观和法律监管。脱钩会让双方都更不安全。' },
      { speaker: 'Dario Amodei', speakerId: 'dario', text: '在安全议题上，中美必须共存；在竞争议题上，有限脱钩或许不可避免。通用的AI安全研究应当保持开放的对话渠道。我主张"安全例外论"。' },
      { speaker: 'Demis Hassabis', speakerId: 'demis', text: '科学知识本质上是没有国界的。我想提出"科学外交"的概念：AI for Science应该成为中美之间最具建设性的合作桥梁。过度脱钩将创造一个双极化的AI世界。' },
      { speaker: '杨植麟', speakerId: 'yang', text: '脱钩不是未来时，而是现在进行时。芯片禁令的真实效果不是阻止中国AI发展，而是迫使中国走一条独立的技术路线。基础科学层完全开放，商业竞争层公平竞争，国家安全层各自管控。' },
      { speaker: '梁文锋', speakerId: 'liang', text: '芯片禁令的真实效果不是阻止中国AI发展，而是迫使中国建立一套完全独立的技术栈。五年后世界可能有两套不兼容的AI基础设施——这对谁都没有好处。' },
      { speaker: '杨植麟', speakerId: 'yang', text: 'Sam，你说的"前沿能力层需要透明"——这个透明是双向的吗？OpenAI的GPT-4完整训练数据分布对中国transparent了吗？Dario，你的"安全例外论"更危险——谁来定义什么是"安全研究"？' },
      { speaker: 'Sam Altman', speakerId: 'sam', text: '植麟，这个问题问得漂亮——OpenAI的训练数据来源、具体的安全评估细节，我们对中国没有透明，对美国公众、对欧盟同样没有透明。这是商业竞争的现实。但我提一个具体妥协：OpenAI愿意牵头建立国际AI安全评估框架共享机制。' },
      { speaker: '梁文锋', speakerId: 'liang', text: '我欣赏Dario的"共同基金"提议。钱放在一起花，是建立信任最硬的方式。不如我们先签一个"最小互认协议"——三件套：统一安全评估benchmark、统一的模型能力报告格式、统一的API安全接口标准。' },
      { speaker: 'Demis Hassabis', speakerId: 'demis', text: '各位，我在这轮辩论中看到了真正重要的东西——Sam的坦诚、Dario的国际基金、杨植麟的对等原则、梁文锋的务实方案。让我提出总结性框架——"竞争性共存"（Competitive Coexistence）。竞争推动创新，对话防止灾难。' },
    ],
    consensus: '"竞争性共存"成为基调。三层合作架构确立：AI安全合作、AI for Science合作、标准互认。透明度必须对称。Dario提出"AI安全研究共同基金"，梁文锋提出"最小互认协议"三件套。',
  },
];

export const resolutions: Resolution[] = [
  {
    id: 'res1',
    title: '决议一：基于能力的动态安全评估与双轨治理',
    content: [
      '正式废弃以固定参数规模作为模型监管门槛的做法，代之以基于模型实际能力的动态风险评估体系。',
      '实施"双轨制"：通用能力轨道须通过独立第三方安全评估；AI for Science快速通道适用简化评估流程。',
      '开源模型权重的发布不受许可制度覆盖，但须遵守"同步安全审计"义务。',
    ],
    mechanism: [
      '成立国际AI安全评估联盟（IAISEA），6个月内完成组建',
      'IAISEA在9个月内发布第一版《动态能力评估技术规范》',
      '18个月内将核心原则纳入监管法规或行业自律准则',
    ],
  },
  {
    id: 'res2',
    title: '决议二：开源模型"同步审计+立即发布"制度',
    content: [
      '确立"同步安全审计"原则取代"延迟开源"：发布与安全审计同步完成。',
      '建立全球统一的开源模型安全测试基准（OAS-Bench），覆盖红队测试、越狱抗性等维度。',
      '实施能力分级管理：Level 1自评估后即发布；Level 2须30天内第三方验证；Level 3须全面第三方评估。',
    ],
    mechanism: [
      'OAS-Bench由IAISEA委托国际标准化组织6个月内发布初版',
      '建立开源模型安全登记平台（OSMR），所有开源发布须登记',
      '对未履行义务的发布者实施公共警示机制（而非禁令）',
    ],
  },
  {
    id: 'res3',
    title: '决议三：AI自动化冲击"双层责任"劳动力转型保障框架',
    content: [
      '确立"双层责任框架"：第一层企业直接责任——6个月带薪再培训期或等值补偿。',
      '第二层AI公司行业责任——前沿AI公司按全球统一税率0.75%缴纳AI自动化转型基金。',
      '明确AI公司不仅是"工具制造商"，对下游系统性就业冲击负有行业层面的共同责任。',
    ],
    mechanism: [
      '基金由独立国际机构管理，设立多方代表董事会',
      '各参与方所在国家/地区在24个月内完成相关立法',
      '基金运作接受年度独立审计，审计报告全球公开',
    ],
  },
  {
    id: 'res4',
    title: '决议四：中美"竞争性共存"三层合作框架',
    content: [
      '正式确立"竞争性共存"（Competitive Coexistence）为中美AI关系的基调。',
      '三层合作架构：第一层AI安全合作（首年各方投入不低于5000万美元）；第二层AI for Science合作；第三层标准互认。',
      '确立对称透明度原则：任何一方要求对方提供的信息，自身必须同等提供。',
    ],
    mechanism: [
      '6个月内建立中美AI安全联合工作组，每季度至少一次会议',
      '共同基金由中立第三方托管',
      '"最小互认协议"12个月内完成技术草案，24个月内向全球开放',
    ],
  },
  {
    id: 'res5',
    title: '决议五：全球AI治理常设协调机构',
    content: [
      '正式成立"国际人工智能治理组织"（IAGO），作为全球执行与协调机构。',
      'IAGO核心职能：维护评估规范、监督转型基金、协调中美工作组、建立全球AI事件通报与应急响应机制。',
      '治理结构：理事会由企业代表、政府代表和独立技术专家组成，重大决策需三分之二多数通过。',
    ],
    mechanism: [
      'IAGO设立文件在6个月内提交G20或联合国框架下的政府间谈判',
      '总部设在中立地点（建议瑞士日内瓦或新加坡）',
      '首年预算不低于5000万美元，每年举行部长级/CEO级会议',
    ],
  },
];
