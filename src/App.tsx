import { useRef, useState } from 'react'
import { Button, Layout, Drawer, Space } from 'antd'
import { EditOutlined, FilePdfOutlined } from '@ant-design/icons'
import { ResumePaper } from '@/components/ResumePaper'
import { ResumeEditor } from '@/components/ResumeEditor'
import { defaultResume } from '@/config/defaultResume'
import type { ResumeConfig } from '@/types/resume'
import { printResume } from '@/utils/printResume'
import './App.css'

function App() {
  const [config, setConfig] = useState<ResumeConfig>(defaultResume)
  const [editorOpen, setEditorOpen] = useState(false)
  const paperRef = useRef<HTMLDivElement>(null)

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
        <ResumeEditor config={config} onChange={setConfig} />
      </Drawer>
    </Layout>
  )
}

export default App
