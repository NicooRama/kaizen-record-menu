import './App.css'
import { apps, otherProjects } from './data.ts'
import { Icon } from './Icon.tsx'

function App() {
    return (
        <div className="page">
            <main className="container">
                <header className="brand">
                    <img className="brand-mark" src="/kaizen-record.svg" alt="" width={56} height={56} />
                    <div className="brand-text">
                        <h1>Kaizen Record</h1>
                        <p>Mejorar un poco cada día.</p>
                    </div>
                </header>

                <section className="section" aria-labelledby="eco-title">
                    <div className="section-head">
                        <h2 id="eco-title" className="eyebrow">Ecosistema Kaizen</h2>
                        <span className="muted small">{apps.length} apps</span>
                    </div>
                    <div className="cards">
                        {apps.map((app) => (
                            <a key={app.name} className="card" href={app.link}>
                                <img className="card-icon" src={app.logo} alt="" width={56} height={56} loading="lazy" />
                                <div className="card-body">
                                    <span className="card-title">{app.name}</span>
                                    <span className="card-desc">{app.description}</span>
                                </div>
                                <span className="card-cta">
                                    Abrir <Icon name="chevron" size={16} />
                                </span>
                            </a>
                        ))}
                    </div>
                </section>

                {otherProjects.length > 0 && (
                    <section className="section section-other" aria-labelledby="other-title">
                        <h2 id="other-title" className="eyebrow">Otros proyectos</h2>
                        {otherProjects.map((project) => (
                            <div key={project.name} className="external">
                                <img className="external-icon" src={project.logo} alt="" width={64} height={64} loading="lazy" />
                                <div className="external-body">
                                    <div className="external-title-row">
                                        <span className="external-title">{project.name}</span>
                                        <span className="badge">
                                            {project.ai && <Icon name="sparkles" size={14} />}
                                            {project.badge}
                                        </span>
                                    </div>
                                    <span className="external-desc">{project.description}</span>
                                    <span className="muted small">{project.domain}</span>
                                </div>
                                <a className="btn" href={project.link}>
                                    {project.cta} <Icon name="external" size={16} />
                                </a>
                            </div>
                        ))}
                    </section>
                )}
            </main>
        </div>
    )
}

export default App
