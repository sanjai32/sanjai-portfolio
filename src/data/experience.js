import { joinedLabel, tenure } from './tenure'

/** `period` and the experience highlight update themselves — see tenure.js. */

export const experience = [
  {
    role: 'Junior Software Developer',
    company: 'RediSolve Software Private Limited',
    period: `${joinedLabel} – Present · ${tenure.exact}`,
    current: true,
    intro:
      'Working across the full stack on applications that are in real, day-to-day production use — a face-verified IT asset system, an assessment platform, a multi-tenant court case automation platform and a document-processing platform.',
    responsibilities: [
      { label: 'Full-stack development', text: 'Building applications end to end, from API design through to the interface.' },
      { label: 'Django backend development', text: 'REST APIs, authentication, role-based access and business logic.' },
      { label: 'FastAPI development', text: 'Async APIs for asset handovers, file uploads and long-running document jobs.' },
      { label: 'React frontend development', text: 'Asset management, assessment interfaces and role-specific court case dashboards.' },
      { label: 'Flutter application development', text: 'Mobile client for the document-processing platform.' },
      { label: 'AI integration', text: 'Face verification for asset handovers, and a locally hosted model for answer validation.' },
      { label: 'Automation', text: 'Selenium flows that navigate official court portals unattended, on a schedule.' },
      { label: 'OCR', text: 'PaddleOCR, EasyOCR and Tesseract across extraction and document pipelines.' },
      { label: 'PDF processing', text: 'Routing document operations across specialised PDF engines.' },
      { label: 'Production application development', text: 'Building and maintaining systems in day-to-day production use.' },
    ],
    stack: [
      'Python',
      'Django',
      'DRF',
      'FastAPI',
      'React',
      'Flutter',
      'Selenium',
      'OCR',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Linux',
      'Git',
    ],
  },
]

export const highlights = [
  { value: tenure.short, label: 'Professional development experience', tone: 'cyan' },
  { value: '4', label: 'Applications in real use', tone: 'blue' },
  { value: 'Full Stack', label: 'Backend + frontend + mobile', tone: 'violet' },
  { value: 'AI + Automation', label: 'Real-world AI and automation workflows', tone: 'magenta' },
]

export const journey = [
  {
    step: '01',
    title: 'Full-Stack Development',
    text: 'Started with Django and React — APIs on one side, interfaces on the other, and the contract between them.',
    tone: 'cyan',
  },
  {
    step: '02',
    title: 'Assessment Platform',
    text: 'Built into a live platform: role-based flows, two assessment modes, real HR users.',
    tone: 'cyan',
  },
  {
    step: '03',
    title: 'AI Integration',
    text: 'Wired a locally hosted DeepSeek 32B model into answer validation, and a trained monitoring model into proctoring.',
    tone: 'blue',
  },
  {
    step: '04',
    title: 'PDF & Document Engineering',
    text: 'FastAPI + Flutter platform routing document work across a dozen specialised engines.',
    tone: 'violet',
  },
  {
    step: '05',
    title: 'Court Automation Platform',
    text: 'A multi-tenant platform automating four High Court portals, with OCR clearing the CAPTCHA steps.',
    tone: 'violet',
  },
  {
    step: '06',
    title: 'Face-Verified Asset System',
    text: 'Built an IT asset system on my own, end to end, with face-scan handovers, HR sync and ML insights.',
    tone: 'magenta',
  },
  {
    step: '07',
    title: 'Machine Learning Exploration',
    text: 'Now working outward from applied AI integration into the ML and deep-learning fundamentals underneath it.',
    tone: 'magenta',
  },
]

export const buildProcess = [
  {
    step: '01',
    title: 'Understand',
    text: 'Start with the business problem and the workflow people actually follow today — not the feature list.',
  },
  {
    step: '02',
    title: 'Design',
    text: 'Break it into backend, frontend, data and integration layers, and decide where each responsibility lives.',
  },
  {
    step: '03',
    title: 'Build',
    text: 'Implement with the technology that fits the job — the right PDF engine, the right automation approach.',
  },
  {
    step: '04',
    title: 'Test',
    text: 'Validate against real workflows and the edge cases that only show up with real documents and real sites.',
  },
  {
    step: '05',
    title: 'Improve',
    text: 'Tighten performance, reliability and usability once the system is in front of the people using it.',
  },
]

export const learning = [
  { name: 'Machine Learning', text: 'Working through the fundamentals — models, training, evaluation.' },
  { name: 'Deep Learning', text: 'Neural network architectures and how they are trained in practice.' },
  { name: 'Computer Vision', text: 'Building on the image-processing and OCR work already in my projects.' },
  { name: 'AI Engineering', text: 'Designing systems around models rather than just calling them.' },
  { name: 'LLM Applications', text: 'Extending the local-model integration work from the assessment platform.' },
  { name: 'AI-powered Automation', text: 'Combining automation workflows with model-driven decisions.' },
]
