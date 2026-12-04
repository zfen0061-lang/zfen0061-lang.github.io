export const github = 'https://github.com/zfen0061-lang';
export const copytrade = github + '/polo-copytrade';

export interface Project {
  slug: 'job-gap-agent' | 'polo-copytrade' | 'polaris-quant-ai' | 'ocean-conquest';
  title: string;
  positioning: string;
  status: 'In Development' | 'Completed' | 'Experimental' | 'Released';
  summary: string;
  intro: string;
  stack: string[];
  flow: string[];
  sections: { title: string; text: string }[];
  repository?: string;
  demo?: string;
  screenshot?: { src: string; alt: string; width: number; height: number };
}

export const projects: Project[] = [
  {
    slug: 'job-gap-agent',
    title: 'Job Gap Agent',
    positioning: 'AI Career Intelligence',
    status: 'Released',
    summary: 'Connect job requirements with evidence from a personal career profile.',
    intro: 'A local AI-powered career intelligence application for finding jobs, checking requirements against verified personal evidence, and reviewing tailored resumes before export.',
    stack: ['Python', 'Flask', 'LangGraph', 'JavaScript', 'SQLite'],
    repository: github + '/job-gap-agent',
    screenshot: { src: '/projects/job-gap-workbench.jpg', alt: 'Job Gap Agent career workspace with a fictional demo profile.', width: 1040, height: 688 },
    flow: ['Discover jobs', 'Match requirements', 'Validate evidence', 'Draft for review'],
    sections: [
      { title: 'Career intelligence workflow', text: 'The local workbench combines public job discovery, matching, a user-reviewed career profile, skill evidence validation, and resume customization. A fictional demo profile ships with the source.' },
      { title: 'Traceability', text: 'The LangGraph workflow links analysis to job requirements and career evidence. The user can review and revise suggestions before exporting a resume.' },
      { title: 'Verification status', text: 'The latest GitHub Actions quality run for the checked main commit passed its unit tests and offline evaluations. The repository provides V3.4.1 as a local release.' },
    ],
  },
  {
    slug: 'polo-copytrade',
    title: 'Polo CopyTrade',
    positioning: 'Automated Trading Execution & Risk Management',
    status: 'In Development',
    summary: 'A local Binance Futures application with configurable follow rules, persistent order tracking, and risk controls.',
    intro: 'A local full-stack application that observes public Binance trader operations and applies configurable follow rules. A user-reviewed start authorizes the execution workspace to submit USDT perpetual futures orders through the Binance Futures API.',
    stack: ['Python', 'JavaScript', 'SQLite', 'Playwright', 'Binance Futures API', 'GitHub Actions', 'PyInstaller'],
    repository: copytrade,
    flow: ['Collect & deduplicate', 'Validate rules', 'Execute authorized orders', 'Reconcile outcomes'],
    sections: [
      { title: 'Backend architecture', text: 'Playwright collects public operations. The Python service normalizes and deduplicates signals, evaluates follow rules, and routes eligible orders to the execution adapter. The JavaScript interface exposes the local workspaces and SQLite keeps the trade ledger and order intents.' },
      { title: 'Risk controls', text: 'The entry path checks price deviation and applies position sizing. Order management accounts for partial and zero fills. The exchange adapter is designed to install protective STOP_MARKET orders after a fill and halt for review when protection or reconciliation remains uncertain.' },
      { title: 'Windows distribution', text: 'An existing PyInstaller preview provides a local Windows application. The preview predates current source updates, including newer execution-workspace changes.' },
    ],
  },
  {
    slug: 'polaris-quant-ai',
    title: 'Polaris Quant AI',
    positioning: 'AI-Native Quantitative Research',
    status: 'In Development',
    summary: 'An early-stage project for quantitative research, reproducible backtesting, and paper trading.',
    intro: 'An AI-native quantitative research platform in development, with a planned workflow for strategy experiments, backtesting, risk review, and paper trading.',
    stack: ['Python'],
    flow: ['Market data', 'Strategy research', 'Backtest & review', 'Paper trading'],
    sections: [
      { title: 'Research roadmap', text: 'The planned research workflow covers factor experiments, strategy evaluation, repeatable backtests, and risk analysis before human approval and paper execution. Multi-agent research is a design direction.' },
      { title: 'Current stage', text: 'The repository is private and the project is at initialization. The current public case study covers the project direction and planned MVP.' },
    ],
  },
  {
    slug: 'ocean-conquest',
    title: 'Ocean Conquest',
    positioning: '2D Strategy Game Development',
    status: 'Completed',
    summary: 'An offline island strategy game with shared battle logic across browser and mini-game targets.',
    intro: 'Ocean Conquest: Tidal Routes is an original offline 2D strategy game. Players organize fleets, capture ports, and compete against rival factions.',
    stack: ['JavaScript', 'Canvas', 'Node.js'],
    flow: ['Select islands', 'Dispatch fleets', 'Resolve battles', 'Advance the campaign'],
    repository: github + '/ocean-conquest',
    screenshot: { src: '/projects/ocean-conquest.png', alt: 'Ocean Conquest gameplay showing islands and fleet strengths in the first campaign scenario.', width: 1200, height: 820 },
    sections: [
      { title: 'Game logic', text: 'The campaign contains 200 scenarios. The shared battle layer handles island production, fleet movement, collision resolution, rival AI, and campaign progression.' },
      { title: 'System design', text: 'The browser and Douyin Mini Game builds share game rules and rendering logic. The repository describes automated coverage for campaign progression, layouts, saves, and runtime input.' },
    ],
  },
];

export const focus = ['AI agents', 'LLM applications', 'Retrieval-augmented generation', 'Workflow orchestration', 'Quantitative AI', 'Software engineering'];
export const languages = ['Python', 'C++', 'TypeScript', 'JavaScript', 'R', 'C#'];

export const articleTopics = [
  'Building an AI Career Intelligence Agent',
  'Understanding Workflow vs Agent',
  'LangGraph Architecture and State Management',
  'Designing Evidence-Based AI Applications',
  'Building an AI-Native Quantitative Research Platform',
];
