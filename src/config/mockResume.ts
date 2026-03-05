import type { ResumeConfig } from '@/types/resume'

export const mockResume: ResumeConfig = {
    name: 'iris',
    title: 'Web 前端开发工程师',
    contact: [
        { label: 'Phone', value: 'phone123', link: 'tel:phone123' },
        { label: 'Email', value: '123@qq.com', link: 'mailto:123@qq.com' },
        { label: 'Location', value: '西安市' },
        { label: 'Experience', value: 'x 年前端工作经验' },
    ],
    personalProjects: [
        { name: 'dynamic_resume', description: '配置化简历模板，可编辑导出 PDF', url: 'https://github.com/woaiiimipi/dynamic_resume' },
        { name: 'dynamic_form', description: '动态表单', url: 'https://github.com/woaiiimipi/dynamic_form.git' },
    ],
    experience: [
        { title: 'Web 前端开发工程师', company: '公司1', period: '2025.01 - 至今', points: [] },
        { title: 'Web 前端开发工程师', company: '公司2', period: '2023.06 - 2025.01', points: [] },
        { title: 'Web 前端开发工程师', company: '公司3', period: '2021.06 - 2023.03', points: [] },
    ],
    projects: [
        {
            title: '项目1',
            technologies: ['React', 'TS', 'useSWR', 'Zustand', 'Echarts'],
            subtitle: '生产管理系统',
            description:
                '独立负责需求开发，xxx, 优化项目代码等。',
        },
        {
            title: '项目2',
            technologies: ['React', 'Constate'],
            subtitle: '敏捷开发管理平台',
            description:
                '独立负责需求开发和项目维护',
        },
        {
            title: '项目3',
            technologies: ['React', 'TypeScript', 'Redux toolkit', 'Rtk query', 'Webpack'],
            subtitle: '物流管理系统',
            description:
                '负责走单列表管理，xxx, 及前端发版-产品自动刷新等功能开发，荣获组内季度 MVP。',
        },
        {
            title: '项目4',
            technologies: ['React', 'TypeScript', 'Redux toolkit', 'Rtk query', 'Webpack'],
            subtitle: '物流团队系统管理',
            description:
                '负责维护公司认证信息，公司设备及人员信息、公司信息登记等模块，使用 redux 重构组件间复杂的公共状态，统一表单校验规则等。',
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
