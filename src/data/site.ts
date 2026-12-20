export const SITE = {
  name: 'interactive-2-5d-parallax',
  version: '4.5.1',
  badge: 'Skill Showdown',
  author: 'Harshal-Patel-In',
  title: 'interactive-2-5d-parallax - Turn Layered Art into an Interactive 2.5D WebGL Hero',
  description:
    'Open-source AI agent skill and zero-key MCP server turning multi-layer PNG, JPG, and WebP artwork into deployable 2.5D WebGL scenes across Lite HTML and React Three Fiber.',
  url: 'https://interactive-2-5d-parallax-site.harshalpatel0210.workers.dev',
  ogImage: '/og-preview.png',
  installCmd: 'npx skills add Harshal-Patel-In/interactive-2-5d-parallax --skill interactive-2-5d-parallax',
  mcpCmd: 'npx -y -p interactive-2-5d-parallax parallax-mcp',
  links: {
    liveSite: 'https://interactive-2-5d-parallax-site.harshalpatel0210.workers.dev',
    github: 'https://github.com/Harshal-Patel-In/interactive-2-5d-parallax',
    npm: 'https://www.npmjs.com/package/interactive-2-5d-parallax',
    skillsSh: 'https://skills.sh/Harshal-Patel-In/interactive-2-5d-parallax',
    context7: 'https://context7.com/harshal-patel-in/interactive-2-5d-parallax',
    deepwiki: 'https://deepwiki.com/Harshal-Patel-In/interactive-2-5d-parallax',
    gitdiagram: 'https://gitdiagram.com/harshal-patel-in/interactive-2-5d-parallax',
    zustandDemo: 'https://github.com/pmndrs/zustand/tree/main/examples/demo',
  },
};

export const PLATFORMS = [
  'Claude Code',
  'Codex CLI',
  'Gemini CLI / Antigravity',
  'Cursor',
  'MCP Clients',
  'skills.sh',
  'Context7',
  'npm',
];

export const FAQS = [
  {
    q: 'Does it work without React?',
    a: 'Yes. Track A (--mode=lite) outputs a single zero-build HTML file using Three.js. Track B (--mode=r3f) is the React Three Fiber option for React and Vite applications.',
  },
  {
    q: 'Is interactive-2-5d-parallax offline-capable?',
    a: 'Yes. Core image analysis, prop splitting, scaffolding, and the MCP server run locally with zero API keys and no cloud AI calls. Track A defaults to Three.js via the esm.sh CDN; pass --vendor-three to bundle Three.js locally for strict offline or air-gapped use.',
  },
  {
    q: 'How is it different from Immersity AI or DepthFlow?',
    a: 'Immersity AI (formerly LeiaPix) and DepthFlow turn a single flat image into rendered parallax video or animation files. interactive-2-5d-parallax takes multi-layer PNG, JPG, or WebP artwork and generates deployable interactive web code (Lite HTML or R3F) with live mouse/gyroscope response, edge-safe framing, selective masking, and MCP tooling.',
  },
  {
    q: 'What dependencies are required?',
    a: 'The skill scripts and built-in MCP server have zero runtime npm dependencies and run on Node.js 18+ or Bun. Generated Track B (R3F Studio) projects use standard peer dependencies: three, @react-three/fiber, @react-three/drei, @react-three/postprocessing, pinned postprocessing "6.37.7", and meshline.',
  },
  {
    q: 'Why do globally installed scripts sometimes return Access is denied?',
    a: 'In restricted terminal sandboxes, global paths like ~/.agents/skills/interactive-2-5d-parallax/scripts/ sit outside the active project workspace boundary. Run that script command outside the sandbox after approval, or install the skill inside the project workspace.',
  },
];
