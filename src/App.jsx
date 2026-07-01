import './App.css'

const technologies = [
  'Java',
  'Spring Boot',
  'JavaScript',
  'MySQL',
  'AWS',
  'Railway',
  'Programación Orientada a Objetos',
  'Estructuras de Datos',
  'Algoritmia',
]

const projects = [
  {
    name: 'UPsitos Market',
    problem:
      'Los estudiantes utilizan grupos de WhatsApp para comprar y vender productos universitarios, lo que genera saturación de mensajes y dificulta la organización y comunicación.',
    solution:
      'Desarrollar un marketplace universitario para mejorar la logística, centralizar publicaciones y facilitar la comunicación entre estudiantes.',
    tech: ['Java', 'Javalin'],
    role: 'Backend Developer',
    description:
      'Diseño de lógica del sistema, estructura backend y gestión de información.',
    repos: [
      {
        label: 'Repositorio backend',
        url: 'https://github.com/RicardoImanolRuizCastillo251244/UPsitos-Market-backend.git',
      },
      {
        label: 'Repositorio frontend',
        url: 'https://github.com/RicardoImanolRuizCastillo251244/FrontEnd-UPsitosMarket.git',
      },
    ],
  },
  {
    name: 'ITSupport Web',
    problem: 'Administración y seguimiento de tickets de soporte técnico.',
    solution:
      'Desarrollar un sistema web para registrar, organizar y administrar solicitudes de soporte técnico.',
    tech: ['Java', 'Spring Boot'],
    role: 'Backend Developer',
    description: 'Desarrollo de APIs y lógica de negocio.',
    repos: [
      {
        label: 'Repositorio',
        url: 'https://github.com/sofii251243/ITSupportWeb.git',
      },
    ],
  },
]

const skills = [
  { title: 'Lenguajes', items: ['Java', 'C++', 'JavaScript'] },
  { title: 'Frameworks', items: ['Spring Boot', 'Javalin'] },
  { title: 'Bases de datos', items: ['MySQL'] },
  { title: 'Herramientas', items: ['AWS', 'Railway', 'Git'] },
  { title: 'Conocimientos', items: ['POO', 'Estructuras de Datos', 'Algoritmia', 'Desarrollo Backend', 'Diseño de APIs'] },
]

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#home" className="text-lg font-semibold tracking-[0.3em] text-cyan-300 uppercase">
          Sofía Pérez
        </a>
        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#proyectos" className="transition hover:text-cyan-300">
            Proyectos
          </a>
          <a href="#sobre-mi" className="transition hover:text-cyan-300">
            Sobre mí
          </a>
          <a href="#contacto" className="transition hover:text-cyan-300">
            Contacto
          </a>
        </nav>
      </header>

      <main id="home" className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-16 lg:px-8">
        <section className="grid items-center gap-8 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              Backend Developer • Estudiante de TIID
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Pérez Aquino Guadalupe Sofía
              </h1>
              <p className="text-xl text-slate-300 sm:text-2xl">
                Estudiante de Licenciatura en Ingeniería en Tecnologías de la Información e Innovación Digital
              </p>
              <p className="max-w-2xl text-lg leading-8 text-slate-400">
                Apasionada por el desarrollo backend y la construcción de soluciones eficientes. Disfruto diseñar sistemas, trabajar con bases de datos y resolver problemas mediante algoritmos y estructuras de datos.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#proyectos" className="btn-primary">
                Ver proyectos
              </a>
              <a href="#contacto" className="btn-secondary">
                Contacto
              </a>
              <a href="https://github.com/PerezAquino251243" target="_blank" rel="noreferrer" className="btn-secondary">
                GitHub
              </a>
              <a href="/cv.txt" download className="btn-secondary">
                Descargar CV
              </a>
            </div>
          </div>

          <div className="terminal-card">
            <div className="terminal-header">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                backend@dev
              </span>
            </div>
            <div className="space-y-3 p-5 text-sm text-slate-300">
              <div className="text-cyan-300">$ ./build-api --mode=production</div>
              <div className="pl-3 text-slate-400">Compilando módulos...</div>
              <div className="pl-3 text-slate-400">Conectando base de datos...</div>
              <div className="pl-3 text-emerald-300">✓ API lista para deployment</div>
              <div className="mt-4 rounded-lg border border-cyan-500/20 bg-slate-950/70 p-3">
                <p className="text-xs uppercase tracking-[0.4em] text-cyan-400">Arquitectura</p>
                <p className="mt-2 text-sm text-slate-300">
                  Java • Spring Boot • MySQL • AWS • Railway
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {technologies.map((tech) => (
            <div key={tech} className="card-hover rounded-2xl border border-slate-800 bg-slate-900/70 p-6 text-center shadow-lg shadow-slate-950/30">
              <div className="mb-3 text-3xl text-cyan-400">⌘</div>
              <h3 className="text-lg font-semibold text-white">{tech}</h3>
            </div>
          ))}
        </section>

        <section id="sobre-mi" className="grid gap-6 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Sobre mí</p>
            <h2 className="text-3xl font-semibold text-white">Construyo lógica, arquitectura y soluciones backend</h2>
          </div>
          <div className="space-y-4 text-lg leading-8 text-slate-400">
            <p>
              Actualmente curso el quinto cuatrimestre de Ingeniería en Tecnologías de la Información e Innovación Digital. Tengo una fuerte orientación hacia el desarrollo backend y disfruto especialmente trabajar con lógica de programación, algoritmos, programación orientada a objetos y estructuras de datos.
            </p>
            <p>
              Me considero una persona persistente y comprometida con el aprendizaje continuo. Los proyectos que más me motivan son aquellos que implican resolver problemas reales mediante arquitectura backend, bases de datos y diseño de sistemas.
            </p>
          </div>
        </section>

        <section id="proyectos" className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30 lg:p-10">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Proyectos destacados</p>
              <h2 className="text-3xl font-semibold text-white">Aplicaciones con enfoque backend y escalabilidad</h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.name} className="card-hover rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                  <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
                    {project.role}
                  </span>
                </div>
                <p className="mb-3 text-sm uppercase tracking-[0.3em] text-slate-500">Problema</p>
                <p className="mb-4 text-slate-400">{project.problem}</p>
                <p className="mb-3 text-sm uppercase tracking-[0.3em] text-slate-500">Solución</p>
                <p className="mb-4 text-slate-400">{project.solution}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span key={item} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-sm text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="text-slate-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.repos.map((repo) => (
                    <a key={repo.label} href={repo.url} target="_blank" rel="noreferrer" className="text-sm text-cyan-300 transition hover:text-cyan-200">
                      {repo.label}
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Experiencia</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Experiencia académica y desarrollo de proyectos</h2>
            <ul className="mt-6 space-y-3 text-slate-400">
              <li>• Desarrollo backend de aplicaciones web</li>
              <li>• Diseño de APIs</li>
              <li>• Implementación de lógica de negocio</li>
              <li>• Trabajo con bases de datos</li>
              <li>• Resolución de problemas mediante algoritmos</li>
              <li>• Programación orientada a objetos</li>
            </ul>
          </div>

          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Habilidades técnicas</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {skills.map((group) => (
                <div key={group.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                  <h3 className="font-semibold text-white">{group.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-sm text-slate-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30 lg:grid-cols-[1fr_0.9fr] lg:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">GitHub</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Estadísticas y repositorios destacados</h2>
            <p className="mt-4 text-lg leading-8 text-slate-400">
              Mi trabajo se enfoca en crear soluciones backend claras, mantenibles y alineadas con problemas reales.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <p className="text-3xl font-semibold text-white">12+</p>
              <p className="mt-2 text-slate-400">Proyectos y ejercicios desarrollados</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <p className="text-3xl font-semibold text-white">100%</p>
              <p className="mt-2 text-slate-400">Orientación a backend y arquitectura</p>
            </div>
          </div>
        </section>

        <section id="contacto" className="grid gap-6 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-xl shadow-slate-950/30 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Contacto</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Hablemos de backend, tecnología y oportunidades</h2>
            <div className="mt-6 space-y-3 text-slate-400">
              <p>Correo: <a href="mailto:251243@ids.upchiapas.edu.mx" className="text-cyan-300 transition hover:text-cyan-200">251243@ids.upchiapas.edu.mx</a></p>
              <p>GitHub: <a href="https://github.com/PerezAquino251243" target="_blank" rel="noreferrer" className="text-cyan-300 transition hover:text-cyan-200">PerezAquino251243</a></p>
            </div>
          </div>
          <form className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5" onSubmit={(event) => event.preventDefault()}>
            <div>
              <label className="mb-2 block text-sm text-slate-300">Nombre</label>
              <input className="input-field" placeholder="Tu nombre" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">Correo</label>
              <input className="input-field" type="email" placeholder="tu@correo.com" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-300">Mensaje</label>
              <textarea className="input-field min-h-28 resize-none" placeholder="Cuéntame sobre la oportunidad o proyecto." />
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              Enviar mensaje
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}

export default App
