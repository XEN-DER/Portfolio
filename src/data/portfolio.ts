export interface Project {
  name: string
  description: string
  technologies: string[]
  githubUrl: string
}

export interface SkillGroup {
  name: string
  skills: string[]
}

export interface Achievement {
  name: string
  distinction: string
  detail: string
}

export const contact = {
  email: 'ritvikvedangi0010@gmail.com',
  linkedInUrl: 'https://linkedin.com/in/ritvikvedangi',
  githubUrl: 'https://github.com/XEN-DER',
}

export const projects: Project[] = [
  {
    name: 'Algorithmic Ledger Optimization & Expense Tracker',
    description: 'Ledger optimization and expense tracking modeled with directed weighted graphs.',
    technologies: ['Python', 'JavaScript', 'Directed Weighted Graphs'],
    githubUrl: contact.githubUrl,
  },
  {
    name: 'Netflix Customer Churn Prediction',
    description: 'Customer churn prediction using logistic regression and Kaggle exploratory analysis.',
    technologies: ['R', 'Logistic Regression (glm)', 'Kaggle EDA'],
    githubUrl: contact.githubUrl,
  },
  {
    name: 'Smart Vending / Coffee Machine Billing System',
    description: 'Embedded billing workflow combining flow sensors, RFID, and SQL.',
    technologies: ['Embedded C/C++', 'Flow Sensors', 'RFID', 'SQL'],
    githubUrl: contact.githubUrl,
  },
  {
    name: 'Student Management & Academic Records Platform',
    description: 'Student and academic record management with Java Streams and relational data.',
    technologies: ['Java Streams', 'SQL', 'RDBMS'],
    githubUrl: contact.githubUrl,
  },
  {
    name: 'Edge Intrusion Detection System',
    description: 'Hardware intrusion detection prototype using a dual-IR sensor setup.',
    technologies: ['Dual IR Sensors', 'Hardware Prototyping'],
    githubUrl: contact.githubUrl,
  },
]

export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages',
    skills: ['Python', 'Java', 'C/C++', 'SQL', 'R', 'JavaScript'],
  },
  {
    name: 'Data & ML',
    skills: ['EDA', 'Statistics', 'Machine Learning', 'Tableau', 'Excel'],
  },
  {
    name: 'Tools / Cloud',
    skills: ['AWS', 'Azure', 'GCP fundamentals', 'Git'],
  },
]

export const achievements: Achievement[] = [
  {
    name: 'Odoo x Adani University Hackathon ’26',
    distinction: 'Finalist',
    detail: 'Finalist at the Odoo x Adani University Hackathon ’26.',
  },
  {
    name: 'DA-IICT Gandhinagar Inter-University Hackathon',
    distinction: 'Finalist',
    detail: 'Finalist at the DA-IICT Gandhinagar Inter-University Hackathon.',
  },
  {
    name: 'Gujarat City Hackathon 2026',
    distinction: 'Statewide pitch',
    detail: 'Statewide CCTV analytics pitch.',
  },
]
