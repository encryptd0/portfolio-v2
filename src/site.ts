export type SocialIcon = 'github' | 'linkedin' | 'x' | 'instagram'

export interface SocialLink {
  label: string
  href: string
  icon: SocialIcon
}

export interface Project {
  title: string
  href?: string
}

export interface Fact {
  label: string
  value: string
}

export interface TimelineItem {
  index: string
  title: string
  description: string
}

const firstName = 'Riekus'
const lastName = 'Grobler'

// Replace these with your own profile URLs.
const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: 'linkedin' },
  { label: 'X', href: 'https://x.com', icon: 'x' },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: 'instagram' },
]

// Replace these with your own projects. Every row links to its `href`
// (a GitHub repo or live website); omit `href` to make a row static.
const projects: Project[] = [
  {
    title: 'Portfolio V2',
    href: 'https://github.com/your-username/portfolio-v2',
  },
  {
    title: 'Service Log',
    href: 'https://github.com/your-username/service-log'
  },
  {
    title: 'Weather Now',
    href: 'https://weather-now.example.com',
  },
  {
    title: 'Task CLI',
    href: 'https://github.com/your-username/task-cli',
  },
]

export const site = {
  firstName,
  lastName,
  name: `${firstName} ${lastName}`,
  initials: `${firstName.charAt(0)}${lastName.charAt(0)}`,
  email: 'riekusgroblerps4@gmail.com',
  socials,
  about: {
    paragraphs: ["I started my career in the technical world of IT when i was 17 working as a freelance technician and continued the journey for another 4 years. I was building computers, doing network setups and configurations, learning new skills on the job as client requests became more creative. My passions for Software started when i wrote my first script program on Linux to solve a specific niche networking problem, and now i'm pursuing this passion full time, learning new technologies, concepts and languages to express my creative ideas, designing and creating usefull and valuable projects for myself and others to use. "] satisfies string[],
    facts: [
      { label: 'Now', value: 'Pursuing software development' },
      { label: 'Background', value: 'Technician & troubleshooter' },
      { label: 'Focus', value: 'Web apps & clean interfaces' },
      {
        label: 'Toolkit',
        value: 'TypeScript, React, JavaScript, HTML & CSS, Git, Node.js',
      },
      { label: 'Status', value: 'Open to opportunities' },
    ] satisfies Fact[],
    timeline: [
    ] satisfies TimelineItem[],
  },

  projects,
}
