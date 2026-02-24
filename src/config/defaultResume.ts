import type { ResumeConfig } from '@/types/resume'

export const defaultResume: ResumeConfig = {
  name: '颜琼洁',
  title: 'Web 前端开发工程师',
  contact: [
    { label: 'Phone', value: '15829844655', link: 'tel:15829844655' },
    { label: 'Email', value: '1243436357@qq.com', link: 'mailto:1243436357@qq.com' },
    { label: 'Location', value: '西安市雁塔区' },
    { label: 'Experience', value: '5 年前端工作经验' },
  ],
  personalProjects: [
    { name: 'dynamic_resume', description: '配置化简历模板，可编辑导出 PDF', url: 'https://github.com/woaiiimipi/dynamic_resume' },
    { name: 'dynamic_form', description: '动态表单', url: 'https://github.com/woaiiimipi/dynamic_form.git' },
  ],
  experience: [
    { title: 'Web 前端开发工程师', company: '西安汉沣精密机械有限公司', period: '2025.03 - 至今', points: [] },
    { title: 'Web 前端开发工程师', company: '上海微创软件股份有限公司', period: '2023.07 - 2024.12', points: [] },
    { title: 'Web 前端开发工程师', company: '西安卓派信息科技有限公司', period: '2022.06 - 2023.03', points: [] },
    { title: 'Web 前端开发工程师', company: '西安缔梵思信息科技有限公司', period: '2021.06 - 2022.03', points: [] },
  ],
  projects: [
    {
      title: '军工项目',
      technologies: ['React', 'TS', 'useSWR', 'Zustand', 'Echarts'],
      subtitle: '生产管理系统',
      description:
        '独立负责需求开发，包括复杂表单交互、校验，组件封装，页面功能设计等；负责整合 WebGL 到主控面板；生产看板大屏开发；引入定制化 theme 到项目中；负责复杂排产表单和排产结果甘特图绘制；使用分步表单完成复杂的工艺界面配置，包含步骤间数据存储传递等；研究表单配置未提交时路由跳转弹窗提示功能，升级 react-router；解决项目 pdf 预览失败问题，研究 electron 应用可配置化(包括进程间通信)；开发动态表单，增加表单配置化机制；优化项目代码等。',
    },
    {
      title: 'icafe',
      technologies: ['React', 'Constate'],
      subtitle: '敏捷开发管理平台',
      description:
        '独立负责需求开发和项目维护，包含：个人工作台（我的待办、我完成的等）、迭代列表（层级模式、看板模式等）、查询页面（含各种表达式查询和字符串查询以及相互转换）、文档管理和空间配置（空间字段配置+消息通知+状态转换等各种前置条件设置等），负责里程碑页面开发，知识库 SDK 接入（接入的各种调试/问题排查等）。',
    },
    {
      title: 'Carrier-portal',
      technologies: ['React', 'TypeScript', 'Redux toolkit', 'Rtk query', 'Webpack'],
      subtitle: '卡车司机走单的系列流程管理系统',
      description:
        '负责走单列表管理，走单流程分配、账单及文件模块、历史走单记录等多个模块的开发；完成跨时区时间组件的开发，及前端发版-产品自动刷新等功能开发，荣获组内季度 MVP。',
    },
    {
      title: 'Carriers APP',
      technologies: ['React', 'TypeScript', 'Redux toolkit', 'Rtk query', 'Webpack'],
      subtitle: '物流团队系统管理',
      description:
        '负责维护公司认证信息，公司设备及人员信息、公司信息登记等模块，使用 redux 重构组件间复杂的公共状态，统一表单校验规则等。',
    },
    {
      title: '军民融合前后台',
      technologies: ['Sass', 'Echarts', 'Macaw(基于 JQuery 的自研技术栈)'],
      subtitle: '记录统计各种专利信息的系统',
      description:
        '负责首页、用户信息、批量检索等模块的开发；后台管理系统中负责申请人信息登记等；GIS 平台负责地图拉框统计后申请人信息汇总弹窗等，包括 echarts 绘制及列表操作。',
    },
  ],
  education: [
    {
      degree: '硕士（推免）',
      school: '西安交通大学',
      period: '2018.09 - 2021.06',
      description: '成绩排名：2/38',
    },
  ],
  skills: [
    {
      title: '职业技能',
      items: [
        '熟悉 React 前端框架，熟悉组件化开发模式及敏捷开发流程、TypeScript 等',
        '熟练使用第三方组件库，如 antd、antd-procomponents',
        '熟悉 lodash、emotion/styled、constate、git、electron',
        '了解 Vue 前端框架、webpack、node.js、vite、zustand、useSWR 请求库',
        '能够独立分析并解决问题',
      ],
    },
  ],
  customSections: [
    {
      title: '个人优势',
      content:
        '能快速融入新项目，短期内了解并掌握项目相关的知识盲区，对工作有较强的规划性，喜欢对工作中的任务及时归纳整理，举一反三。',
    },
  ],
}
