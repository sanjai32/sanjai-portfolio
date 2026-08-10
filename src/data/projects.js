/**
 * The three real projects. Everything here reflects work actually done —
 * no invented metrics, user counts, accuracy figures or performance claims.
 *
 * Node `pos` values are [x, y, z] in an abstract unit space; the 3D scenes
 * auto-frame around the bounds, so layouts can be edited freely here.
 */

export const projects = [
  /* ────────────────────────────── 01 ────────────────────────────── */
  {
    id: 'assessment',
    number: '01',
    title: 'AI-Powered Assessment Platform',
    category: 'AI / Full Stack / Assessment',
    categoryShort: 'AI + Assessments',
    accent: 'cyan',
    status: 'Live — used internally',
    summary:
      "An assessment platform used by the company's HR team to run MCQ and technical assessments, with proctored and unproctored modes and a locally hosted model that validates candidate answers.",
    description: [
      "I worked on an assessment platform used by the company's HR team for candidate assessments. HR creates an assessment, candidates take it as MCQ or technical questions, and results come back through the same system.",
      'The platform runs in two modes. Unproctored assessments are completed without active monitoring. Proctored assessments add monitoring functionality, backed by a trained monitoring model that runs as part of that workflow.',
      'Answer validation is handled by a DeepSeek 32B model hosted locally on the company server, so assessment content stays on internal infrastructure rather than going out to a third-party API.',
    ],
    problem:
      'HR needed a single place to create assessments, run them for candidates in either a monitored or unmonitored setting, and review results — instead of stitching together separate tools for questions, delivery and review.',
    solution:
      'A Django + Django REST Framework backend with a React frontend, role-aware flows for HR and candidates, two assessment modes, and a locally hosted LLM wired in as an answer-validation step.',
    contribution: [
      'Built backend APIs with Django REST Framework covering assessment creation, delivery and result flows.',
      'Implemented role-based functionality separating HR and candidate journeys.',
      'Developed React interfaces for taking MCQ and technical assessments.',
      'Integrated the locally hosted DeepSeek 32B model into the answer-validation step.',
      'Worked on the proctored assessment flow and its monitoring-model integration.',
    ],
    highlights: ['Production Application', 'Internal Company Platform', 'AI Integration', 'Full-Stack Development'],
    stack: {
      Backend: ['Python', 'Django', 'Django REST Framework'],
      Frontend: ['React', 'JavaScript'],
      AI: ['DeepSeek 32B (local)', 'Trained monitoring model', 'AI answer validation'],
      Platform: ['REST APIs', 'Authentication', 'Role-based access', 'Relational database'],
    },
    features: [
      { title: 'MCQ assessments', text: 'Multiple-choice assessments created by HR and delivered to candidates.' },
      { title: 'Technical assessments', text: 'Longer-form technical questions for role-specific evaluation.' },
      { title: 'Unproctored mode', text: 'Candidates complete the assessment without active monitoring.' },
      { title: 'Proctored mode', text: 'Assessment runs with monitoring functionality enabled.' },
      { title: 'Monitoring model', text: 'A trained model participates in the proctored assessment workflow.' },
      { title: 'AI answer validation', text: 'A locally hosted DeepSeek 32B model validates submitted answers.' },
      { title: 'Role-based access', text: 'Separate capabilities and views for HR and for candidates.' },
      { title: 'Result review', text: 'Assessment outcomes surfaced back to the HR team.' },
    ],
    note: 'The AI is an answer-validation and monitoring component within the workflow. It does not make hiring decisions.',
    architecture: {
      caption: 'HR creates → candidate takes → mode branches → validation → result',
      nodes: [
        { id: 'hr', label: 'HR', sub: 'Actor', kind: 'actor', tone: 'slate', pos: [0, 5.2, 0], detail: 'The HR team authors assessments and reviews the results that come back.' },
        { id: 'create', label: 'Create Assessment', sub: 'Django REST', kind: 'api', tone: 'cyan', pos: [0, 3.5, 0], detail: 'Assessment definition, question set and mode are stored through the Django REST API.' },
        { id: 'candidate', label: 'Candidate', sub: 'Actor', kind: 'actor', tone: 'slate', pos: [0, 1.8, 0], detail: 'The candidate receives the assessment and completes it in the React client.' },
        { id: 'assessment', label: 'MCQ / Technical', sub: 'React client', kind: 'ui', tone: 'blue', pos: [0, 0.1, 0], detail: 'React delivers either a multiple-choice or a technical assessment depending on how HR configured it.' },
        { id: 'unproctored', label: 'Unproctored', sub: 'No monitoring', kind: 'flow', tone: 'slate', pos: [-2.8, -1.6, 0.4], detail: 'The candidate completes the assessment without active monitoring.' },
        { id: 'proctored', label: 'Proctored', sub: 'Monitored', kind: 'flow', tone: 'violet', pos: [2.8, -1.6, 0.4], detail: 'The assessment runs with monitoring functionality enabled for the duration of the session.' },
        { id: 'monitor', label: 'Monitoring Model', sub: 'Trained model', kind: 'ai', tone: 'violet', pos: [2.8, -3.3, 0.4], detail: 'A trained monitoring model runs as part of the proctored assessment workflow.' },
        { id: 'validate', label: 'Answer Validation', sub: 'Backend step', kind: 'api', tone: 'cyan', pos: [0, -5.0, 0], detail: 'Submitted answers are passed into the validation step before results are produced.' },
        { id: 'deepseek', label: 'DeepSeek 32B', sub: 'Local model', kind: 'ai', tone: 'magenta', pos: [0, -6.7, 0], detail: 'Hosted locally on the company server — assessment content is validated without leaving internal infrastructure.' },
        { id: 'results', label: 'Results', sub: 'Back to HR', kind: 'store', tone: 'blue', pos: [0, -8.4, 0], detail: 'Validated outcomes are stored and surfaced to the HR team for review.' },
      ],
      edges: [
        { from: 'hr', to: 'create' },
        { from: 'create', to: 'candidate' },
        { from: 'candidate', to: 'assessment' },
        { from: 'assessment', to: 'unproctored' },
        { from: 'assessment', to: 'proctored' },
        { from: 'proctored', to: 'monitor' },
        { from: 'unproctored', to: 'validate' },
        { from: 'monitor', to: 'validate' },
        { from: 'validate', to: 'deepseek' },
        { from: 'deepseek', to: 'results' },
      ],
    },
  },

  /* ────────────────────────────── 02 ────────────────────────────── */
  {
    id: 'pdf',
    number: '02',
    title: 'PDF Processing & Document Tools',
    category: 'Document Processing / FastAPI / Flutter',
    categoryShort: 'Document Processing',
    accent: 'violet',
    status: 'Internal platform — web + mobile',
    summary:
      'A comprehensive internal PDF platform covering organise, edit, security, optimise and conversion tooling — built so the company would not have to depend on expensive premium PDF services.',
    description: [
      'I developed a comprehensive PDF processing platform for internal company use. The goal was to provide the PDF functionality people needed day to day without paying for premium document services.',
      'The application supports large PDF files and ships as both a web application and a mobile application. The backend is FastAPI; the mobile client is Flutter.',
      'Rather than one library doing everything, the processing layer routes each operation to the engine best suited to it — page manipulation, low-level repair, text extraction, OCR and rendering are all handled by different specialised tools.',
    ],
    problem:
      'Common document work — merging, splitting, converting, compressing, OCR — was spread across paid services. That meant recurring cost, and internal documents leaving company control.',
    solution:
      'A FastAPI service that routes each operation to a specialised PDF engine, exposed through a web client and a Flutter mobile app, running on the company\'s own infrastructure.',
    contribution: [
      'Built the FastAPI backend and the endpoints behind every tool in the platform.',
      'Designed the processing layer that routes each operation to the right PDF engine.',
      'Integrated the PDF, Office, OCR and image-processing libraries into one coherent pipeline.',
      'Developed the Flutter mobile application against the same API.',
      'Handled large-file support across upload, processing and download.',
    ],
    highlights: ['Internal Company Platform', 'Web + Mobile', 'Large File Processing', 'Document Engineering'],
    stack: {
      API: ['FastAPI', 'Uvicorn', 'Pydantic'],
      PDF: ['PyMuPDF', 'pypdf', 'pikepdf', 'pdfplumber', 'pdfminer.six', 'pdf2docx', 'img2pdf'],
      Office: ['python-docx', 'python-pptx', 'openpyxl', 'xlsxwriter', 'mammoth'],
      'HTML → PDF': ['WeasyPrint'],
      'OCR / Imaging': ['OCRmyPDF', 'Tesseract', 'OpenCV', 'Pillow', 'NumPy', 'pi_heif'],
      Clients: ['Flutter', 'Dart', 'Web client'],
    },
    featureGroups: [
      { title: 'Organize', items: ['Merge PDF', 'Split PDF', 'Remove Pages', 'Extract Pages', 'Organize Pages', 'Duplex Scan Merge'] },
      { title: 'Edit', items: ['Rotate PDF', 'Page Numbers', 'Watermark', 'Crop PDF', 'Sign PDF', 'Edit PDF', 'PDF Forms'] },
      { title: 'Security', items: ['Unlock PDF', 'Protect PDF', 'Redact PDF', 'Compare PDF'] },
      { title: 'Optimize', items: ['Compress PDF', 'Repair PDF', 'OCR PDF'] },
      { title: 'Convert to PDF', items: ['JPG → PDF', 'Scan → PDF', 'Word → PDF', 'PowerPoint → PDF', 'Excel → PDF', 'HTML → PDF'] },
      { title: 'Convert from PDF', items: ['PDF → JPG', 'PDF → Word', 'PDF → PowerPoint', 'PDF → Excel', 'PDF → PDF/A'] },
    ],
    pipeline: [
      { id: 'upload', label: 'Upload', text: 'Large files accepted from the web client or the Flutter app.' },
      { id: 'analyze', label: 'Analyze', text: 'Inspect the document — page count, structure, whether it is a scan.' },
      { id: 'process', label: 'Process', text: 'Route the operation to the engine best suited to it.' },
      { id: 'convert', label: 'Convert', text: 'Cross-format conversion via the PDF, Office and rendering engines.' },
      { id: 'optimize', label: 'Optimize', text: 'Compression, repair and OCR passes over the result.' },
      { id: 'export', label: 'Export', text: 'Return the finished document to the client.' },
    ],
    engines: [
      { name: 'PyMuPDF', role: 'Page rendering, rotation, redaction, image insertion, PDF editing and document manipulation.' },
      { name: 'pypdf', role: 'Merge, split, organise, page removal and page-level operations.' },
      { name: 'pikepdf', role: 'Lower-level PDF repair and rewriting for malformed files.' },
      { name: 'pdfplumber', role: 'Structured text extraction from pages.' },
      { name: 'pdfminer.six', role: 'Text-extraction fallback when other parsers fail.' },
      { name: 'pdf2docx', role: 'PDF → Word conversion.' },
      { name: 'img2pdf', role: 'Image → PDF without re-encoding the source.' },
      { name: 'WeasyPrint', role: 'HTML and rich text → PDF rendering.' },
      { name: 'OCRmyPDF', role: 'Adds a searchable text layer to scanned PDFs.' },
      { name: 'Tesseract', role: 'The OCR engine behind the searchable-PDF pipeline.' },
      { name: 'OpenCV', role: 'Image preprocessing — deskew, cleanup, scan handling before OCR.' },
      { name: 'Pillow', role: 'Image handling, thumbnails and format conversion.' },
      { name: 'NumPy', role: 'Array operations underpinning image processing.' },
      { name: 'pi_heif', role: 'HEIF/HEIC support so phone photos convert cleanly.' },
    ],
    architecture: {
      caption: 'Two clients, one API, a routing layer, and specialised engines underneath',
      nodes: [
        { id: 'flutter', label: 'Flutter App', sub: 'Mobile', kind: 'ui', tone: 'blue', pos: [-2.6, 4.6, 0], detail: 'Flutter client — file picking, job progress and results on device.' },
        { id: 'web', label: 'Web Client', sub: 'Browser', kind: 'ui', tone: 'blue', pos: [2.6, 4.6, 0], detail: 'Browser client covering the same toolset as the mobile app.' },
        { id: 'api', label: 'FastAPI', sub: 'Uvicorn · Pydantic', kind: 'api', tone: 'cyan', pos: [0, 2.6, 0], detail: 'Async API layer handling uploads, validation and long-running document jobs.' },
        { id: 'layer', label: 'Document Processing Layer', sub: 'Operation routing', kind: 'api', tone: 'violet', pos: [0, 0.6, 0], detail: 'Decides which engine handles each operation, then composes the result.' },
        { id: 'pymupdf', label: 'PyMuPDF', sub: 'Render · edit', kind: 'engine', tone: 'violet', pos: [-5.4, -1.9, 0.6], detail: 'Page rendering, rotation, redaction, image insertion and document manipulation.' },
        { id: 'pypdf', label: 'pypdf', sub: 'Page ops', kind: 'engine', tone: 'violet', pos: [-3.6, -2.9, -0.4], detail: 'Merge, split, organise, remove and extract pages.' },
        { id: 'pikepdf', label: 'pikepdf', sub: 'Repair', kind: 'engine', tone: 'violet', pos: [-1.8, -1.9, 0.8], detail: 'Lower-level PDF repair and rewriting.' },
        { id: 'pdfplumber', label: 'pdfplumber', sub: 'Extract', kind: 'engine', tone: 'cyan', pos: [0, -3.1, -0.6], detail: 'Structured text extraction, with pdfminer.six as fallback.' },
        { id: 'pdf2docx', label: 'pdf2docx', sub: 'PDF → Word', kind: 'engine', tone: 'cyan', pos: [1.8, -1.9, 0.8], detail: 'Converts PDF documents into editable Word files.' },
        { id: 'img2pdf', label: 'img2pdf', sub: 'Image → PDF', kind: 'engine', tone: 'cyan', pos: [3.6, -2.9, -0.4], detail: 'Wraps images into PDF without re-encoding them.' },
        { id: 'weasy', label: 'WeasyPrint', sub: 'HTML → PDF', kind: 'engine', tone: 'blue', pos: [5.4, -1.9, 0.6], detail: 'Renders HTML and rich text to PDF.' },
        { id: 'ocr', label: 'OCRmyPDF', sub: 'Tesseract', kind: 'engine', tone: 'magenta', pos: [-2.7, -4.6, 0.2], detail: 'Adds a searchable text layer to scans using Tesseract.' },
        { id: 'cv', label: 'OpenCV', sub: 'Preprocess', kind: 'engine', tone: 'magenta', pos: [0, -5.4, 0.6], detail: 'Deskew, cleanup and scan preprocessing before OCR runs.' },
        { id: 'pillow', label: 'Pillow', sub: 'Imaging', kind: 'engine', tone: 'magenta', pos: [2.7, -4.6, 0.2], detail: 'Image handling, thumbnails, compression and format conversion.' },
      ],
      edges: [
        { from: 'flutter', to: 'api' },
        { from: 'web', to: 'api' },
        { from: 'api', to: 'layer' },
        { from: 'layer', to: 'pymupdf' },
        { from: 'layer', to: 'pypdf' },
        { from: 'layer', to: 'pikepdf' },
        { from: 'layer', to: 'pdfplumber' },
        { from: 'layer', to: 'pdf2docx' },
        { from: 'layer', to: 'img2pdf' },
        { from: 'layer', to: 'weasy' },
        { from: 'layer', to: 'ocr' },
        { from: 'layer', to: 'cv' },
        { from: 'layer', to: 'pillow' },
      ],
    },
  },

  /* ────────────────────────────── 03 ────────────────────────────── */
  {
    id: 'scraping',
    number: '03',
    title: 'Automated Web Data Extraction Platform',
    category: 'Automation / Selenium / Django / React / OCR',
    categoryShort: 'Automation + Scraping',
    accent: 'blue',
    status: 'Internal automation platform',
    summary:
      'An automated extraction system that navigates official websites, reaches the right page based on user input, pulls the required information and presents it through a React dashboard.',
    description: [
      'I worked on an automated web scraping and data extraction application that collects data from official websites. The user provides the required information and the system performs the whole navigation and extraction workflow automatically.',
      'Selenium drives a real browser through the site — handling dynamic content, form interaction and the multi-step navigation needed to reach the correct location before anything can be extracted.',
      'Where an image or CAPTCHA stands between the run and the data, OCR handles it. PaddleOCR and EasyOCR are both used, picked according to what performs better on a given image.',
    ],
    problem:
      'Manually navigating official websites and retrieving information is repetitive and time-consuming — the same sequence of clicks, forms and page hops, repeated for every lookup.',
    solution:
      'A Django backend that accepts the required input and orchestrates a Selenium run: navigate, reach the target page, extract, resolve any image or CAPTCHA step via OCR, validate, store, and surface the result in a React dashboard.',
    contribution: [
      'Built the Selenium automation flows that navigate dynamic official websites end to end.',
      'Developed Django REST APIs to accept input, trigger runs and expose extracted results.',
      'Integrated PaddleOCR and EasyOCR for the image and CAPTCHA steps in the workflow.',
      'Implemented validation and processing over extracted data before storage.',
      'Built the React dashboard where users submit input and review results.',
    ],
    highlights: ['Automation', 'Dynamic Websites', 'OCR Integration', 'Full-Stack Development'],
    stack: {
      Backend: ['Python', 'Django', 'Django REST Framework'],
      Automation: ['Selenium', 'Browser automation', 'Dynamic-site navigation'],
      OCR: ['PaddleOCR', 'EasyOCR', 'OpenCV'],
      Frontend: ['React', 'JavaScript'],
    },
    features: [
      { title: 'Input-driven runs', text: 'The user supplies what is needed; the system does the rest.' },
      { title: 'Automated navigation', text: 'Selenium reaches the correct location on the target site.' },
      { title: 'Dynamic content handling', text: 'Waits, state and dynamic elements handled during the run.' },
      { title: 'OCR fallback', text: 'PaddleOCR / EasyOCR resolve image and CAPTCHA steps.' },
      { title: 'Validation', text: 'Extracted data is validated and processed before it is stored.' },
      { title: 'React dashboard', text: 'Results presented back through a web interface.' },
    ],
    note: 'The visualisation uses abstract UI representations — no real website content is reproduced.',
    architecture: {
      caption: 'Input in, automated browser run, OCR where needed, results out',
      nodes: [
        { id: 'user', label: 'User', sub: 'Provides input', kind: 'actor', tone: 'slate', pos: [0, 6.0, 0], detail: 'The user supplies the information the run needs to locate the right record.' },
        { id: 'input', label: 'Input', sub: 'React form', kind: 'ui', tone: 'blue', pos: [0, 4.4, 0], detail: 'React form captures and validates the request before it is submitted.' },
        { id: 'django', label: 'Django API', sub: 'DRF', kind: 'api', tone: 'cyan', pos: [0, 2.8, 0], detail: 'Django REST Framework accepts the request and orchestrates the automation run.' },
        { id: 'selenium', label: 'Selenium', sub: 'Automation', kind: 'engine', tone: 'cyan', pos: [0, 1.2, 0], detail: 'Drives a real browser: navigation, waits, form interaction and extraction.' },
        { id: 'browser', label: 'Browser', sub: 'Headless session', kind: 'engine', tone: 'blue', pos: [0, -0.4, 0], detail: 'The controlled browser session the automation acts through.' },
        { id: 'site', label: 'Official Website', sub: 'Target', kind: 'external', tone: 'slate', pos: [0, -2.0, 0], detail: 'The public site the workflow navigates. Abstract representation only.' },
        { id: 'navigate', label: 'Navigate', sub: 'Reach location', kind: 'flow', tone: 'blue', pos: [-2.6, -3.6, 0.5], detail: 'Multi-step navigation to reach the exact page holding the required data.' },
        { id: 'extract', label: 'Extract Data', sub: 'Parse', kind: 'flow', tone: 'cyan', pos: [2.6, -3.6, 0.5], detail: 'Required fields are read from the rendered page.' },
        { id: 'ocr', label: 'OCR', sub: 'PaddleOCR · EasyOCR', kind: 'ai', tone: 'magenta', pos: [0, -5.2, 0], detail: 'Image and CAPTCHA steps resolved with PaddleOCR or EasyOCR, whichever handles the image better.' },
        { id: 'process', label: 'Validate & Process', sub: 'Backend', kind: 'api', tone: 'violet', pos: [0, -6.8, 0], detail: 'Extracted values are validated and normalised before storage.' },
        { id: 'store', label: 'Store', sub: 'Database', kind: 'store', tone: 'violet', pos: [0, -8.4, 0], detail: 'Processed results are persisted for retrieval.' },
        { id: 'dash', label: 'React Dashboard', sub: 'Result view', kind: 'ui', tone: 'blue', pos: [0, -10.0, 0], detail: 'The user reviews the extracted result in the web dashboard.' },
      ],
      edges: [
        { from: 'user', to: 'input' },
        { from: 'input', to: 'django' },
        { from: 'django', to: 'selenium' },
        { from: 'selenium', to: 'browser' },
        { from: 'browser', to: 'site' },
        { from: 'site', to: 'navigate' },
        { from: 'site', to: 'extract' },
        { from: 'navigate', to: 'ocr' },
        { from: 'extract', to: 'ocr' },
        { from: 'ocr', to: 'process' },
        { from: 'process', to: 'store' },
        { from: 'store', to: 'dash' },
      ],
    },
  },
]

/** Side-by-side view used by the comparison section. */
export const projectComparison = [
  {
    id: 'assessment',
    project: 'Assessment Platform',
    backend: 'Django',
    frontend: 'React',
    focus: 'AI + Assessments',
    signature: 'Locally hosted DeepSeek 32B validating candidate answers.',
    accent: 'cyan',
  },
  {
    id: 'pdf',
    project: 'PDF Platform',
    backend: 'FastAPI',
    frontend: 'Flutter + Web',
    focus: 'Document Processing',
    signature: 'One API routing work across a dozen specialised PDF engines.',
    accent: 'violet',
  },
  {
    id: 'scraping',
    project: 'Web Data Extraction',
    backend: 'Django',
    frontend: 'React',
    focus: 'Automation + Scraping',
    signature: 'Selenium navigating dynamic official sites, OCR clearing the blockers.',
    accent: 'blue',
  },
]

export const getProject = (id) => projects.find((p) => p.id === id)
