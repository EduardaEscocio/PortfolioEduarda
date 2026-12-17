"use client"

import { useMemo, useState } from "react"
import { ArrowDown, ArrowUpRight, Check, Menu, Palette, Sparkles, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type Project = {
  name: string
  tags: string[]
  category: string
  description: string
  detail: string
  visual: string
  mark: string
  image?: string
  link: string
  label: string
  secondaryLink?: string
  secondaryLabel?: string
  extraLinks?: { href: string; label: string }[]
}

const projects: Project[] = [
  {
    name: "Talkeazy",
    tags: ["App", "Mobile", "UI/UX"],
    category: "App / Mobile",
    description:
      "Aplicativo mobile de idiomas projetado com foco em usabilidade, fluxo intuitivo e retenção de usuários.",
    detail:
      "Uma experiência de aprendizagem pensada para tornar a prática de idiomas mais leve e consistente. O projeto explora uma jornada simples, estímulos de progresso e uma interface que ajuda a transformar pequenos momentos em hábito.",
    visual: "talk",
    mark: "talk\neazy",
    link: "https://canva.link/businesscasetalkeazy",
    label: "Ver case",
  },
  {
    name: "Meninas Digitais do Vale",
    tags: ["Site", "UI/UX"],
    category: "Site",
    description: 
      "Website institucional para o projeto de extensão universitária, conectando eventos, mentorias e comunidade.",
    detail:
      "Um espaço digital acolhedor para apresentar as iniciativas do projeto e aproximar meninas da tecnologia. A arquitetura organiza eventos, mentorias e conteúdos para que cada pessoa encontre seu próximo passo.",
    visual: "girls",
    image: "/mdv.png",
    mark: "MENINAS\nDIGITAIS",
    link: "https://meninasdigitaisdovale.com.br/",
    label: "Abrir projeto",
  },
  {
    name: "SESCOMP",
    tags: ["Site", "UI/UX"],
    category: "Site",
    description:
      "Site oficial da semana acadêmica de tecnologia, desenhado para facilitar a consulta da programação e inscrições.",
    detail:
      "Uma interface para a semana acadêmica que centraliza programação, palestrantes e inscrições. O visual combina energia universitária com navegação objetiva para acompanhar a agenda sem perder nenhum momento.",
    visual: "sescomp",
    image: "/sescomp.png",
    mark: "SESCOMP\n2025",
    link: "https://sescomp.com.br/2025/",
    label: "Abrir projeto",
  },
  {
    name: "AdotaEu",
    tags: ["Site", "Estudo"],
    category: "Redesign",
    description:
      "Site conceitual voltado para adoção de animais, priorizando navegação acessível e jornada clara de adoção.",
    detail:
      "Um estudo conceitual sobre como aproximar pessoas e animais que precisam de um lar. A experiência prioriza descoberta, informação clara e uma jornada de adoção acolhedora e acessível.",
    visual: "adota",
    mark: "adota\nEU",
    link: "https://dragon-digest-04224260.figma.site",
    label: "Protótipo vivo",
  },
  {
    name: "Champangnetré",
    tags: ["Site", "Comercial"],
    category: "Site",
    description:
      "Site comercial fictício desenvolvido para explorar direção visual refinada, grid editorial e responsividade.",
    detail:
      "Exploração de direção de arte para uma marca fictícia de champagne. Tipografia expressiva, composição editorial e uma experiência responsiva dão forma a uma presença digital sofisticada.",
    visual: "champ",
    image: "/champ.png",
    mark: "CHAMPAGNETRÉ\nMAISON · 1987",
    link: "https://pitch-mosaic-16554680.figma.site",
    label: "Protótipo vivo",
  },
  {
    name: "@monere.pec",
    tags: ["Marketing Instagram"],
    category: "Marketing Instagram",
    description:
      "Criação visual e estratégia de conteúdo para posicionamento de marca no Instagram.",
    detail:
      "Conteúdo visual e estratégia de comunicação para fortalecer a presença da Monere nas redes. A linguagem combina proximidade, consistência e clareza para conversar com sua comunidade.",
    visual: "monere",
    image: "/monere.png",
    mark: "monere\npec",
    link: "https://www.instagram.com/monere.pec/",
    label: "Ver no Instagram",
  },
  {
    name: "@meuamigoperro",
    tags: ["Marketing Instagram"],
    category: "Marketing Instagram",
    description:
      "Campanhas visuais e identidade de posts para o projeto de bem-estar animal 'Ajude um perrito'.",
    detail:
      "Campanhas e identidade de posts para promover bem-estar animal e incentivar o cuidado. Uma comunicação calorosa que aproxima a causa de quem pode fazer a diferença.",
    visual: "perro",
    mark: "ajude um\nperrito",
    link: "https://www.instagram.com/meuamigoperro/",
    label: "Ver no Instagram",
    secondaryLink: "https://canva.link/diretrizes-da-marca-meu-amigo-perro",
    secondaryLabel: "Manual de marca",
  },
  {
    name: "Redesign PicPay",
    tags: ["Em andamento", "Redesign", "UI/UX"],
    category: "Redesign",
    description:
      "Estudo de redesign do aplicativo PicPay com foco em clareza visual, hierarquia de informações e experiência mais intuitiva.",
    detail:
      "Proposta de redesign para o aplicativo PicPay voltada a simplificar fluxos do dia a dia, aprimorar a hierarquia visual e tornar a navegação entre pagamentos, carteira e serviços mais limpa e acessível.",
    visual: "picpay",
    image: "/picpay.jpg",
    mark: "PicPay\nRedesign",
    link: "https://drive.google.com/file/d/18u2dvpyWY9rL_4xyktq_OvFUYzpBdBIW/view?usp=sharing",
    label: "Ver case de estudo",
  },
  {
    name: "HiMovie",
    tags: ["Site", "UI/UX"],
    category: "Site",
    description:
      "Aplicação web de gerenciamento de catálogo de filmes (CRUD) com busca, filtros, paginação e modais interativos.",
    detail:
      "Sistema completo de gestão de filmes desenvolvido em HTML, CSS e JavaScript. Conta com tela de login, listagem com filtros e ordenação, modais de criação e edição com validações, exclusão segura, notificações (toasts) e tratamento de diferentes estados de interface.",
    visual: "himovie",
    mark: "HiMovie",
    link: "https://himovie-one.vercel.app/",
    label: "Abrir projeto",
    secondaryLink:
      "https://drive.google.com/file/d/152tGFnRf7-AujBBCkEN0oIAhnvB40YQQ/view?usp=sharing",
    secondaryLabel: "Ver case de estudo",
    extraLinks: [
      {
        href: "https://github.com/EduardaEscocio/HiMovie",
        label: "Ver no GitHub",
      },
    ],
  },
]

const filters = ["Todos", "Site", "App / Mobile", "Redesign", "Marketing Instagram", "Em Andamento"]

const tagStyle: Record<string, string> = {
  Site: "bg-violet-50 text-violet-700",
  App: "bg-blue-50 text-blue-700",
  Mobile: "bg-blue-50 text-blue-700",
  "UI/UX": "bg-zinc-100 text-zinc-700",
  Redesign: "bg-emerald-50 text-emerald-700",
  Estudo: "bg-emerald-50 text-emerald-700",
  Comercial: "bg-amber-50 text-amber-700",
  "Marketing Instagram": "bg-pink-50 text-pink-700",
}

const visualSymbols: Record<string, string> = {
  talk: "✳",
  girls: "✴",
  sescomp: "◌",
  adota: "♡",
  champ: "✳",
  monere: "✦",
  oraculos: "◎",
  perro: "♡",
  picpay: "✦",
  himovie: "✦",
}

function ProjectArtwork({ project, large = false }: { project: Project; large?: boolean }) {
  if (project.image) {
    return (
      <div className={`project-art ${large ? "art-large" : ""}`}>
        <img
          src={project.image}
          alt={`Capa do projeto ${project.name}`}
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  const projectIndex = String(projects.indexOf(project) + 1).padStart(2, "0")

  return (
    <div
      className={`project-art art-${project.visual} ${large ? "art-large" : ""}`}
      aria-label={`Capa visual do projeto ${project.name}`}
      role="img"
    >
      <div className="art-grain" />

      <div className="art-topline">
        <span>PORTFÓLIO · 2025</span>
        <span>PROJETO {projectIndex}</span>
      </div>

      <div className="art-center">
        <span className="art-symbol">{visualSymbols[project.visual] ?? "♡"}</span>
        <p>{project.mark}</p>
        {project.visual === "talk" && (
          <div className="talk-orbit">
            <span>hola</span>
            <span>hello</span>
            <span>oi!</span>
          </div>
        )}
      </div>

      <div className="art-bottom">
        <span>ESTRATÉGIA · DESIGN · EXPERIÊNCIA</span>
        <ArrowUpRight />
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project
  onSelect: (project: Project) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="project-card group text-left"
      aria-label={`Ver detalhes de ${project.name}`}
    >
      <div className="project-image">
        <ProjectArtwork project={project} />
      </div>

      <div className="project-copy">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              className={`border-0 px-2.5 py-1 text-[10px] font-medium ${
                tagStyle[tag] ?? "bg-violet-50 text-violet-700"
              }`}
            >
              {tag}
            </Badge>
          ))}
        </div>

        <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.04em] text-[#201b27] transition-colors group-hover:text-[#7540ac]">
          {project.name}
        </h3>

        <p className="mt-2 line-clamp-2 min-h-10 text-[13px] leading-5 text-[#68636f]">
          {project.description}
        </p>

        <span className="mt-auto flex items-center gap-2 pt-5 text-xs font-semibold text-[#59436f]">
          Ver detalhes
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  )
}

export function Portfolio() {
  const [filter, setFilter] = useState("Todos")
  const [selected, setSelected] = useState<Project | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const visibleProjects = useMemo(
    () =>
      filter === "Todos"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter]
  )

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("dudaescocio@gmail.com")
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = "mailto:dudaescocio@gmail.com"
    }
  }

  return (
    <>
      <header className="site-nav">
        <nav className="nav-inner" aria-label="Navegação principal">
          <a className="brand" href="#inicio">
            <span>Eduarda Escócio</span>
          </a>

          <div className="desktop-links">
            <a href="#sobre">Sobre</a>
            <a href="#experiencia">Experiência</a>
            <a href="#projetos">Projetos</a>
            <a className="nav-contact" href="#contato">
              Contato <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="mobile-links">
            <a onClick={() => setMenuOpen(false)} href="#sobre">
              Sobre
            </a>
            <a onClick={() => setMenuOpen(false)} href="#experiencia">
              Experiência
            </a>
            <a onClick={() => setMenuOpen(false)} href="#projetos">
              Projetos
            </a>
            <a onClick={() => setMenuOpen(false)} href="#contato">
              Contato
            </a>
          </div>
        )}
      </header>

      <main id="inicio">
        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <div className="tool-row" aria-label="Ferramentas">
              <span className="tool-chip">
                <Palette className="size-3.5" /> Figma
              </span>
              <span className="tool-chip">
                <span className="canva-icon">C</span> Canva
              </span>
              <span className="tool-chip">
                <span className="clickup-icon">⌁</span> ClickUp
              </span>
              <span className="tool-chip">
                <span className="notion-icon">N</span> Notion
              </span>
            </div>

            <p className="hero-kicker">
              UI/UX Designer <i>·</i> Software Engineering <i>·</i> Agile Methodologies
            </p>

            <h1>
              <em>Olá,</em> eu sou a<br className="mobile-break" />{" "}
              <span>Eduarda!</span>
            </h1>

            <p className="hero-description">
              Se você pode imaginar uma atividade criativa, eu provavelmente já fiz. Dentre
              “um milhão de hobbies”, o Design Centrado no Usuário (UCD) virou meu foco
              principal e, felizmente, meu trabalho. Minha paixão é resolver problemas.
            </p>

            <div className="hero-actions">
              <a href="#contato" className="primary-button hero-link">
                Entre em contato <ArrowUpRight className="size-4" />
              </a>
              <a href="#experiencia" className="resume-button hero-link">
                Meu currículo <ArrowDown className="size-4" />
              </a>
            </div>

            <a href="#sobre" className="scroll-cue" aria-label="Rolar para a seção Sobre">
              <span /> role para conhecer
            </a>
          </div>

          <Sparkles className="hero-decoration hero-decoration-left" aria-hidden="true" />
          <Sparkles className="hero-decoration hero-decoration-right" aria-hidden="true" />
        </section>

        {/* SOBRE */}
        <section id="sobre" className="about-section">
          <div className="about-wrap">
            <div className="portrait-frame">
              <div className="portrait-sun" />
              <div className="portrait-inner">
                <img
                  src="/eduarda.jpg"
                  alt="Eduarda"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="portrait-caption">Madu · Limoeiro do Norte, CE</div>
              <span className="portrait-star">✳</span>
              <span className="portrait-note">curiosa por natureza</span>
            </div>

            <div className="about-copy">
              <p className="section-eyebrow light-eyebrow">UM POUCO SOBRE MIM</p>
              <h2>
                Sobre Eduarda
                <br />
                <em>Escócio</em>
              </h2>
              <p>
                Oi! Eu sou a Eduarda (Madu), e a minha paixão é resolver problemas. Afinal,
                se é para trabalhar, que seja com algo que a gente ama, certo?
              </p>
              <p>
                Para unir a curiosidade humana com a execução técnica, estou me formando em
                Engenharia de Software pela Universidade Federal do Ceará (UFC). Meu
                background é intencionalmente multidisciplinar, e meus estudos se concentram
                em:
              </p>

              <div className="study-tags">
                {[
                  "Experiência do Usuário (UX)",
                  "Interação Humano-Computador (IHC)",
                  "Design Thinking",
                  "Psicologia do Usuário",
                  "Design de Produto",
                  "Desenvolvimento Web",
                ].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <p className="about-last">
                O que realmente me move é entender como e por que os humanos pensam. Uso
                essa curiosidade e todos esses estudos para construir soluções que não
                apenas funcionam, mas que fazem sentido e tornam a vida de quem usa mais
                fácil.
              </p>
            </div>
          </div>
        </section>

        {/* EXPERIÊNCIA E SKILLS */}
        <section id="experiencia" className="career-section section-shell">
          <div className="section-heading">
            <p className="section-eyebrow">TRAJETÓRIA</p>
            <h2>
              Aprendendo, criando
              <br />
              e evoluindo.
            </h2>
            <p>Uma jornada entre tecnologia, pessoas e boas ideias.</p>
          </div>

          <div className="career-grid">
            <div className="career-panel">
              <div className="panel-title">
                <span className="panel-icon">01</span>
                <h3>Educação</h3>
              </div>

              <div className="education-item">
                <span className="timeline-dot" />
                <p className="item-date">2024 — momento</p>
                <h4>Universidade Federal do Ceará</h4>
                <p>Bacharelado em Engenharia de Software</p>
                <span className="item-meta">UFC · Russas - CE</span>
              </div>

              <div className="career-divider" />

              <div className="panel-title experience-title">
                <span className="panel-icon">02</span>
                <h3>Experiência</h3>
              </div>

              <div className="experience-list">
                <article className="experience-item">
                  <span className="timeline-dot active-dot" />
                  <p className="item-date">Out 2026 — momento</p>
                  <h4>Monere</h4>
                  <p>Estágio em UI/UX Designer e Marketing de Redes Sociais</p>
                </article>

                <article className="experience-item">
                  <span className="timeline-dot" />
                  <p className="item-date">2025</p>
                  <h4>Oráculos IA</h4>
                  <p>Estágio em UI/UX Designer e Gestão de Projetos</p>
                </article>

                <article className="experience-item">
                  <span className="timeline-dot" />
                  <p className="item-date">Extensão universitária</p>
                  <h4>Meninas Digitais do Vale</h4>
                  <p>UI/UX Designer e Líder de Mentorias</p>
                </article>
              </div>
            </div>

            <div className="skills-panel">
              <div className="panel-title">
                <span className="panel-icon">03</span>
                <h3>O que levo para cada projeto</h3>
              </div>

              <div className="skill-list">
                <article className="skill-item">
                  <span className="skill-number">01</span>
                  <div>
                    <h4>Metodologias Ágeis</h4>
                    <p>
                      Experiência com ferramentas como ClickUp na gestão de equipes,
                      proporcionando rapidez, eficiência e flexibilidade.
                    </p>
                    <div className="skill-line">
                      <span style={{ width: "86%" }} />
                    </div>
                  </div>
                </article>

                <article className="skill-item">
                  <span className="skill-number">02</span>
                  <div>
                    <h4>User Experience</h4>
                    <p>
                      Aplicação de pesquisa e psicologia do usuário para desvendar
                      motivações e criar interfaces intuitivas.
                    </p>
                    <div className="skill-line">
                      <span style={{ width: "94%" }} />
                    </div>
                  </div>
                </article>

                <article className="skill-item">
                  <span className="skill-number">03</span>
                  <div>
                    <h4>Criatividade</h4>
                    <p>
                      Visão multidisciplinar para explorar referências e propor soluções
                      originais em projetos desafiadores.
                    </p>
                    <div className="skill-line">
                      <span style={{ width: "91%" }} />
                    </div>
                  </div>
                </article>
              </div>

              <div className="skill-tools">
                <span>Figma</span>
                <span>Pesquisa</span>
                <span>Prototipação</span>
                <span>Design systems</span>
              </div>
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projetos" className="projects-section">
          <div className="section-shell">
            <div className="projects-heading">
              <div>
                <p className="section-eyebrow">SELEÇÃO DE TRABALHOS</p>
                <h2>
                  Meus <em>Projetos</em>
                </h2>
                <p>Aqui estão alguns dos projetos em que trabalhei. Me dividindo entre minhas duas personalidades, a de Product Designer e a de Social Mídia</p>
              </div>

              <a className="all-projects-note" href="#contato">
                Vamos criar algo juntos? <ArrowUpRight className="size-4" />
              </a>
            </div>

            <div className="filter-row" role="group" aria-label="Filtrar projetos">
              {filters.map((item) => (
                <button
                  key={item}
                  className={`filter-pill ${filter === item ? "active-filter" : ""}`}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {item}
                </button>
              ))}

              <span className="project-count">
                {String(visibleProjects.length).padStart(2, "0")} projetos
              </span>
            </div>

            <div className="project-grid">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  onSelect={setSelected}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CONTATO E FOOTER */}
        <footer id="contato" className="contact-section">
          <div className="contact-inner">
            <p className="section-eyebrow light-eyebrow">VAMOS CONVERSAR?</p>
            <h2>
              Entre em contato e permita que o seu usuário tenha a{" "}
              <em>melhor experiência.</em>
            </h2>

            <div className="contact-actions">
              <a
                className="linkedin-link"
                href="https://www.linkedin.com/in/eduarda-escocio/"
                target="_blank"
                rel="noreferrer"
              >
                Conecte comigo no LinkedIn <ArrowUpRight className="size-4" />
              </a>

              <button className="email-copy" onClick={copyEmail}>
                {copied ? (
                  <>
                    <Check className="size-4" /> E-mail copiado!
                  </>
                ) : (
                  <>
                    dudaescocio@gmail.com <span>Copiar</span>
                  </>
                )}
              </button>
            </div>

            <div className="footer-bottom">
              <a className="brand footer-brand" href="#inicio">
                <span className="brand-mark">E.</span>
                <span>Eduarda Escócio</span>
              </a>
              <span></span>
              <span>© 2026 Eduarda Escócio</span>
            </div>
          </div>
        </footer>
      </main>

      {/* MODAL DE DETALHES DO PROJETO */}
      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="project-dialog">
          <DialogHeader className="sr-only">
            <DialogTitle>{selected?.name}</DialogTitle>
            <DialogDescription>Detalhes do projeto {selected?.name}</DialogDescription>
          </DialogHeader>

          {selected && (
            <>
              <div className="dialog-art">
                <ProjectArtwork project={selected} large />
              </div>

              <div className="dialog-body">
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <Badge
                      key={tag}
                      className={`border-0 px-2.5 py-1 text-[10px] ${
                        tagStyle[tag] ?? "bg-violet-50 text-violet-700"
                      }`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <h2>{selected.name}</h2>
                <p>{selected.detail}</p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noreferrer"
                    className="dialog-link !mt-0 transition-colors hover:bg-[#59358d]"
                  >
                    {selected.label} <ArrowUpRight className="size-4" />
                  </a>

                  {selected.secondaryLink && selected.secondaryLabel && (
                    <a
                      href={selected.secondaryLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#462b75]/25 bg-[#f8f7fc] px-4 py-[11px] text-[11px] font-medium text-[#462b75] transition-colors hover:bg-[#f2eff8]"
                    >
                      {selected.secondaryLabel} <ArrowUpRight className="size-4" />
                    </a>
                  )}

                  {selected.extraLinks?.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#462b75]/25 bg-[#f8f7fc] px-4 py-[11px] text-[11px] font-medium text-[#462b75] transition-colors hover:bg-[#f2eff8]"
                    >
                      {item.label} <ArrowUpRight className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}