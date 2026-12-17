import { ArrowDownRight, ArrowUpRight, Trophy, MapPin } from 'lucide-react'
import photo from '../assets/Profile.jpg'
import { achievements } from '../lib/content'

export default function HeroSection() {
  const award = achievements[0]
  return (
    <section className="hero" id="home">
      <div className="introduction">
        <p className="location">
          <MapPin />
          Bukidnon, Philippines
        </p>
        <h1>RJ Bernales</h1>
        <p className="role">Full-stack developer</p>
        <p className="intro">
          I build web apps and connected devices that help teams track their
          work, spot problems and act sooner.
        </p>
        <div className="actions">
          <a href="#projects" className="primary">
            View my work <ArrowDownRight />
          </a>
          <a href="#contact">
            Discuss a project <ArrowUpRight />
          </a>
        </div>
      </div>
      <figure className="portrait">
        <svg
          className="photo"
          preserveAspectRatio="xMidYMax meet"
          viewBox="252 399 530 561"
          role="img"
          aria-label="RJ Bernales"
        >
          <defs>
            <clipPath id="silhouette">
              <path d="M318 960 L315 909 Q315 894 327 843 Q326 801 339 787 L403 736 Q408 709 442 673 L438 646 L421 638 Q407 628 407 594 L413 591 L403 571 L399 548 L397 544 Q395 528 401 519 Q405 490 433 479 Q449 469 472 474 Q514 457 541 474 Q562 487 569 522 L568 526 L572 533 L562 568 Q580 561 576 596 L571 608 Q573 645 557 667 L593 684 L607 696 Q650 705 659 723 L681 760 Q689 775 694 812 L711 864 L725 899 L719 924 Q732 921 735 928 L737 960Z" />
            </clipPath>
          </defs>
          <image
            href={photo}
            width="951"
            height="960"
            clipPath="url(#silhouette)"
          />
        </svg>
        {award && (
          <figcaption className="glass">
            <Trophy />
            <div>
              <b>{award.title}</b>
              <small>{award.detail}</small>
            </div>
          </figcaption>
        )}
      </figure>
    </section>
  )
}
