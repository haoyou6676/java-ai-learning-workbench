import { workbook, reference } from './course-workbook.js';
import { lessons } from './course-paths-cases.js';

export const professionalPaths = [
  workbook("aliyun-llm-acp", "阿里云大模型高级工程师 ACP", "模型应用与提示、检索、智能体、蒸馏和可观测性。用公告助手串起上线验收。", "等级与职业考试",
    reference("阿里云认证 · ACP 版本与课程变更", "https://help.aliyun.com/zh/document_detail/2949766.html"),
    "准备案例记录表。可先在本地推演，云端或设备实测时记下环境与实际结果，并与参考资料核对。", [
      ["从模型到知识库", lessons.platform, lessons.rag, lessons.distill],
      ["从单步到可控的智能体", lessons.agentloop, lessons.identity, lessons.metrics],
      ["评测、监控与交付", lessons.observe, lessons.acpdelivery]
    ]),
  workbook("azure-ai-103", "微软 AI-103 · Azure AI 应用与智能体", "从 Foundry 资源规划到生成式应用、计算机视觉、语言处理、信息提取和治理。", "等级与职业考试",
    reference("Microsoft Learn · AI-103 学习指南", "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103"),
    "准备案例记录表。可先在本地推演，云端或设备实测时记下环境与实际结果，并与参考资料核对。", [
      ["规划、身份与资源", lessons.identity, lessons.foundry],
      ["生成式应用与智能体", lessons.rag, lessons.agentloop, lessons.observe],
      ["视觉、语言与信息提取", lessons.vision, lessons.metrics, lessons.azuredelivery]
    ]),
  workbook("aws-mla", "AWS 机器学习工程师 Associate · MLA-C02", "从数据准备和模型开发，练到编排部署、监控、安全与成本控制。", "等级与职业考试",
    reference("AWS · MLA-C02 的任务域与版本对照", "https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/mla-02-comparison.html"),
    "准备案例记录表。可先在本地推演，云端或设备实测时记下环境与实际结果，并与参考资料核对。", [
      ["准备数据与模型", lessons.splits, lessons.metrics],
      ["训练、编排与部署", lessons.sagemaker, lessons.mlops, lessons.identity],
      ["持续维护、监控与成本", lessons.observe, lessons.awscost]
    ]),
  workbook("ai-engineer-standard", "人工智能工程技术人员 · 职业能力研修", "按工程项目练需求、数据、训练、算法评测、现场交付与运维。", "等级与职业考试",
    reference("人社部、工信部 · 人工智能工程技术人员国家职业技术技能标准（2021 年版）", "https://www.gov.cn/zhengce/zhengceku/2021-10/09/5641623/files/d9a82994c8bc4db2beb4a31b9d16e687.pdf"),
    "准备案例记录表。可先在本地推演，云端或设备实测时记下环境与实际结果，并与参考资料核对。", [
      ["需求和数据", lessons.engineering, lessons.splits],
      ["算法与多模态实践", lessons.metrics, lessons.vision, lessons.distill],
      ["部署、运行与验收", lessons.mlops, lessons.observe, lessons.engineerproject]
    ]),
  workbook("ruankao-software", "软考中级 · 软件设计师", "围绕需求、计算机系统、算法、数据库、设计模式及案例题开展原创训练。", "等级与职业考试",
    reference("清华大学出版社 · 软件设计师考试大纲", "https://www.tup.tsinghua.edu.cn/bookscenter/book_07814301.html"),
    "准备案例记录表。可先在本地推演，云端或设备实测时记下环境与实际结果，并与参考资料核对。", [
      ["计算机与网络基础", lessons.systems, lessons.ip],
      ["设计、实现与数据库", lessons.requirements, lessons.algodesign, lessons.relational],
      ["软件工程与案例作答", lessons.delivery, lessons.softdesign]
    ]),
  workbook("ruankao-network", "软考中级 · 网络工程师", "按网络基础、地址规划、设备与服务、运行管理和综合验收组织练习。", "等级与职业考试",
    reference("清华大学出版社 · 网络工程师教程", "https://www.tup.tsinghua.edu.cn/booksCenter/book_10453401.html"),
    "准备案例记录表。可先在本地推演，云端或设备实测时记下环境与实际结果，并与参考资料核对。", [
      ["系统与地址计划", lessons.systems, lessons.ip],
      ["组网、服务与安全", lessons.networkdesign, lessons.rhelservice, lessons.identity],
      ["测试、管理与交付", lessons.delivery, lessons.netverify]
    ]),
  workbook("ruankao-architect", "软考高级 · 系统架构设计师", "从需求、质量属性、数据库与系统设计到评价方案、案例分析及论文论证。", "等级与职业考试",
    reference("清华大学出版社 · 系统架构设计师教程", "https://www.tup.com.cn/booksCenter/book_09190101.html"),
    "准备案例记录表。可先在本地推演，云端或设备实测时记下环境与实际结果，并与参考资料核对。", [
      ["需求与约束", lessons.requirements, lessons.systems, lessons.relational],
      ["风格、质量与权衡", lessons.architecture, lessons.networkdesign, lessons.softdesign],
      ["工程评价与案例论文", lessons.delivery, lessons.archproject]
    ]),
  workbook("rhcsa-ex200", "红帽 RHCSA · EX200", "用可恢复的 RHEL 虚拟机练命令、脚本、账户、软件、持久存储、网络、服务及安全。", "等级与职业考试",
    reference("Red Hat · EX200 官方考试目标", "https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam"),
    "使用可恢复的 RHEL 练习虚拟机，先为数据留快照，再做账户、网络和持久存储验收。", [
      ["基础命令与系统", lessons.linuxhost, lessons.systems],
      ["存储与网络", lessons.storage, lessons.ip],
      ["服务管理与重启验收", lessons.rhelservice, lessons.rhelexam]
    ]),
  workbook("cncf-cka", "Kubernetes 管理员认证 · CKA", "覆盖集群架构与安装、工作负载和调度、服务与网络、存储，以及故障排查。", "等级与职业考试",
    reference("CNCF · Certified Kubernetes Administrator", "https://www.cncf.io/training/certification/cka/"),
    "使用独立练习集群。每次先运行 kubectl config current-context 确认目标，操作前后保存资源状态。", [
      ["集群管理与授权", lessons.cluster, lessons.linuxhost],
      ["调度、服务与存储", lessons.kwork, lessons.knet, lessons.storage],
      ["网络诊断与故障恢复", lessons.ip, lessons.ckatriage]
    ]),
  workbook("psych-teacher", "中学心理健康教育教资 · 教学与面试", "公共教育知识、学科活动设计、试讲、答辩和课堂评价，练成一份可用的教案。", "心理与教育",
    reference("教育部教育考试院 · 中小学教师资格考试大纲", "https://ntce.neea.edu.cn/xhtml1/folder/1507/1181-1.htm"),
    "用虚构材料完成练习。对读参考资料，记录你的判断、依据和仍需了解的信息。报考与注册按当期相应机构要求核对。", [
      ["学生发展与学习", lessons.development, lessons.learning, lessons.motivation],
      ["师生沟通与教学", lessons.psyethics, lessons.helping, lessons.lessonplan],
      ["评价、试讲与答辩", lessons.eduassess, lessons.teachqual]
    ]),
  workbook("psych-registration", "中国心理学会 · 临床与咨询心理学专业注册准备", "从注册类别、训练记录到督导和伦理，交付一份按标准索引的虚构材料档案。", "心理与教育",
    reference("中国心理学会 · 临床与咨询心理学专业机构和专业人员注册标准（第二版）", "https://journal.psych.ac.cn/xlxb/article/2018/0439-755X/0439-755X-50-11-1303.shtml"),
    "用虚构材料完成练习。对读参考资料，记录你的判断、依据和仍需了解的信息。报考与注册按当期相应机构要求核对。", [
      ["角色与伦理", lessons.psyethics, lessons.helping],
      ["理论与能力证据", lessons.theories, lessons.measure, lessons.clinic],
      ["训练、督导与材料", lessons.supervision, lessons.register]
    ]),
  workbook("psych-health-qualification", "卫生专业技术资格 · 心理治疗专业学习", "从基础与相关知识到专业知识和实践能力，练虚构材料的辨析、记录与团队交接。", "心理与教育",
    reference("国家卫生健康委人才交流服务中心 · 专业目录与考试通知", "https://www.21wecan.com/wsrcw/c100193/202611/1003488.shtml"),
    "用虚构材料完成练习。对读参考资料，记录你的判断、依据和仍需了解的信息。报考与注册按当期相应机构要求核对。", [
      ["基本现象与发展", lessons.personality, lessons.development, lessons.learning],
      ["理论、测量与资料", lessons.theories, lessons.measure, lessons.norms, lessons.clinic],
      ["伦理、沟通和交接", lessons.psyethics, lessons.helping, lessons.healthqual]
    ]),
  workbook("psych-camh", "中国心理卫生协会 · 心理咨询师职业能力评价准备", "围绕基础理论、沟通、案例辨析与伦理，练习从对话中提取能复核的能力证据。", "心理与教育",
    reference("中国心理卫生协会 · 心理咨询师职业能力水平评价", "https://www.cert-camh.org.cn/#/home"),
    "用虚构材料完成练习。对读参考资料，记录你的判断、依据和仍需了解的信息。报考与注册按当期相应机构要求核对。", [
      ["心理基础", lessons.personality, lessons.development, lessons.theories],
      ["沟通与评价", lessons.helping, lessons.measure, lessons.clinic],
      ["专业边界与综合练习", lessons.psyethics, lessons.supervision, lessons.evaluation]
    ]),
  workbook("educational-psychology", "教育心理学", "从认知发展、学习理论和动机，到支架设计、课堂评价与延迟迁移。", "心理与教育",
    reference("OpenStax · Psychology 2e 开放教材", "https://openstax.org/details/books/psychology-2e"),
    "用虚构材料完成练习。对读参考资料，记录你的判断、依据和仍需了解的信息。报考与注册按当期相应机构要求核对。", [
      ["发展与学习机制", lessons.development, lessons.theories, lessons.learning],
      ["个体差异与学习动机", lessons.personality, lessons.motivation, lessons.measure],
      ["教学设计、评价与调整", lessons.lessonplan, lessons.testbuild, lessons.eduassess]
    ]),
  workbook("psychometrics", "心理测量学", "从构念、量表编制、信效度和项目分析，到常模、测量误差、公平性与试测报告。", "心理与教育",
    reference("AERA、APA、NCME · 教育与心理测验标准开放版", "https://www.testingstandards.net/open-access-files.html"),
    "用虚构材料完成练习。对读参考资料，记录你的判断、依据和仍需了解的信息。报考与注册按当期相应机构要求核对。", [
      ["构念、样本与方法", lessons.methods, lessons.measure],
      ["编题、评分与解释", lessons.testbuild, lessons.norms],
      ["公平性与试测报告", lessons.ethicsresearch, lessons.irt]
    ]),
  workbook("education-research", "教育实证研究设计", "将“网站是否帮助学生学会”变成可复核的研究，比较分组、测量、失访与迁移证据。", "心理与教育",
    reference("美国教育科学研究院 WWC · 研究设计与审查手册", "https://ies.ed.gov/ncee/wwc/Handbooks"),
    "用虚构材料完成练习。对读参考资料，记录你的判断、依据和仍需了解的信息。报考与注册按当期相应机构要求核对。", [
      ["问题、证据与伦理", lessons.methods, lessons.ethicsresearch],
      ["分组、测量与评价", lessons.study, lessons.measure, lessons.testbuild],
      ["质性解释与效果报告", lessons.qual, lessons.analysis]
    ])
];
