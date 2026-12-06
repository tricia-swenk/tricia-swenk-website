import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import { findPhoto } from "@/lib/photos";
import { site, hero, about, skills, experience, projects, contact } from "@/content";

export default function Home() {
  // The second About photo only appears once you upload about-2.jpg
  const hasSecondAboutPhoto = findPhoto("about-2") !== null;

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />

      <main id="main">
        {/* ============ TOP SECTION ============ */}
        <section id="top" className="hero">
          <div className="container hero-grid">
            <div className="hero-text">
              <Reveal>
                <p className="eyebrow">
                  <Icon name="pin" size={16} />
                  {hero.smallLine}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1>{hero.headline}</h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="lead">{hero.subheadline}</p>
              </Reveal>
              <Reveal delay={240}>
                <div className="button-row">
                  <a href="#projects" className="btn btn-primary">
                    See my work <Icon name="arrow" size={18} />
                  </a>
                  <a href={site.resume} className="btn btn-secondary" download>
                    Download resume <Icon name="download" size={18} />
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={120} className="hero-photo">
              {/* MAIN HEADSHOT: upload public/images/headshot.jpg */}
              <Photo
                name="headshot"
                alt="Portrait of Tricia Swenk"
                shape="circle"
                sizes="(max-width: 860px) 240px, 380px"
                priority
              />
            </Reveal>
          </div>
        </section>

        {/* ============ ABOUT ME ============ */}
        <section id="about" className="section">
          <div className="container about-grid">
            <div>
              <Reveal>
                <p className="section-label">About me</p>
                <h2>Where customers meet technology</h2>
              </Reveal>
              {about.map((paragraph, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p className="body-text">{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <div className={`about-photos${hasSecondAboutPhoto ? " has-two" : ""}`}>
              {/* OPTIONAL ABOUT PHOTOS: upload public/images/about-1.jpg and about-2.jpg */}
              <Reveal delay={120}>
                <Photo
                  name="about-1"
                  alt="Tricia Swenk"
                  shape="rounded"
                  sizes="(max-width: 860px) 90vw, 400px"
                />
              </Reveal>
              {hasSecondAboutPhoto && (
                <Reveal delay={220}>
                  <Photo
                    name="about-2"
                    alt="Tricia Swenk"
                    shape="rounded"
                    sizes="(max-width: 860px) 45vw, 200px"
                  />
                </Reveal>
              )}
            </div>
          </div>
        </section>

        {/* ============ WHAT I BRING ============ */}
        <section id="skills" className="section section-tint">
          <div className="container">
            <Reveal>
              <p className="section-label">What I bring</p>
              <h2>Empathy, plus systems thinking</h2>
            </Reveal>
            <ul className="card-grid">
              {skills.map((skill, i) => (
                <Reveal as="li" key={skill.title} delay={i * 70} className="card skill-card">
                  <span className="icon-badge">
                    <Icon name={skill.icon} size={22} />
                  </span>
                  <h3>{skill.title}</h3>
                  <p>{skill.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ EXPERIENCE ============ */}
        <section id="experience" className="section">
          <div className="container narrow">
            <Reveal>
              <p className="section-label">Experience</p>
              <h2>5+ years in digital health</h2>
            </Reveal>
            <ol className="timeline">
              {experience.map((job, i) => (
                <Reveal as="li" key={job.role} delay={i * 80} className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true" />
                  <p className="timeline-dates">{job.dates}</p>
                  <h3>{job.role}</h3>
                  <p className="timeline-company">{job.company}</p>
                  <p>{job.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ PROJECTS ============ */}
        <section id="projects" className="section section-tint">
          <div className="container">
            <Reveal>
              <p className="section-label">Projects</p>
              <h2>Things I&rsquo;ve built</h2>
            </Reveal>
            <div className="project-grid">
              {projects.map((project, i) => (
                <Reveal as="article" key={project.title} delay={i * 80} className="card project-card">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="tags" aria-label="Built with">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="button-row">
                    {project.liveUrl && (
                      <a href={project.liveUrl} className="btn btn-primary btn-small" target="_blank" rel="noopener noreferrer">
                        Try it live <Icon name="external" size={16} />
                      </a>
                    )}
                    {project.codeUrl && (
                      <a href={project.codeUrl} className="btn btn-secondary btn-small" target="_blank" rel="noopener noreferrer">
                        See the code <Icon name="github" size={16} />
                      </a>
                    )}
                  </div>
                </Reveal>
              ))}
              <Reveal delay={projects.length * 80} className="coming-soon">
                <p>More projects coming soon</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className="section contact">
          <div className="container narrow center">
            <Reveal>
              <h2>{contact.heading}</h2>
              <p className="lead">{contact.text}</p>
            </Reveal>
            <Reveal delay={100}>
              <div className="button-row center">
                <a href={`mailto:${site.email}`} className="btn btn-light">
                  <Icon name="mail" size={18} /> Email me
                </a>
                <a href={site.linkedin} className="btn btn-outline-light" target="_blank" rel="noopener noreferrer">
                  <Icon name="linkedin" size={18} /> LinkedIn
                </a>
                <a href={site.resume} className="btn btn-outline-light" download>
                  <Icon name="download" size={18} /> Download resume
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">© 2026 Tricia Swenk</div>
      </footer>
    </>
  );
}
