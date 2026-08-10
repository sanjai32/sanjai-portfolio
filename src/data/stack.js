/**
 * The About section's system graph.
 *
 * Deliberately the same shape of data the case-study architectures use, so the
 * About object is drawn with the exact same visual language as the rest of the
 * site — glowing nodes, dashed edges with travelling pulses, small mono labels.
 */
export const aboutArchitecture = {
  caption: 'the shape of what I build',
  nodes: [
    {
      id: 'client',
      label: 'Client',
      sub: 'React · Flutter',
      kind: 'ui',
      tone: 'blue',
      pos: [0, 2.85, 0],
      detail: 'Web and mobile interfaces — the only layer a user touches.',
    },
    {
      id: 'api',
      label: 'REST API',
      sub: 'Django REST · FastAPI',
      kind: 'api',
      tone: 'cyan',
      pos: [0, 0.95, 0],
      detail: 'Routing, validation, authentication and role-based access.',
    },
    {
      id: 'logic',
      label: 'Business Logic',
      sub: 'Python',
      kind: 'api',
      tone: 'cyan',
      pos: [0, -0.95, 0],
      detail: 'Where the rules live — assessments, document routing, automation runs.',
    },
    {
      id: 'ai',
      label: 'AI',
      sub: 'Local LLM · OCR',
      kind: 'ai',
      tone: 'magenta',
      pos: [-2.65, -0.95, 0.6],
      detail: 'A locally hosted model for answer validation, and OCR across documents and CAPTCHAs.',
    },
    {
      id: 'automation',
      label: 'Automation',
      sub: 'Selenium',
      kind: 'engine',
      tone: 'violet',
      pos: [2.65, -0.95, 0.6],
      detail: 'Headless browser runs that navigate official portals unattended.',
    },
    {
      id: 'data',
      label: 'Data',
      sub: 'MySQL · PostgreSQL',
      kind: 'store',
      tone: 'violet',
      pos: [0, -2.85, 0],
      detail: 'Persistence, and the schema every layer above depends on.',
    },
  ],
  edges: [
    { from: 'client', to: 'api' },
    { from: 'api', to: 'logic' },
    { from: 'logic', to: 'ai' },
    { from: 'logic', to: 'automation' },
    { from: 'logic', to: 'data' },
  ],
}

/** Caption shown under the object. */
export const stackCaption = 'one core, every layer'
