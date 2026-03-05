import { useEffect, useRef, useState } from 'react'
import { Button, Layout, Drawer, Space, Select } from 'antd'
import { EditOutlined, FilePdfOutlined } from '@ant-design/icons'
import { ResumePaper } from '@/components/ResumePaper'
import { ResumeEditor } from '@/components/ResumeEditor'
import type { ResumeConfig } from '@/types/resume'
import { printResume } from '@/utils/printResume'
import './App.css'
import { mockResume } from './config/mockResume'

const THEMES = {
  mint: {
    '--resume-bg': '#fafbf9',
    '--resume-header-bg': '#ecf5f2',
    '--resume-accent': '#7ba392',
    '--resume-accent-strong': '#5f8875',
    '--resume-project-bg': '#f0f7f4',
    '--resume-project-border': '#d8e8e2',
    '--resume-project-accent': '#7ba392',
    '--resume-skill-bg': '#e8f0ed',
    '--resume-link': '#6b9b8a',
    '--resume-link-hover': '#5a8a7a',
    '--resume-tech-chip-text': '#4a6b5c',
    '--resume-tech-chip-bg': '#e0ede8',
    '--resume-tech-chip-border': '#c5ddd4',
  },
  ocean: {
    '--resume-bg': '#f4f7fb',
    '--resume-header-bg': '#e3edf9',
    '--resume-accent': '#3b82f6',
    '--resume-accent-strong': '#1d4ed8',
    '--resume-project-bg': '#edf3ff',
    '--resume-project-border': '#c7d7ff',
    '--resume-project-accent': '#2563eb',
    '--resume-skill-bg': '#e0ecff',
    '--resume-link': '#2563eb',
    '--resume-link-hover': '#1d4ed8',
    '--resume-tech-chip-text': '#1d4ed8',
    '--resume-tech-chip-bg': '#e0ecff',
    '--resume-tech-chip-border': '#c7d7ff',
  },
  warm: {
    '--resume-bg': '#fdf7f2',
    '--resume-header-bg': '#f5e4d6',
    '--resume-accent': '#ea580c',
    '--resume-accent-strong': '#9a3412',
    '--resume-project-bg': '#f9ebe0',
    '--resume-project-border': '#f1d0b8',
    '--resume-project-accent': '#c2410c',
    '--resume-skill-bg': '#f5e6da',
    '--resume-link': '#be4b0b',
    '--resume-link-hover': '#9a3412',
    '--resume-tech-chip-text': '#9a3412',
    '--resume-tech-chip-bg': '#f5e1d3',
    '--resume-tech-chip-border': '#f1c4a3',
  },
} as const

type ThemeKey = keyof typeof THEMES

function App() {
  const [config, setConfig] = useState<ResumeConfig>(mockResume)
  const [theme, setTheme] = useState<ThemeKey>('mint')
  const [editorOpen, setEditorOpen] = useState(false)
  const paperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const current = THEMES[theme]
    Object.entries(current).forEach(([key, value]) => {
      root.style.setProperty(key, value)
    })
  }, [theme])

  const handlePrint = () => {
    printResume()
  }

  return (
    <Layout className="app-layout">
      <Layout.Header className="app-header">
        <span className="app-brand">Resume</span>
        <Space>
          <Button
            type="default"
            icon={<EditOutlined />}
            onClick={() => setEditorOpen(true)}
          >
            Edit
          </Button>
          <Button
            type="primary"
            icon={<FilePdfOutlined />}
            onClick={handlePrint}
          >
            Print
          </Button>
        </Space>
      </Layout.Header>
      <Layout.Content className="app-content">
        <div className="paper-wrap">
          <ResumePaper ref={paperRef} config={config} />
        </div>
      </Layout.Content>
      <Drawer
        title="Edit resume"
        placement="right"
        width={600}
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        destroyOnHidden={false}
      >
        <Space direction="vertical" style={{ width: '100%', marginBottom: 16 }} size="middle">
          <div>
            <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>Theme</label>
            <Select<ThemeKey>
              value={theme}
              onChange={(value) => setTheme(value)}
              options={[
                { value: 'mint', label: 'Mint' },
                { value: 'ocean', label: 'Ocean' },
                { value: 'warm', label: 'Warm' },
              ]}
              style={{ width: 150}}
            />
          </div>
        </Space>
        <ResumeEditor config={config} onChange={setConfig} />
      </Drawer>
    </Layout>
  )
}

export default App
