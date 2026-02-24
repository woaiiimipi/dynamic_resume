export interface ContactItem {
  label: string
  value: string
  link?: string
}

export interface ExperienceItem {
  title: string
  company: string
  period: string
  location?: string
  points: string[]
}

export interface EducationItem {
  degree: string
  school: string
  period: string
  description?: string
}

export interface ProjectItem {
  title: string
  technologies: string[]
  subtitle: string
  description?: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface PersonalProjectItem {
  name: string
  description: string
  url: string
}

export interface ResumeConfig {
  name: string
  title: string
  summary?: string
  contact: ContactItem[]
  experience: ExperienceItem[]
  projects?: ProjectItem[]
  personalProjects?: PersonalProjectItem[]
  education: EducationItem[]
  skills: SkillGroup[]
  customSections?: { title: string; content: string }[]
}
