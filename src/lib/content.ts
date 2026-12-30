import type { StaticImageData } from 'next/image'
import suaGrana from '@/img/sua-grana.webp'
import daevanion from '@/img/daevanion.webp'
import zapSimples from '@/img/zap-simples.webp'
import annyFarias from '@/img/anny-farias.webp'

export type Lang = 'en' | 'pt'
type T = Record<Lang, string>

export const SITE = 'https://icaroxavier.vercel.app'
/** Optional: set CONTACT_EMAIL in Vercel to show an email address on the page. */
export const EMAIL = process.env.CONTACT_EMAIL
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/icaroxavier/',
  github: 'https://github.com/icaroxavier',
  x: 'https://x.com/icaroxavierdev',
  whatsapp: 'https://wa.me/5585998164001',
}

export const ui = {
  title: {
    en: 'Ícaro Xavier, Senior Software Engineer (Java, Spring, SQL, React)',
    pt: 'Ícaro Xavier, engenheiro de software sênior (Java, Spring, SQL, React)',
  },
  description: {
    en: 'Senior Software Engineer at BMO, building a real-time trading platform with Java, Spring, React and TypeScript. Experience, results and projects.',
    pt: 'Engenheiro de software sênior no BMO, em uma plataforma de trading em tempo real com Java, Spring, React e TypeScript. Experiência e projetos.',
  },
  skip: { en: 'Skip to content', pt: 'Ir para o conteúdo' },
  navLabel: { en: 'Main', pt: 'Principal' },
  navContact: { en: 'Contact', pt: 'Contato' },
  headline: {
    en: 'Ícaro Xavier builds trading software and takes the slow parts out.',
    pt: 'Ícaro Xavier cria software de trading e tira dele o que é lento.',
  },
  intro: {
    en: 'I’m a Senior Software Engineer at BMO with a backend focus. I write the Java and Spring services behind a real-time trading platform for institutional traders, and the React and TypeScript screens they work in.',
    pt: 'Sou engenheiro de software sênior no BMO, com foco em backend. Escrevo os serviços em Java e Spring de uma plataforma de trading em tempo real para traders institucionais, e as telas em React e TypeScript que eles usam.',
  },
  emailMe: { en: 'Email me', pt: 'Enviar e-mail' },
  messageMe: { en: 'Message me on LinkedIn', pt: 'Falar comigo no LinkedIn' },
  seeCode: { en: 'See my GitHub', pt: 'Ver meu GitHub' },
  dogAlt: {
    en: 'A voxel dog working on a laptop at a wooden desk',
    pt: 'Um cachorro em voxel trabalhando em um notebook sobre uma mesa de madeira',
  },
  resultsTitle: { en: 'What got smaller', pt: 'O que diminuiu' },
  resultsIntro: {
    en: 'Four jobs, and what each one had less of afterwards. Each block is 10%, and the outlined ones are gone.',
    pt: 'Quatro empregos, e o que cada um passou a ter de menos. Cada bloco vale 10%, e os contornados saíram.',
  },
  workTitle: { en: 'Experience', pt: 'Experiência' },
  what: { en: 'What I did', pt: 'O que eu fiz' },
  projectsTitle: { en: 'Projects', pt: 'Projetos' },
  visit: { en: 'Visit site', pt: 'Abrir site' },
  code: { en: 'View code', pt: 'Ver código' },
  earlier: { en: 'Where I started', pt: 'Por onde comecei' },
  studyTitle: { en: 'Education', pt: 'Formação' },
  coursesTitle: { en: 'Courses', pt: 'Cursos' },
  languagesTitle: { en: 'Languages', pt: 'Idiomas' },
  offTitle: { en: 'Away from the desk', pt: 'Longe da mesa' },
  off: {
    en: 'You’ll probably find me playing a game, walking my dog, driving somewhere new, or deep in a series to find out how it ends. Unless I’ve just discovered a topic I like, because then I don’t stop until I’ve devoured all of it.',
    pt: 'Você provavelmente vai me encontrar jogando, passeando com meu cachorro, dirigindo para algum lugar novo ou vendo uma série para descobrir como termina. A não ser que eu tenha acabado de achar um assunto de que gosto, porque aí só paro quando devorar tudo.',
  },
  photoAlt: { en: 'Portrait of Ícaro Xavier', pt: 'Retrato de Ícaro Xavier' },
  contactTitle: { en: 'Got something slow? Write to me.', pt: 'Tem algo lento aí? Me escreva.' },
  location: { en: 'São Paulo, Brazil', pt: 'São Paulo, Brasil' },
  notFound: { en: 'This page doesn’t exist.', pt: 'Esta página não existe.' },
} satisfies Record<string, T>

export const results: { gone: number; value: T; where: T }[] = [
  {
    gone: 7,
    value: { en: '~70% fewer regression bugs', pt: '~70% menos bugs de regressão' },
    where: { en: 'BMO, with automated tests', pt: 'BMO, com testes automatizados' },
  },
  {
    gone: 4,
    value: { en: '~40% less UI development effort', pt: '~40% menos esforço para criar telas' },
    where: { en: 'NowCM, with a design system', pt: 'NowCM, com um design system' },
  },
  {
    gone: 9,
    value: { en: 'Up to 90% less onboarding time', pt: 'Até 90% menos tempo de implantação' },
    where: { en: 'Omie, with a data-import module', pt: 'Omie, com importação de dados' },
  },
  {
    gone: 7,
    value: { en: '~70% less map load time and cost', pt: '~70% menos tempo e custo dos mapas' },
    where: { en: 'Certare, with a new backend', pt: 'Certare, com um novo backend' },
  },
]

export type Job = {
  company: string
  role: T
  start: string
  end: string | null
  place: T
  summary: T
  did: Record<Lang, string[]>
  stack: string
}

export const jobs: Job[] = [
  {
    company: 'BMO',
    role: { en: 'Senior Software Engineer', pt: 'Engenheiro de software sênior' },
    start: '2024-11',
    end: null,
    place: { en: 'New York, remote', pt: 'Nova York, remoto' },
    summary: {
      en: 'Real-time trading platform for institutional traders: Java (Spring) services and a React and TypeScript desktop app.',
      pt: 'Plataforma de trading em tempo real para traders institucionais: serviços em Java (Spring) e um app desktop em React e TypeScript.',
    },
    did: {
      en: [
        'Built and extended the Java (Spring) REST APIs that power live trading screens, from data modeling to new endpoints.',
        'Delivered real-time data streaming end to end, from backend services to the trading desktop over WebSocket.',
        'Reduced regression bugs by ~70% with automated tests in Jest and React Testing Library.',
        'Used GitHub Copilot with AI agents, MCP and RAG in daily development to automate tickets, pipelines and tests.',
        'Shipped customizable data tables and real-time style rules with OpenFin and AG Grid.',
        'Led code reviews that caught bugs earlier, kept one coding standard across teams and helped new hires get up to speed.',
        'Maintained a component library shared by 3+ teams.',
      ],
      pt: [
        'Criei e ampliei as APIs REST em Java (Spring) por trás das telas de trading ao vivo, da modelagem dos dados aos novos endpoints.',
        'Entreguei o streaming de dados em tempo real de ponta a ponta, dos serviços de backend ao desktop de trading, via WebSocket.',
        'Reduzi os bugs de regressão em ~70% com testes automatizados em Jest e React Testing Library.',
        'Usei GitHub Copilot com agentes de IA, MCP e RAG no dia a dia para automatizar tickets, pipelines e testes.',
        'Entreguei tabelas personalizáveis e regras de estilo em tempo real com OpenFin e AG Grid.',
        'Conduzi code reviews que pegaram bugs mais cedo, mantiveram um só padrão de código entre os times e ajudaram quem estava chegando.',
        'Mantive uma biblioteca de componentes usada por 3 ou mais times.',
      ],
    },
    stack:
      'Java, Spring, Hibernate, PostgreSQL, JUnit, WebSocket, React, TypeScript, OpenFin, AG Grid, Redux, React Query, Chakra UI, Jest, Jenkins',
  },
  {
    company: 'NowCM',
    role: { en: 'Software Engineer, Full-Stack', pt: 'Engenheiro de software full-stack' },
    start: '2023-04',
    end: '2024-10',
    place: { en: 'Lisbon, remote', pt: 'Lisboa, remoto' },
    summary: {
      en: 'Capital-markets SaaS that automates documents and contracts for European bond issuance.',
      pt: 'SaaS de mercado de capitais que automatiza documentos e contratos de emissão de títulos na Europa.',
    },
    did: {
      en: [
        'Built the .docx viewing and editing pipeline in C#/.NET, processing the document XML on the backend, with a custom rich-text editor in React, so users could read and edit bond issuance documents directly in the platform.',
        'Built the foundations of two core products from scratch: NowAuth, a single login for all the company’s apps, and NowDocs, where users create and manage bond issuance documents.',
        'Created key structures of the dynamic questionnaire engine that generates bond documents and contracts. Each new set of answers creates a new version, and users can compare versions.',
        'Cut UI development effort by ~40% by proposing and building the company-wide design system, adopted by 5 applications.',
      ],
      pt: [
        'Criei o pipeline de visualização e edição de .docx em C#/.NET, processando o XML do documento no backend, com um editor de texto próprio em React, para ler e editar documentos de emissão de títulos direto na plataforma.',
        'Construí do zero a base de dois produtos centrais: o NowAuth, login único para todos os apps da empresa, e o NowDocs, onde se criam e gerenciam documentos de emissão de títulos.',
        'Criei estruturas centrais do motor de questionários dinâmicos que gera documentos e contratos de títulos. Cada novo conjunto de respostas cria uma versão, e dá para comparar as versões.',
        'Reduzi em ~40% o esforço para criar telas ao propor e construir o design system da empresa, adotado por 5 aplicações.',
      ],
    },
    stack: 'C#, .NET, PostgreSQL, Next.js, React, TypeScript, Storybook, Turborepo, styled-components, Jest',
  },
  {
    company: 'Omie',
    role: {
      en: 'Software Engineer, Full-Stack (backend-heavy)',
      pt: 'Engenheiro de software full-stack (mais backend)',
    },
    start: '2022-04',
    end: '2023-03',
    place: { en: 'São Paulo, remote', pt: 'São Paulo, remoto' },
    summary: {
      en: 'Accounting automation SaaS used by ~3,000 accounting firms.',
      pt: 'SaaS de automação contábil usado por ~3.000 escritórios de contabilidade.',
    },
    did: {
      en: [
        'Cut onboarding time for new companies by up to 90% by building a data-import module.',
        'Improved the structure and security of the Java (Spring) REST APIs, with changes that let the team roll back database table merges.',
        'Worked on the legacy modernization from Struts to Spring and Angular.',
        'Debugged and deployed Node.js and Python microservices on AWS (Lambda, ECS, S3, RDS, Secrets Manager).',
        'Wrote Node.js and TypeScript scripts for MySQL migrations and data reformatting.',
        'Proposed and led turning the Angular web app into a white-label Ionic mobile app, building ~90% of its front-end features.',
        'Automated the white-label mobile releases with Codemagic and handled App Store and Play Store publishing.',
      ],
      pt: [
        'Reduzi em até 90% o tempo de implantação de novas empresas ao criar um módulo de importação de dados.',
        'Melhorei a estrutura e a segurança das APIs REST em Java (Spring), com mudanças que permitiram ao time desfazer junções de tabelas no banco.',
        'Trabalhei na modernização do legado, de Struts para Spring e Angular.',
        'Depurei e publiquei microsserviços em Node.js e Python na AWS (Lambda, ECS, S3, RDS, Secrets Manager).',
        'Escrevi scripts em Node.js e TypeScript para migrações de MySQL e reformatação de dados.',
        'Propus e liderei a transformação do app web em Angular em um app mobile white-label em Ionic, criando ~90% das funcionalidades de front-end.',
        'Automatizei as publicações do app white-label com Codemagic e cuidei do envio para a App Store e a Play Store.',
      ],
    },
    stack:
      'Java, Spring, Node.js, Python, AWS, Docker, MySQL, TypeScript, Angular, Ionic, Capacitor, Struts, Codemagic, GitLab',
  },
  {
    company: 'Certare',
    role: { en: 'Software Engineer', pt: 'Engenheiro de software' },
    start: '2021-10',
    end: '2022-03',
    place: { en: 'Fortaleza, remote', pt: 'Fortaleza, remoto' },
    summary: {
      en: 'Geospatial platforms for the UN and the Ceará state traffic department (DETRAN-CE).',
      pt: 'Plataformas geoespaciais para a ONU e o DETRAN-CE.',
    },
    did: {
      en: [
        'Led the migration from Firebase to a Java and Spring backend with PostgreSQL and Redis, cutting map load times and costs by ~70%.',
        'Delivered a UN-commissioned interactive map to classify properties across the state of Minas Gerais.',
        'Built a platform to register and monitor roads, bridges and radars with the Google Maps API.',
        'Linked field photos to map locations, where a trained AI model assessed road and structure quality.',
      ],
      pt: [
        'Liderei a migração do Firebase para um backend em Java e Spring com PostgreSQL e Redis, reduzindo tempo de carregamento e custo dos mapas em ~70%.',
        'Entreguei um mapa interativo encomendado pela ONU para classificar imóveis em todo o estado de Minas Gerais.',
        'Criei uma plataforma para cadastrar e monitorar vias, pontes e radares com a API do Google Maps.',
        'Vinculei fotos de campo a pontos do mapa, onde um modelo de IA treinado avaliava a qualidade de vias e estruturas.',
      ],
    },
    stack: 'Java, Spring, PostgreSQL, Redis, Firebase, Angular, Ionic, TypeScript, Leaflet, Google Maps API, GeoJSON',
  },
  {
    company: 'EMBRAPII',
    role: { en: 'Software Engineer, R&D Program', pt: 'Engenheiro de software, programa de P&D' },
    start: '2021-07',
    end: '2021-09',
    place: { en: 'Fortaleza, remote', pt: 'Fortaleza, remoto' },
    summary: { en: 'Healthcare imaging R&D project.', pt: 'Projeto de P&D em imagens médicas.' },
    did: {
      en: [
        'Built a medical exam viewer that synchronizes 2D images (DICOM) with a 3D model (Unity WebGL).',
        'Set up the project architecture with Next.js, TypeScript, Redux and Redux Saga.',
        'Mentored teammates on React and Next.js.',
      ],
      pt: [
        'Criei um visualizador de exames que sincroniza imagens 2D (DICOM) com um modelo 3D (Unity WebGL).',
        'Montei a arquitetura do projeto com Next.js, TypeScript, Redux e Redux Saga.',
        'Orientei colegas em React e Next.js.',
      ],
    },
    stack: 'Next.js, React, TypeScript, Redux, Redux Saga, WebGL, Unity, DICOM',
  },
  {
    company: 'Furukawa Electric',
    role: { en: 'Software Engineer, Full-Stack', pt: 'Engenheiro de software full-stack' },
    start: '2021-02',
    end: '2021-09',
    place: { en: 'Fortaleza, hybrid', pt: 'Fortaleza, híbrido' },
    summary: {
      en: 'Internal factory systems, from Oracle databases to Java and Groovy APIs and React interfaces.',
      pt: 'Sistemas internos de fábrica, do banco Oracle às APIs em Java e Groovy e às interfaces em React.',
    },
    did: {
      en: [
        'Delivered end-to-end features: REST APIs in Java (Spring) and Groovy/Grails, Oracle entities and queries, and React front ends.',
        'Built an interactive factory-floor map with drag-and-drop machines that calculated distances in real time, so an alert reached the nearest operator.',
        'Made tables with millions of records usable with row virtualization.',
        'Maintained several internal applications running different React versions.',
      ],
      pt: [
        'Entreguei funcionalidades de ponta a ponta: APIs REST em Java (Spring) e Groovy/Grails, entidades e consultas Oracle, e telas em React.',
        'Criei um mapa interativo da fábrica com máquinas de arrastar e soltar que calculava distâncias em tempo real, para o alerta chegar ao operador mais próximo.',
        'Tornei utilizáveis tabelas com milhões de registros usando virtualização de linhas.',
        'Mantive várias aplicações internas em versões diferentes do React.',
      ],
    },
    stack: 'Java, Spring, Groovy, Grails, Oracle Database, React, JavaScript, Redux, Redux Saga',
  },
]

export type Project = {
  name: string
  about: T
  image: StaticImageData
  alt: T
  /** Missing when there is no public site to open. */
  href?: string
  code?: string
}

export const projects: Project[] = [
  {
    name: 'Sua Grana',
    about: {
      en: 'My personal finance product. It shows the twelve months of your year on one screen: what comes in, what goes out and what’s left in December. React and TypeScript, a Node.js API on PostgreSQL, and an iPhone app.',
      pt: 'Meu produto de finanças pessoais. Mostra os doze meses do ano em uma tela só: o que entra, o que sai e o que sobra em dezembro. React e TypeScript, API em Node.js com PostgreSQL e app para iPhone.',
    },
    image: suaGrana,
    alt: {
      en: 'Sua Grana yearly grid with income and expenses by month',
      pt: 'Grade anual do Sua Grana com entradas e saídas por mês',
    },
    href: 'https://suagrana.com',
  },
  {
    name: 'Rota Daevanion',
    about: {
      en: 'A planner for the Aion 2 skill board that finds the cheapest path through the nodes you want.',
      pt: 'Um planner do tabuleiro de habilidades do Aion 2 que acha o caminho mais barato até os pontos que você quer.',
    },
    image: daevanion,
    alt: { en: 'Rota Daevanion planner', pt: 'Planner Rota Daevanion' },
    href: 'https://aion2-daevanion.vercel.app',
    code: 'https://github.com/icaroxavier/aion2-daevanion',
  },
  {
    name: 'Zap Simples',
    about: {
      en: 'A lightweight WhatsApp inbox with an API, so an AI assistant can read and send messages for you. Each account’s data stays in its own PostgreSQL schema. Node.js and Express.',
      pt: 'Uma caixa de entrada leve do WhatsApp com API, para um assistente de IA ler e enviar mensagens por você. Os dados de cada conta ficam em um schema próprio no PostgreSQL. Node.js e Express.',
    },
    image: zapSimples,
    alt: { en: 'Zap Simples inbox with sample conversations', pt: 'Caixa de entrada do Zap Simples com conversas de exemplo' },
    code: 'https://github.com/icaroxavier/zap-simples',
  },
  {
    name: 'Anny Farias',
    about: {
      en: 'A portfolio site for a model in Fortaleza, with a photo book that opens full screen. Next.js and TypeScript.',
      pt: 'Site de portfólio de uma modelo de Fortaleza, com um book de fotos que abre em tela cheia. Next.js e TypeScript.',
    },
    image: annyFarias,
    alt: { en: 'Anny Farias home page with her portrait', pt: 'Página inicial de Anny Farias com o retrato dela' },
    href: 'https://annyfarias-site.vercel.app',
  },
]

export const early: { name: string; href: string; about: T }[] = [
  {
    name: 'Reminder Task Manager',
    href: 'https://github.com/icaroxavier/reminder-task-manager',
    about: {
      en: 'My first React project, a synced drag-and-drop board that got me my first job in tech.',
      pt: 'Meu primeiro projeto em React, um quadro de arrastar e soltar sincronizado que me rendeu o primeiro emprego na área.',
    },
  },
  {
    name: 'teste-omie',
    href: 'https://github.com/icaroxavier/teste-omie',
    about: {
      en: 'The Angular and Spring Boot test that got me hired at Omie.',
      pt: 'O teste em Angular e Spring Boot com que fui aprovado na Omie.',
    },
  },
  {
    name: 'moRANGO',
    href: 'https://github.com/icaroxavier/moRANGO',
    about: {
      en: 'A Flutter recipe finder built with college classmates.',
      pt: 'Um buscador de receitas em Flutter feito com colegas da faculdade.',
    },
  },
  {
    name: 'better-date-functions',
    href: 'https://github.com/icaroxavier/better-date-functions',
    about: { en: 'My first JavaScript library.', pt: 'Minha primeira biblioteca em JavaScript.' },
  },
]

export const education: { school: string; degree: T; years: string }[] = [
  {
    school: 'Georgia Institute of Technology',
    degree: { en: 'Master of Science, Computer Science', pt: 'Mestrado em Ciência da Computação' },
    years: '2026–2027',
  },
  {
    school: 'Unifametro',
    degree: { en: 'Postgraduate degree, Software Engineering', pt: 'Pós-graduação em Engenharia de Software' },
    years: '2025',
  },
  {
    school: 'Instituto Federal do Ceará (IFCE)',
    degree: { en: 'Bachelor’s degree, Computer Engineering', pt: 'Bacharelado em Engenharia de Computação' },
    years: '2020–2024',
  },
]

export const courses: T = {
  en: 'AI-Driven Development (Cod3r), Go, Docker, C#, Java and Angular (Udemy), React, Node.js, Redux and Zustand (Rocketseat), curso.dev.',
  pt: 'Desenvolvimento com IA (Cod3r), Go, Docker, C#, Java e Angular (Udemy), React, Node.js, Redux e Zustand (Rocketseat), curso.dev.',
}

export const languages: T = {
  en: 'Portuguese (native), English (full professional), Spanish (elementary).',
  pt: 'Português (nativo), inglês (profissional completo), espanhol (básico).',
}
