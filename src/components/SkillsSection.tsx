import { ArrowUpRight, Trophy, GraduationCap, Award } from 'lucide-react'
import {
  achievements,
  certifications,
  skills,
  projects,
  type Project,
} from '../lib/content'

export default function SkillsSection({
  show,
}: {
  show: (p: Project) => void
}) {
  return (
    <>
      <section className="block split" id="achievements">
        <h2>Achievements</h2>
        <div>
          {achievements.map((a) => (
            <div key={a.id} className="entry">
              {a.id === 'dean' ? <GraduationCap /> : <Trophy />}
              <div>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
                {a.url && (
                  <a href={a.url}>
                    View recognition <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
      {certifications.length > 0 && (
        <section className="block split" id="certifications">
          <h2>Certifications</h2>
          <div>
            {certifications.map((c) => (
              <div className="entry" key={c.id}>
                <Award />
                <div>
                  <h3>{c.title}</h3>
                  <p>
                    {c.issuer} · {c.issued}
                    {c.expires ? ' · Expires ' + c.expires : ''}
                  </p>
                  <a href={c.url}>
                    Verify credential <ArrowUpRight />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="block split" id="skills">
        <h2>Skills</h2>
        <div>
          {skills.map((group) => (
            <div className="skill" key={group.id}>
              <h3>{group.category}</h3>
              <div className="tags">
                {group.names.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>
              <div className="examples">
                {projects
                  .filter((p) => p.tags.some((t) => group.names.includes(t)))
                  .slice(0, 3)
                  .map((p) => (
                    <button key={p.id} onClick={() => show(p)}>
                      {p.title}
                      <ArrowUpRight />
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
