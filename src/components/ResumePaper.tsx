import React from 'react'
import {
  BookOutlined,
  ProjectOutlined,
  SolutionOutlined,
  CodeOutlined,
  LinkOutlined,
  FileTextOutlined,
} from '@ant-design/icons'
import type { ResumeConfig } from '@/types/resume'
import './ResumePaper.css'

interface ResumePaperProps {
  config: ResumeConfig
}

function ResumePaperInner({ config }: ResumePaperProps, ref: React.Ref<HTMLDivElement>) {
  return (
    <div ref={ref} className="resume-paper">
      {/* Page 1: header, 教育背景, 项目经验 */}
      <div className="resume-page resume-page-1">
        <header className="resume-header">
          <h1 className="resume-name">{config.name}</h1>
          <p className="resume-title">{config.title}</p>
          <div className="resume-contact">
            {config.contact.map((c, i) =>
              c.link ? (
                <a
                  key={i}
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-pill"
                >
                  {c.value}
                </a>
              ) : (
                <span key={i} className="contact-pill">{c.value}</span>
              )
            )}
          </div>
        </header>

        <section className="resume-section">
          <h2 className="section-title section-title-with-icon">
            <BookOutlined className="section-icon" />
            教育背景
          </h2>
          {config.education.map((edu, i) => (
            <div key={i} className="education-line">
              <span className="education-period">{edu.period}</span>
              <span className="education-school">{edu.school}</span>
              <span className="education-degree">{edu.degree}</span>
              {edu.description && <span className="education-desc">{edu.description}</span>}
            </div>
          ))}
        </section>

        {config.projects && config.projects.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title section-title-with-icon">
              <ProjectOutlined className="section-icon" />
              项目经验
            </h2>
            <div className="project-list">
              {config.projects.map((proj, i) => (
                <div key={i} className="project-item">
                  <div className="project-title-row">
                    <span className="project-title">{proj.title}</span>
                    <span className="project-techs">
                      {proj.technologies.map((t, j) => (
                        <span key={j} className="project-tech-tag">{t}</span>
                      ))}
                    </span>
                  </div>
                  <p className="project-subtitle">{proj.subtitle}</p>
                  {proj.description && (
                    <p className="project-description">{proj.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Page 2: 工作经历, 职业技能, 个人项目, custom */}
      <div className="resume-page resume-page-2">
        <section className="resume-section">
          <h2 className="section-title section-title-with-icon">
            <SolutionOutlined className="section-icon" />
            工作经历
          </h2>
          {config.experience.map((exp, i) => (
            <div key={i} className="block-item">
              <div className="block-head experience-head">
                <span className="block-meta">{exp.company}</span>
                <span className="block-period">{exp.period}</span>
              </div>
              {exp.location && <div className="block-location">{exp.location}</div>}
              <ul className="block-list">
                {exp.points.map((p, j) => (
                  <li key={j}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="resume-section">
          <h2 className="section-title section-title-with-icon">
            <CodeOutlined className="section-icon" />
            职业技能
          </h2>
          <div className="skills-wrap">
            {config.skills.flatMap((group) => group.items).map((item, j) => (
              <span key={j} className="skill-tag">{item}</span>
            ))}
          </div>
        </section>

        {config.personalProjects && config.personalProjects.length > 0 && (
          <section className="resume-section">
            <h2 className="section-title section-title-with-icon">
              <LinkOutlined className="section-icon" />
              个人项目
            </h2>
            <div className="personal-projects-list">
              {config.personalProjects.map((item, i) => (
                <div key={i} className="personal-project-item">
                  <span className="personal-project-name">{item.name}</span>
                  {item.description && (
                    <span className="personal-project-desc">{item.description}</span>
                  )}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="personal-project-link"
                  >
                    {item.url}
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {config.customSections?.map((sec, i) => (
          <section key={i} className="resume-section">
            <h2 className="section-title section-title-with-icon">
              <FileTextOutlined className="section-icon" />
              {sec.title}
            </h2>
            <p className="section-summary">{sec.content}</p>
          </section>
        ))}
      </div>
    </div>
  )
}

export const ResumePaper = React.forwardRef(ResumePaperInner)
