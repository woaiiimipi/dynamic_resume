import { Card, Collapse, Input, Button, Space } from 'antd'
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons'
import type { ResumeConfig } from '@/types/resume'

const { TextArea } = Input

interface ResumeEditorProps {
  config: ResumeConfig
  onChange: (config: ResumeConfig) => void
}

export function ResumeEditor({ config, onChange }: ResumeEditorProps) {
  return (
    <Card title="编辑简历" className="editor-card">
      <Space direction="vertical" style={{ width: '100%', marginBottom: 18}} size="middle">
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>姓名</label>
          <Input
            value={config.name}
            onChange={(e) => onChange({ ...config, name: e.target.value })}
            placeholder="姓名"
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>职位</label>
          <Input
            value={config.title}
            onChange={(e) => onChange({ ...config, title: e.target.value })}
            placeholder="职位 / 头衔"
          />
        </div>
      </Space>
      <Collapse
          defaultActiveKey={['contact', 'experience', 'projects', 'personalProjects', 'education', 'skills']}
          items={[
            {
              key: 'contact',
              label: '联系方式',
              children: (
                <Space direction="vertical" style={{ width: '100%' }}>
                  {config.contact.map((_, i) => (
                    <Card key={i} size="small" title={`第 ${i + 1} 项`}>
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <Input
                          placeholder="Label (e.g. Email)"
                          value={config.contact[i].label}
                          onChange={(e) => {
                            const c = [...config.contact]
                            c[i] = { ...c[i], label: e.target.value }
                            onChange({ ...config, contact: c })
                          }}
                        />
                        <Input
                          placeholder="Value"
                          value={config.contact[i].value}
                          onChange={(e) => {
                            const c = [...config.contact]
                            c[i] = { ...c[i], value: e.target.value }
                            onChange({ ...config, contact: c })
                          }}
                        />
                        <Input
                          placeholder="Link (optional)"
                          value={config.contact[i].link ?? ''}
                          onChange={(e) => {
                            const c = [...config.contact]
                            c[i] = { ...c[i], link: e.target.value || undefined }
                            onChange({ ...config, contact: c })
                          }}
                        />
                      </Space>
                    </Card>
                  ))}
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      onChange({
                        ...config,
                        contact: [...config.contact, { label: '', value: '' }],
                      })
                    }
                  >
                    添加一项
                  </Button>
                </Space>
              ),
            },
            {
              key: 'experience',
              label: '工作经历',
              children: (
                <Space direction="vertical" style={{ width: '100%' }}>
                  {config.experience.map((_, i) => (
                    <Card key={i} size="small" title={`工作 ${i + 1}`}>
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <Input
                          placeholder="Job title"
                          value={config.experience[i].title}
                          onChange={(e) => {
                            const ex = [...config.experience]
                            ex[i] = { ...ex[i], title: e.target.value }
                            onChange({ ...config, experience: ex })
                          }}
                        />
                        <Input
                          placeholder="Company"
                          value={config.experience[i].company}
                          onChange={(e) => {
                            const ex = [...config.experience]
                            ex[i] = { ...ex[i], company: e.target.value }
                            onChange({ ...config, experience: ex })
                          }}
                        />
                        <Input
                          placeholder="Period (e.g. 2021 – Present)"
                          value={config.experience[i].period}
                          onChange={(e) => {
                            const ex = [...config.experience]
                            ex[i] = { ...ex[i], period: e.target.value }
                            onChange({ ...config, experience: ex })
                          }}
                        />
                        <Input
                          placeholder="Location (optional)"
                          value={config.experience[i].location ?? ''}
                          onChange={(e) => {
                            const ex = [...config.experience]
                            ex[i] = { ...ex[i], location: e.target.value || undefined }
                            onChange({ ...config, experience: ex })
                          }}
                        />
                        <TextArea
                          placeholder="Bullet points (one per line)"
                          rows={4}
                          value={(config.experience[i].points ?? []).join('\n')}
                          onChange={(e) => {
                            const ex = [...config.experience]
                            ex[i] = {
                              ...ex[i],
                              points: e.target.value.split('\n').filter(Boolean),
                            }
                            onChange({ ...config, experience: ex })
                          }}
                        />
                        <Button
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                          onClick={() =>
                            onChange({
                              ...config,
                              experience: config.experience.filter((_, j) => j !== i),
                            })
                          }
                        >
                          删除
                        </Button>
                      </Space>
                    </Card>
                  ))}
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      onChange({
                        ...config,
                        experience: [
                          ...config.experience,
                          {
                            title: '',
                            company: '',
                            period: '',
                            points: [],
                          },
                        ],
                      })
                    }
                  >
                    添加经历
                  </Button>
                </Space>
              ),
            },
            {
              key: 'projects',
              label: '项目经验',
              children: (
                <Space direction="vertical" style={{ width: '100%' }}>
                  {(config.projects ?? []).map((_, i) => (
                    <Card key={i} size="small" title={`项目 ${i + 1}`}>
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <Input
                          placeholder="Project title"
                          value={config.projects![i].title}
                          onChange={(e) => {
                            const pr = [...(config.projects ?? [])]
                            pr[i] = { ...pr[i], title: e.target.value }
                            onChange({ ...config, projects: pr })
                          }}
                        />
                        <Input
                          placeholder="Technologies (comma separated)"
                          value={(config.projects![i].technologies ?? []).join(', ')}
                          onChange={(e) => {
                            const pr = [...(config.projects ?? [])]
                            pr[i] = {
                              ...pr[i],
                              technologies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                            }
                            onChange({ ...config, projects: pr })
                          }}
                        />
                        <Input
                          placeholder="Subtitle / brief description"
                          value={config.projects![i].subtitle}
                          onChange={(e) => {
                            const pr = [...(config.projects ?? [])]
                            pr[i] = { ...pr[i], subtitle: e.target.value }
                            onChange({ ...config, projects: pr })
                          }}
                        />
                        <TextArea
                          placeholder="Description / responsibilities (optional)"
                          value={config.projects![i].description ?? ''}
                          onChange={(e) => {
                            const pr = [...(config.projects ?? [])]
                            pr[i] = { ...pr[i], description: e.target.value || undefined }
                            onChange({ ...config, projects: pr })
                          }}
                          rows={3}
                        />
                        <Button
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                          onClick={() =>
                            onChange({
                              ...config,
                              projects: (config.projects ?? []).filter((_, j) => j !== i),
                            })
                          }
                        >
                          删除
                        </Button>
                      </Space>
                    </Card>
                  ))}
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      onChange({
                        ...config,
                        projects: [
                          ...(config.projects ?? []),
                          { title: '', technologies: [], subtitle: '', description: '' },
                        ],
                      })
                    }
                  >
                    添加项目
                  </Button>
                </Space>
              ),
            },
            {
              key: 'education',
              label: '教育背景',
              children: (
                <Space direction="vertical" style={{ width: '100%' }}>
                  {config.education.map((_, i) => (
                    <Card key={i} size="small" title={`教育 ${i + 1}`}>
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <Input
                          placeholder="Degree"
                          value={config.education[i].degree}
                          onChange={(e) => {
                            const ed = [...config.education]
                            ed[i] = { ...ed[i], degree: e.target.value }
                            onChange({ ...config, education: ed })
                          }}
                        />
                        <Input
                          placeholder="School"
                          value={config.education[i].school}
                          onChange={(e) => {
                            const ed = [...config.education]
                            ed[i] = { ...ed[i], school: e.target.value }
                            onChange({ ...config, education: ed })
                          }}
                        />
                        <Input
                          placeholder="Period"
                          value={config.education[i].period}
                          onChange={(e) => {
                            const ed = [...config.education]
                            ed[i] = { ...ed[i], period: e.target.value }
                            onChange({ ...config, education: ed })
                          }}
                        />
                        <Input
                          placeholder="Description (optional)"
                          value={config.education[i].description ?? ''}
                          onChange={(e) => {
                            const ed = [...config.education]
                            ed[i] = { ...ed[i], description: e.target.value || undefined }
                            onChange({ ...config, education: ed })
                          }}
                        />
                        <Button
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                          onClick={() =>
                            onChange({
                              ...config,
                              education: config.education.filter((_, j) => j !== i),
                            })
                          }
                        >
                          删除
                        </Button>
                      </Space>
                    </Card>
                  ))}
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      onChange({
                        ...config,
                        education: [
                          ...config.education,
                          { degree: '', school: '', period: '' },
                        ],
                      })
                    }
                  >
                    添加教育
                  </Button>
                </Space>
              ),
            },
            {
              key: 'personalProjects',
              label: '个人项目',
              children: (
                <Space direction="vertical" style={{ width: '100%' }}>
                  {(config.personalProjects ?? []).map((_, i) => (
                    <Card key={i} size="small" title={`项目 ${i + 1}`}>
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <Input
                          placeholder="项目名"
                          value={config.personalProjects![i].name}
                          onChange={(e) => {
                            const pp = [...(config.personalProjects ?? [])]
                            pp[i] = { ...pp[i], name: e.target.value }
                            onChange({ ...config, personalProjects: pp })
                          }}
                        />
                        <Input
                          placeholder="简介"
                          value={config.personalProjects![i].description ?? ''}
                          onChange={(e) => {
                            const pp = [...(config.personalProjects ?? [])]
                            pp[i] = { ...pp[i], description: e.target.value }
                            onChange({ ...config, personalProjects: pp })
                          }}
                        />
                        <Input
                          placeholder="链接 URL"
                          value={config.personalProjects![i].url}
                          onChange={(e) => {
                            const pp = [...(config.personalProjects ?? [])]
                            pp[i] = { ...pp[i], url: e.target.value }
                            onChange({ ...config, personalProjects: pp })
                          }}
                        />
                        <Button
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                          onClick={() =>
                            onChange({
                              ...config,
                              personalProjects: (config.personalProjects ?? []).filter((_, j) => j !== i),
                            })
                          }
                        >
                          删除
                        </Button>
                      </Space>
                    </Card>
                  ))}
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      onChange({
                        ...config,
                        personalProjects: [
                          ...(config.personalProjects ?? []),
                          { name: '', description: '', url: '' },
                        ],
                      })
                    }
                  >
                    添加项目
                  </Button>
                </Space>
              ),
            },
            {
              key: 'skills',
              label: '职业技能',
              children: (
                <Space direction="vertical" style={{ width: '100%' }}>
                  {config.skills.map((_, i) => (
                    <Card key={i} size="small" title={config.skills[i].title || `技能分组 ${i + 1}`}>
                      <Space direction="vertical" style={{ width: '100%' }}>
                        <Input
                          placeholder="Group title (e.g. Languages)"
                          value={config.skills[i].title}
                          onChange={(e) => {
                            const sk = [...config.skills]
                            sk[i] = { ...sk[i], title: e.target.value }
                            onChange({ ...config, skills: sk })
                          }}
                        />
                        <Input
                          placeholder="Items separated by comma"
                          value={(config.skills[i].items ?? []).join(', ')}
                          onChange={(e) => {
                            const sk = [...config.skills]
                            sk[i] = {
                              ...sk[i],
                              items: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                            }
                            onChange({ ...config, skills: sk })
                          }}
                        />
                        <Button
                          danger
                          size="small"
                          icon={<DeleteOutlined />}
                          onClick={() =>
                            onChange({
                              ...config,
                              skills: config.skills.filter((_, j) => j !== i),
                            })
                          }
                        >
                          删除
                        </Button>
                      </Space>
                    </Card>
                  ))}
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() =>
                      onChange({
                        ...config,
                        skills: [...config.skills, { title: '', items: [] }],
                      })
                    }
                  >
                    添加分组
                  </Button>
                </Space>
              ),
            },
          ]}
        />
    </Card>
  )
}
