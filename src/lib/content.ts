import portfolio from '../generated/portfolio.json'

export type Project = (typeof portfolio.projects)[number]
type Certification = {
  id: string
  title: string
  issuer: string
  issued: string
  expires?: string
  url: string
}
export const { projects, skills, achievements } = portfolio
export const certifications: Certification[] = portfolio.certifications
export const featured = projects.find((p) => p.featured)!
export const email = 'rainieljevson@gmail.com'
export const github = 'https://github.com/RjayBernales'
export const facebook = 'https://www.facebook.com/rainiel.jevson.bernales'
