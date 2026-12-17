import { Download } from 'lucide-react'
const cv = import.meta.glob('../assets/CV.pdf', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>
export default function AboutSection() {
  return (
    <section id="about" className="block split">
      <h2>About me</h2>
      <div>
        <p>
          I’m Rainiel Jevson Bernales, an IT student at Northern Bukidnon State
          College in the Philippines.
        </p>
        <p>
          I like working across the whole stack. On LPMAS, that meant making
          sensor readings useful to someone checking a greenhouse on their
          phone. Outside of coding, I enjoy music, gaming and reading.
        </p>
        {cv['../assets/CV.pdf'] && (
          <a href={cv['../assets/CV.pdf']} download="RJ-Bernales-CV.pdf">
            Download CV <Download />
          </a>
        )}
      </div>
    </section>
  )
}
