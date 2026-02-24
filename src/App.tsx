import { useRef, useState } from 'react'
import { Button, Layout, Drawer, Space } from 'antd'
import { EditOutlined, FilePdfOutlined } from '@ant-design/icons'
import { ResumePaper } from '@/components/ResumePaper'
import { ResumeEditor } from '@/components/ResumeEditor'
import { defaultResume } from '@/config/defaultResume'
import type { ResumeConfig } from '@/types/resume'
import { exportResumeToPdf } from '@/utils/exportPdf'
import './App.css'

function App() {
  const [config, setConfig] = useState<ResumeConfig>(defaultResume)
  const [editorOpen, setEditorOpen] = useState(false)
  const paperRef = useRef<HTMLDivElement>(null)

  const handleExportPdf = async () => {
    if (!paperRef.current) return
    await exportResumeToPdf(paperRef.current, `${config.name.replace(/\s+/g, '_')}_resume.pdf`)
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
            onClick={handleExportPdf}
          >
            Export PDF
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
        width={400}
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        destroyOnClose={false}
      >
        <ResumeEditor config={config} onChange={setConfig} />
      </Drawer>
    </Layout>
  )
}

export default App
