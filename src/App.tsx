import { useEffect, useState, type MouseEvent } from 'react'
import { NetworkNode } from './components/NetworkNode'
import { ProjectCard } from './components/ProjectCard'
import { SectionLabel } from './components/SectionLabel'
import { projects, type ProjectId } from './data/projects'
import { skillGroups } from './data/skills'

const cvPath = '/CV_GRANDVILLE_Regoboth_BUT3RT_Stage.pdf'
const cvVersion = import.meta.env.VITE_CV_VERSION
const cvHref = cvVersion ? `${cvPath}?v=${encodeURIComponent(cvVersion)}` : cvPath
const navigation = [
  ['PROFIL', '#profil'], ['COMPÉTENCES', '#competences'], ['PROJETS', '#projets'], ['EXPÉRIENCE', '#experience'], ['CONTACT', '#contact'],
] as const
const homeTargets = new Set(['#top', '#profil', '#competences', '#projets', '#experience', '#contact'])

const scrollWithoutHash = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
  event.preventDefault()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelector(target)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}

function App() {
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null)
  const activeProjectData = projects.find((project) => project.id === activeProject)

  useEffect(() => {
    const target = window.location.hash
    if (!homeTargets.has(target)) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.querySelector(target)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Aller au contenu principal</a>
      <header className="site-header">
        <a className="brand" href="#top" onClick={(event) => scrollWithoutHash(event, '#top')} aria-label="Retour en haut">RG<span>.</span></a>
        <nav aria-label="Navigation principale">{navigation.map(([label, href]) => <a href={href} onClick={(event) => scrollWithoutHash(event, href)} key={href}>{label}</a>)}</nav>
        <a className="button button--small button--ghost" href={cvHref} target="_blank" rel="noreferrer" aria-label="Ouvrir mon CV PDF dans un nouvel onglet">CV ↗</a>
      </header>

      <main id="main-content">
        <section className="hero section" id="top" aria-labelledby="portfolio-title">
          <div className="hero__copy">
            <div className="availability"><span aria-hidden="true" /> DISPONIBLE · STAGE 16 SEMAINES · À PARTIR DE FÉVRIER 2027</div>
            <h1 id="portfolio-title"><span>REGOBOTH</span><span>GRANDVILLE</span></h1>
            <p className="hero__positioning">Réseaux · Systèmes · Cybersécurité</p>
            <p className="hero__intro">Étudiant en 3e année de BUT Réseaux & Télécommunications, parcours Cybersécurité. Je conçois, sécurise et automatise des infrastructures et des applications.</p>
            <div className="hero__actions"><a className="button button--primary" href="#projets" onClick={(event) => scrollWithoutHash(event, '#projets')}>Explorer mes projets</a><a className="button button--ghost" href="https://github.com/regobothgrandville" target="_blank" rel="noreferrer" aria-label="Voir mon profil GitHub dans un nouvel onglet">GitHub ↗</a></div>
            <div className="hero__meta"><span>3E ANNÉE</span><span>PARCOURS CYBER</span><span>ÎLE-DE-FRANCE</span></div>
          </div>
          <div className="observatory">
            <div className="observatory__halo" aria-hidden="true" />
            <div className="portrait-frame">
              <span className="portrait-frame__edge" aria-hidden="true" />
              <span className="portrait-frame__node" aria-hidden="true">PROFILE // REGOBOTH GRANDVILLE</span>
              <img className="portrait-image" src="/images/portrait-optimized.webp" alt="Portrait de Regoboth Grandville" width="1000" height="1068" fetchPriority="high" />
              <span className="portrait-frame__scan" aria-hidden="true" />
            </div>
            <span className="connection connection--a" aria-hidden="true"><i /></span><span className="connection connection--b" aria-hidden="true"><i /></span><span className="connection connection--c" aria-hidden="true"><i /></span><span className="connection connection--d" aria-hidden="true"><i /></span>
            <NetworkNode label="SÉCURITÉ" className="node--security" active /><NetworkNode label="RÉSEAU" className="node--network" /><NetworkNode label="SYSTÈMES" className="node--systems" /><NetworkNode label="AUTOMATISATION" className="node--automation" active />
            <div className="telemetry" aria-hidden="true"><span>DOMAINES TECHNIQUES</span><strong>04</strong><small>DOMAINES</small></div>
          </div>
          <a className="scroll-cue" href="#profil" onClick={(event) => scrollWithoutHash(event, '#profil')}>DÉFILER <span aria-hidden="true">↓</span></a>
        </section>

        <section className="section split-section" id="profil">
          <div><SectionLabel index="01" title="PROFIL" /><h2>Je construis des infrastructures <em>structurées, sécurisées et maintenables.</em></h2><p className="lead">Mon parcours en Réseaux & Télécommunications m'amène à considérer une infrastructure dans son ensemble : réseau, systèmes, sécurité, services et automatisation.</p></div>
          <aside className="info-panel"><p className="panel-label">INFORMATIONS DU PROFIL</p><dl><div><dt>FORMATION</dt><dd>BUT R&T · 3E ANNÉE</dd></div><div><dt>PARCOURS</dt><dd>CYBERSÉCURITÉ</dd></div><div><dt>LOCALISATION</dt><dd>ÎLE-DE-FRANCE</dd></div><div><dt>OBJECTIF</dt><dd>STAGE 16 SEMAINES · FÉVRIER 2027</dd></div></dl></aside>
        </section>

        <section className="section" id="competences">
          <SectionLabel index="02" title="COMPÉTENCES TECHNIQUES" />
          <div className="section-heading-row"><h2>COMPÉTENCES <em>TECHNIQUES</em></h2><p>Technologies et méthodes mises en pratique au cours de ma formation, de mes projets et de mon expérience professionnelle.</p></div>
          <div className="skill-grid">{skillGroups.map((group, index) => <article className="skill-card" key={group.id}><div className="skill-card__head"><span>0{index + 1}</span><i aria-hidden="true" /></div><h3>{group.label}</h3><div className="tag-row">{group.skills.map((skill) => <span className="tech-tag" key={skill}>{skill}</span>)}</div></article>)}</div>
        </section>

        <section className="section projects-section" id="projets">
          <SectionLabel index="03" title="RÉSEAU DE PROJETS" />
          <div className="section-heading-row"><h2>ÉTUDES <em>DE CAS</em></h2><p>Quatre études de cas principales. Parcourez les projets et ouvrez une étude de cas pour consulter ses informations techniques.</p></div>
          <div className="project-network" data-active={activeProject ?? 'idle'}>
            <div className="project-network__telemetry" aria-hidden="true"><span>PROJET // {activeProjectData ? activeProjectData.id.toUpperCase().replace('-', '_') : 'SÉLECTION'}</span><strong>{activeProjectData?.title ?? 'Réseau de projets'}</strong><small>{activeProjectData ? activeProjectData.domains.join(' · ') : 'Sélectionnez un projet pour afficher ses domaines techniques'}</small></div>
            <div className="project-grid">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.id} active={activeProject === project.id} onActivate={setActiveProject} onDeactivate={() => setActiveProject(null)} />)}</div>
          </div>
        </section>

        <section className="section" id="experience"><SectionLabel index="04" title="EXPÉRIENCE" /><div className="experience-header"><div><p className="company">IA COMPANY</p><h2>Stage Développeur <em>& Sécurité</em></h2></div><span>JUIN — AOÛT 2026</span></div><p className="experience-intro">Huit semaines mêlant prototypage logiciel, analyse de sécurité, étude de solutions et développement mobile, dans un contexte professionnel où la confidentialité fait partie des exigences.</p><div className="experience-grid"><article><span>01</span><h3>PYTHON / FLASK</h3><p>Prototypage de fonctionnalités à partir de données simulées.</p></article><article><span>02</span><h3>SÉCURITÉ</h3><p>Analyse des risques, conception et prototypage de mesures de sécurité.</p></article><article><span>03</span><h3>MOBILE</h3><p>Développement avec React Native, TypeScript, Expo et Git/GitHub.</p></article><article><span>04</span><h3>MESSAGERIE</h3><p>Étude de migration d’une messagerie professionnelle et comparaison de solutions.</p></article></div><div className="experience-actions"><a className="button button--primary" href="/experience/stage-ia-company">DÉCOUVRIR MON STAGE →</a></div></section>

        <section className="section" id="parcours" aria-labelledby="parcours-title"><SectionLabel index="05" title="PARCOURS" /><h2 id="parcours-title" style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>Parcours</h2><div className="timeline"><article><span className="timeline__node" aria-hidden="true" /><time>2024</time><h3>BAC GÉNÉRAL</h3><p>Mention Bien · Maths · NSI · Maths expertes</p></article><article><span className="timeline__node" aria-hidden="true" /><time>2024</time><h3>BUT R&T</h3><p>IUT de Villetaneuse · Université Sorbonne Paris Nord</p></article><article><span className="timeline__node" aria-hidden="true" /><time>2025</time><h3>CYBERSÉCURITÉ</h3><p>Début du parcours de spécialisation</p></article><article className="timeline__next"><span className="timeline__node" aria-hidden="true" /><time>2027</time><h3>PROCHAINE ÉTAPE</h3><p>Stage de 16 semaines · à partir de février</p></article></div></section>

        <section className="section contact-section" id="contact"><SectionLabel index="06" title="CONTACT" /><p className="contact-kicker">UN PROJET, UNE OPPORTUNITÉ, UNE CONNEXION ?</p><h2>Échangeons<span>.</span></h2><div className="contact-actions"><a className="button button--primary" href="mailto:rggrandville@gmail.com">ME CONTACTER →</a><div><a href="https://linkedin.com/in/rego-grandville" target="_blank" rel="noreferrer" aria-label="Voir mon profil LinkedIn dans un nouvel onglet">LINKEDIN ↗</a><a href="https://github.com/regobothgrandville" target="_blank" rel="noreferrer" aria-label="Voir mon profil GitHub dans un nouvel onglet">GITHUB ↗</a><a href={cvHref} target="_blank" rel="noreferrer" aria-label="Ouvrir mon CV PDF dans un nouvel onglet">CV ↗</a></div></div><div className="contact-status"><span aria-hidden="true" /> DISPONIBLE POUR UN STAGE DE 16 SEMAINES · À PARTIR DE FÉVRIER 2027</div></section>
      </main>
      <footer><a className="brand" href="#top" onClick={(event) => scrollWithoutHash(event, '#top')} aria-label="Retour en haut">RG<span>.</span></a><span>RÉSEAUX · SYSTÈMES · CYBERSÉCURITÉ</span><span>PORTFOLIO // EN LIGNE</span></footer>
    </div>
  )
}

export default App
