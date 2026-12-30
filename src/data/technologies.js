/**
 * Every technology listed here is one Sanjai has actually used in professional work.
 * `use` describes how it is used — no proficiency scores, no percentages.
 */

export const techCategories = [
  {
    id: 'backend',
    label: 'Backend',
    accent: 'cyan',
    blurb: 'Where most of the systems logic lives.',
    items: [
      {
        name: 'Python',
        use: 'Primary language across backend services, automation scripts, document processing and AI workflows.',
        projects: ['IT Asset System', 'Assessment Platform', 'PDF Platform', 'Court Case Platform'],
      },
      {
        name: 'Django',
        use: 'Building production backend systems, REST APIs, authentication, business logic and data workflows.',
        projects: ['Assessment Platform', 'Court Case Platform'],
      },
      {
        name: 'Django REST Framework',
        use: 'Designing serializers, viewsets and role-aware API endpoints consumed by React frontends.',
        projects: ['Assessment Platform', 'Court Case Platform'],
      },
      {
        name: 'FastAPI',
        use: 'Async APIs behind the asset system and the PDF platform — handovers, file uploads and long-running jobs.',
        projects: ['IT Asset System', 'PDF Platform'],
      },
      {
        name: 'Uvicorn',
        use: 'ASGI server running my FastAPI services.',
        projects: ['IT Asset System', 'PDF Platform'],
      },
      {
        name: 'Pydantic',
        use: 'Request/response validation and typed configuration for FastAPI endpoints.',
        projects: ['IT Asset System', 'PDF Platform'],
      },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    accent: 'blue',
    blurb: 'Interfaces for the systems I build.',
    items: [
      {
        name: 'React',
        use: 'Building the interfaces for the asset system, the assessment platform and the court case dashboard.',
        projects: ['IT Asset System', 'Assessment Platform', 'Court Case Platform'],
      },
      {
        name: 'JavaScript',
        use: 'Application logic, API integration and interactive behaviour on the client.',
        projects: ['IT Asset System', 'Assessment Platform', 'Court Case Platform'],
      },
      { name: 'HTML', use: 'Semantic, accessible markup as the base of every interface I build.', projects: [] },
      { name: 'CSS', use: 'Layout, responsive behaviour and component styling.', projects: [] },
      {
        name: 'Tailwind CSS',
        use: 'Utility-first styling for building consistent UI quickly without fighting a stylesheet.',
        projects: ['IT Asset System'],
      },
      {
        name: 'Zustand',
        use: 'Lightweight client state — auth, workspace context and case filters, without Redux boilerplate.',
        projects: ['Court Case Platform'],
      },
      {
        name: 'Axios',
        use: 'HTTP layer with interceptors for auth tokens and consistent API error handling.',
        projects: ['IT Asset System', 'Court Case Platform'],
      },
      {
        name: 'React Hook Form',
        use: 'Case registration and management forms, kept fast and uncontrolled.',
        projects: ['Court Case Platform'],
      },
      {
        name: 'Zod',
        use: 'Schema validation on form input before it reaches the API.',
        projects: ['Court Case Platform'],
      },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    accent: 'violet',
    blurb: 'The document tools shipped to phones too.',
    items: [
      {
        name: 'Flutter',
        use: 'Mobile client for the PDF platform — file picking, job progress and result handling on device.',
        projects: ['PDF Platform'],
      },
      { name: 'Dart', use: 'Language behind the Flutter mobile application.', projects: ['PDF Platform'] },
    ],
  },
  {
    id: 'ai',
    label: 'AI / ML',
    accent: 'magenta',
    blurb: 'Integrated in production, still actively learning the theory.',
    items: [
      {
        name: 'InsightFace',
        use: 'Face recognition (ArcFace, run on ONNX Runtime) that verifies asset handovers and admin sign-in.',
        projects: ['IT Asset System'],
      },
      {
        name: 'scikit-learn',
        use: 'Isolation Forest to flag unusual activity and Random Forest to score maintenance risk.',
        projects: ['IT Asset System'],
      },
      {
        name: 'DeepSeek 32B',
        use: 'Locally hosted model used to validate candidate answers on the assessment platform.',
        projects: ['Assessment Platform'],
      },
      {
        name: 'Local LLM Hosting',
        use: 'Running a model on self-managed infrastructure so assessment data never leaves it.',
        projects: ['Assessment Platform'],
      },
      {
        name: 'AI Answer Validation',
        use: 'Wiring model output into the assessment flow as a validation step for submitted answers.',
        projects: ['Assessment Platform'],
      },
      {
        name: 'Monitoring Model',
        use: 'A trained model used as part of the proctored assessment workflow.',
        projects: ['Assessment Platform'],
      },
      {
        name: 'Computer Vision',
        use: 'Face verification, plus image preprocessing for scans, CAPTCHAs and document pipelines.',
        projects: ['IT Asset System', 'PDF Platform', 'Court Case Platform'],
      },
      {
        name: 'Machine Learning',
        use: 'Applied through scikit-learn in the IT asset system, while I keep working through the fundamentals.',
        projects: ['IT Asset System'],
        learning: true,
      },
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    accent: 'cyan',
    blurb: 'Turning repetitive manual work into a workflow.',
    items: [
      {
        name: 'Selenium',
        use: 'Driving real browsers: navigation, form interaction and extraction from dynamic official websites.',
        projects: ['Court Case Platform'],
      },
      {
        name: 'Web Scraping',
        use: 'Designing extraction flows that reach the right page and pull structured data reliably.',
        projects: ['Court Case Platform'],
      },
      {
        name: 'Browser Automation',
        use: 'Handling waits, dynamic content, session state and failure retries in automated runs.',
        projects: ['Court Case Platform'],
      },
      {
        name: 'Headless Chrome',
        use: 'The browser the automation drives, run headless on the server via ChromeDriver.',
        projects: ['Court Case Platform'],
      },
      {
        name: 'Scheduled Jobs',
        use: 'Background tasks that re-check registered cases periodically for updated information.',
        projects: ['Court Case Platform'],
      },
    ],
  },
  {
    id: 'ocr',
    label: 'OCR',
    accent: 'blue',
    blurb: 'Reading text out of images and scans.',
    items: [
      {
        name: 'PaddleOCR',
        use: 'Text recognition on images encountered during automated extraction runs.',
        projects: ['Court Case Platform'],
      },
      {
        name: 'EasyOCR',
        use: 'Alternative recognition engine used where it performs better on a given image type.',
        projects: ['Court Case Platform'],
      },
      {
        name: 'Tesseract',
        use: 'OCR engine behind the searchable-PDF pipeline.',
        projects: ['PDF Platform'],
      },
      {
        name: 'OCRmyPDF',
        use: 'Adding a searchable text layer to scanned PDFs without altering the original page image.',
        projects: ['PDF Platform'],
      },
    ],
  },
  {
    id: 'documents',
    label: 'PDF / Documents',
    accent: 'violet',
    blurb: 'The engine room of the document platform.',
    items: [
      {
        name: 'PyMuPDF',
        use: 'Page rendering, rotation, redaction, image insertion and general document manipulation.',
        projects: ['PDF Platform', 'Court Case Platform'],
      },
      {
        name: 'pypdf',
        use: 'Merge, split, organise, page removal and other page-level operations.',
        projects: ['PDF Platform'],
      },
      {
        name: 'pikepdf',
        use: 'Lower-level PDF repair and rewriting when a file is malformed.',
        projects: ['PDF Platform'],
      },
      {
        name: 'pdfplumber',
        use: 'Structured text extraction from PDF pages, including court cause-list documents.',
        projects: ['PDF Platform', 'Court Case Platform'],
      },
      {
        name: 'pdfminer.six',
        use: 'Extraction fallback when other parsers cannot read a document.',
        projects: ['PDF Platform'],
      },
      { name: 'pdf2docx', use: 'PDF → Word conversion.', projects: ['PDF Platform'] },
      { name: 'img2pdf', use: 'Image → PDF conversion without re-encoding the source image.', projects: ['PDF Platform'] },
      { name: 'WeasyPrint', use: 'HTML and rich-text → PDF rendering.', projects: ['PDF Platform'] },
      { name: 'python-docx', use: 'Reading and writing Word documents.', projects: ['PDF Platform'] },
      { name: 'python-pptx', use: 'Reading and writing PowerPoint files.', projects: ['PDF Platform'] },
      { name: 'openpyxl', use: 'Reading and writing Excel workbooks.', projects: ['PDF Platform'] },
      { name: 'xlsxwriter', use: 'Generating Excel output from extracted document data.', projects: ['PDF Platform'] },
      { name: 'mammoth', use: 'Converting Word documents to clean HTML during conversion flows.', projects: ['PDF Platform'] },
      { name: 'OpenCV', use: 'Image processing for face scans, and deskewing and cleanup before OCR.', projects: ['IT Asset System', 'PDF Platform', 'Court Case Platform'] },
      { name: 'Pillow', use: 'Image handling, thumbnails and format conversion.', projects: ['PDF Platform'] },
      { name: 'NumPy', use: 'Array operations underpinning the image-processing steps.', projects: ['PDF Platform'] },
      { name: 'pi_heif', use: 'HEIF/HEIC image support so phone photos convert cleanly.', projects: ['PDF Platform'] },
    ],
  },
  {
    id: 'tools',
    label: 'Databases & Tools',
    accent: 'blue',
    blurb: 'The day-to-day environment.',
    items: [
      {
        name: 'MySQL',
        use: 'Relational database backing the Django applications.',
        projects: ['Assessment Platform', 'Court Case Platform'],
      },
      {
        name: 'PostgreSQL',
        use: 'Relational database used alongside MySQL on Django projects.',
        projects: [],
      },
      {
        name: 'MongoDB',
        use: 'Main database for the IT asset system — assets, people, history and the audit trail.',
        projects: ['IT Asset System'],
      },
      { name: 'SQL Server', use: 'Read-only HR system integration over ODBC.', projects: ['IT Asset System'] },
      { name: 'pytest', use: 'Automated testing — 225 tests on the IT asset system.', projects: ['IT Asset System'] },
      { name: 'REST APIs', use: 'Designing and consuming the API contracts between backend and clients.', projects: [] },
      { name: 'Git', use: 'Version control and collaboration on every project.', projects: [] },
      { name: 'GitHub', use: 'Hosting repositories and reviewing changes.', projects: [] },
      { name: 'Linux', use: 'Primary development and deployment environment — Ubuntu on the server.', projects: ['IT Asset System'] },
      { name: 'Nginx', use: 'Reverse proxy and static file serving in front of the application.', projects: ['Court Case Platform'] },
      { name: 'Power BI', use: 'Building dashboards over cleaned datasets, with DAX measures and row-level security.', projects: [] },
    ],
  },
]

/** Flat lookup used by the 3D tech universe and hover cards. */
export const allTech = techCategories.flatMap((c) =>
  c.items.map((t) => ({ ...t, category: c.label, categoryId: c.id, accent: c.accent })),
)

/** Compact set surfaced in the hero orbit + hero badges. */
export const heroTech = [
  { name: 'Python', short: 'PY' },
  { name: 'Django', short: 'DJ' },
  { name: 'React', short: 'RE' },
  { name: 'FastAPI', short: 'FA' },
  { name: 'Flutter', short: 'FL' },
  { name: 'Selenium', short: 'SE' },
  { name: 'AI/ML', short: 'AI' },
  { name: 'OCR', short: 'OC' },
].map((t) => {
  const match = allTech.find((a) => a.name === t.name)
  return {
    ...t,
    use:
      match?.use ??
      (t.name === 'AI/ML'
        ? 'Local LLM integration, answer validation and a trained monitoring model in a live production platform.'
        : 'Text recognition across scanned documents and automated extraction workflows.'),
  }
})
