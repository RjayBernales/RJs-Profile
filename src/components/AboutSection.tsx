import {
  Download,
  Trophy,
  CodeXml,
  GraduationCap,
  ChevronDown,
  ArrowUpRight,
} from 'lucide-react'
import { achievements, projects, type Project } from '../lib/content'

const hackathons = achievements.filter((a) => a.id.startsWith('hackathon-'))
const lpmas = projects.find((project) => project.id === 'lpmas')
const cv = import.meta.glob('../assets/CV.pdf', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

const education = [
  [
    '2023 – Present',
    'Northern Bukidnon State College',
    'BS in Information Technology',
    'Manolo Fortich, Bukidnon',
  ],
  [
    '2021 – 2023',
    'Asian Business Cabletow Cooperative Academy',
    'Senior high school',
    'Cagayan de Oro City',
  ],
  [
    '2017 – 2021',
    'Valencia National High School',
    'Junior high school',
    'Valencia City, Bukidnon',
  ],
  [
    '2010 – 2017',
    'Valencia City Central School',
    'Elementary school',
    'Valencia City, Bukidnon',
  ],
]

const learning = [
  {
    title: 'Cybersecurity and privacy',
    events: [
      [
        'Junior Cybersecurity Analyst Career Path',
        'Cisco Networking Academy · Feb 2026',
      ],
      [
        'One-way data transfer, file inspection and network isolation',
        'OPSWAT Academy · Jun 2025 – Jan 2026',
      ],
      ['Data Privacy Awareness', 'ILCDB Region 11 · Oct 2026'],
    ],
  },
  {
    title: 'AI and application development',
    events: [
      ['Azure AI Fundamentals webinar', 'Microsoft Learn · Jun 2025'],
      [
        'AI fundamentals, planning, research, content creation, data analysis, app building and deployment',
        'Coursera × DTI Philippines · Sep 2026',
      ],
      ['Introduction to Blockchain', 'ILCDB Region 11 · Oct 2026'],
    ],
  },
  {
    title: 'Hackathons and workshops',
    events: [
      [
        'Human-centric AI, problem solving, technical architecture and data ethics',
        'DOST 4 · Jul 2026',
      ],
      ['Software Freedom Day Bukidnon', 'SFD Bukidnon · Sep 2026'],
      ['NextGen Agri Hackathon', 'UPLB TTBDO · Sep 2026'],
      ['AI for Technology Readiness Hackathon', 'ESCAP-APCTT · Oct 2026'],
      [
        'Meta AI Global Hackathon Workshop',
        'Meta AI × Cerebral Valley · Oct 2026',
      ],
      ['DevFest Buildathon Roadshow', 'Google Developer Group · Nov 2026'],
      ['Pitch Up 4: Future Communities', 'Three Zero Club × NWTF · Dec 2026'],
    ],
  },
]

export default function AboutSection() {
  return (
    <>
      <section id="about" className="block profile-section">
        <h2>About me &amp; education</h2>
        <div className="bio">
          <p>
            I’m Rainiel Jevson J. Bernales, a Filipino IT student based in
            Manolo Fortich, Bukidnon. I build web applications that connect
            people with data from the devices they use in the field.
          </p>
          <p>
            I’m especially interested in agriculture and environmental
            monitoring. My projects range from tracking light in flower
            greenhouses to keeping a daily record of fish feeding and water
            quality. Outside of coding, I enjoy music, gaming and reading.
          </p>
          {cv['../assets/CV.pdf'] && (
            <a href={cv['../assets/CV.pdf']} download="RJ-Bernales-CV.pdf">
              Download CV <Download />
            </a>
          )}
        </div>
        <div id="education" className="profile-grid timeline">
          {education.map(([years, school, level, place]) => (
            <div className="entry" key={school}>
              <GraduationCap aria-hidden="true" />
              <div>
                <small>{years}</small>
                <h3>{school}</h3>
                <p>{level}</p>
                <small>{place}</small>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="block profile-section" id="training">
        <h2>Training &amp; events</h2>
        <div>
          {learning.map(({ title, events }) => (
            <details key={title}>
              <summary>
                {title} <ChevronDown aria-hidden="true" />
              </summary>
              <ul>
                {events.map(([topic, organizer]) => (
                  <li key={topic}>
                    {topic}
                    <small>{organizer}</small>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
export function ExperienceSection({
  show,
}: {
  show: (project: Project) => void
}) {
  return (
    <section className="block profile-section" id="experience">
      <h2>Project experience</h2>
      <div className="profile-grid contributions">
        <div className="monitoring">
          <span className="experience-label">
            <CodeXml aria-hidden="true" /> LPMAS developer
          </span>
          <h3>Greenhouse light monitoring</h3>
          <p>
            A light left on overnight can interrupt the dark period that flowers
            need. I helped build LPMAS so growers can spot a problem between
            greenhouse visits.
          </p>
          <p>
            I designed mobile charts that let growers trace an unusual reading
            to a sensor and see when light levels returned to normal. I also
            worked on SMS and email alerts so the team could respond from the
            field.
          </p>
          {lpmas && (
            <>
              <div className="tags">
                {lpmas.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <button className="link" onClick={() => show(lpmas)}>
                Explore LPMAS <ArrowUpRight />
              </button>
            </>
          )}
        </div>
        {hackathons.length > 0 && (
          <div className="finalists">
            <span className="experience-label">
              <Trophy aria-hidden="true" /> Hackathon developer
            </span>
            <h3>Team finalist at {hackathons.length} hackathons</h3>
            <p>
              I built software alongside my teammates for each competition. Our
              entries won finalist honors at each event.
            </p>
            <ul>
              {hackathons.map((a) => (
                <li key={a.id}>
                  <Trophy aria-hidden="true" />
                  {a.title}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
