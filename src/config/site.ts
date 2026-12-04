const rawEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'sanchitpawar53@gmail.com'
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : ''

const rawSiteUrl = import.meta.env.VITE_SITE_URL?.trim() || ''
const rawGithubUrl = import.meta.env.VITE_GITHUB_URL?.trim() || 'https://github.com/san142004'
const rawLinkedinUrl = import.meta.env.VITE_LINKEDIN_URL?.trim() || ''
const rawResumeUrl = import.meta.env.VITE_RESUME_URL?.trim() || ''

export const siteConfig = {
  siteUrl: rawSiteUrl,
  contactEmail: validEmail,
  githubUrl: rawGithubUrl,
  // LinkedIn and public résumé remain null until verified/approved per Phase 02 Register V05/A02
  linkedinUrl: rawLinkedinUrl || null,
  resumeUrl: rawResumeUrl || null,
  showAllProjectsInDev: import.meta.env.DEV,
} as const
