export const collections = [
    {
        slug: 'startup-growth-stack',
        title: 'Startup Growth Stack',
        audience: 'Founders & lean marketing teams',
        summary: 'A balanced toolkit for writing, visual campaigns, research, and workflow automation without adding headcount.',
        tone: 'violet',
        listings: [
            'chatgpt',
            'perplexity',
            'canva-magic-studio',
            'zapier',
            'jasper'
        ],
        highlights: [
            'Rapid content and landing page drafts',
            'Source-backed market research',
            'No-code lead routing into your CRM'
        ]
    },
    {
        slug: 'developer-velocity-suite',
        title: 'Developer Velocity Suite',
        audience: 'Engineering & product teams',
        summary: 'Speed up coding, prototyping, workflow orchestration, and speech APIs across modern software stacks.',
        tone: 'indigo',
        listings: [
            'cursor',
            'github-copilot',
            'replit',
            'n8n',
            'deepgram'
        ],
        highlights: [
            'In-editor code generation and refactoring',
            'Cloud sandboxes for fast prototypes',
            'Programmable AI pipelines with n8n'
        ]
    },
    {
        slug: 'customer-support-ops',
        title: 'Customer Support Ops',
        audience: 'Support & operations leaders',
        summary: 'Combine conversational assistants, voice reception, and automated triage to resolve routine inquiries faster.',
        tone: 'blue',
        listings: [
            'supportmate',
            'reception-one',
            'dify',
            'voiceflow',
            'make'
        ],
        highlights: [
            '24/7 FAQ deflection and ticket routing',
            'Voice call intake and appointment scheduling',
            'Visual chatbot flows with human handoff'
        ]
    },
    {
        slug: 'content-video-studio',
        title: 'Content & Video Studio',
        audience: 'Creators, educators & media teams',
        summary: 'Produce scripts, presenter videos, voiceovers, and visual assets from one streamlined creative stack.',
        tone: 'orange',
        listings: [
            'claude',
            'runway',
            'descript',
            'elevenlabs',
            'synthesia'
        ],
        highlights: [
            'Text-based audio and video editing',
            'Natural narration and multi-language voice',
            'Studio-grade avatar training videos'
        ]
    },
    {
        slug: 'research-analytics-desk',
        title: 'Research & Analytics Desk',
        audience: 'Analysts, consultants & researchers',
        summary: 'Synthesize academic papers, inspect spreadsheets, and turn raw datasets into executive-ready insights.',
        tone: 'cyan',
        listings: [
            'perplexity',
            'elicit',
            'consensus',
            'julius-ai',
            'rows'
        ],
        highlights: [
            'Literature discovery with citations',
            'Conversational data exploration and charts',
            'Automated spreadsheet reporting'
        ]
    },
    {
        slug: 'agency-automation-kit',
        title: 'Agency & Automation Kit',
        audience: 'Consultants & automation builders',
        summary: 'Ready-to-deploy templates, specialized agencies, and expert talent for client automation engagements.',
        tone: 'green',
        listings: [
            'n8n',
            'orbit-ai-studio',
            'avery-morgan',
            'lead-to-crm',
            'pipeline-buddy'
        ],
        highlights: [
            'Proven CRM and lead-capture blueprints',
            'Hands-on integration specialists',
            'Scalable multi-client workflow patterns'
        ]
    }
];
export const useCases = [
    {
        slug: 'lead-qualification-crm',
        title: 'Lead Qualification & CRM Routing',
        subtitle: 'Sales & Revenue Ops',
        summary: 'Automatically capture inbound inquiries, enrich lead details, score intent, and sync clean records to your CRM.',
        category: 'automation',
        listings: [
            'pipeline-buddy',
            'lead-to-crm',
            'zapier',
            'make',
            'orbit-ai-studio'
        ],
        outcome: 'Faster response times and zero manual spreadsheet copy-pasting.'
    },
    {
        slug: 'customer-support-automation',
        title: 'Customer Support & Reception',
        subtitle: 'CX & Service Teams',
        summary: 'Handle common support questions, route phone appointments, and escalate complex cases with full context.',
        category: 'chatbots',
        listings: [
            'supportmate',
            'reception-one',
            'dify',
            'voiceflow',
            'chatgpt'
        ],
        outcome: 'Consistent first-response speed while keeping human review for edge cases.'
    },
    {
        slug: 'content-video-production',
        title: 'Content & Video Production',
        subtitle: 'Marketing & Creative',
        summary: 'Move from brief to published copy, custom visuals, voiceover, and edited video in a fraction of the usual time.',
        category: 'video',
        listings: [
            'claude',
            'midjourney',
            'runway',
            'descript',
            'elevenlabs'
        ],
        outcome: 'Higher campaign output without sacrificing brand tone or visual polish.'
    },
    {
        slug: 'research-knowledge-synthesis',
        title: 'Research & Knowledge Synthesis',
        subtitle: 'Strategy & Academia',
        summary: 'Review papers, summarize long documents, and verify sources across internal knowledge bases and the web.',
        category: 'research',
        listings: [
            'perplexity',
            'elicit',
            'consensus',
            'notion-ai',
            'claude'
        ],
        outcome: 'Traceable answers backed by cited papers and structured workspace notes.'
    },
    {
        slug: 'engineering-code-workflows',
        title: 'Engineering & AI App Building',
        subtitle: 'Software Teams',
        summary: 'Accelerate daily coding, ship full-stack prototypes, and wire LLM components with visual or code-first tools.',
        category: 'coding',
        listings: [
            'cursor',
            'github-copilot',
            'replit',
            'langflow',
            'n8n'
        ],
        outcome: 'Shorter build cycles from initial prototype to production workflow.'
    },
    {
        slug: 'data-financial-reporting',
        title: 'Data & Financial Reporting',
        subtitle: 'Finance & Operations',
        summary: 'Clean tabular data, generate visual charts through natural language, and refresh recurring stakeholder reports.',
        category: 'analytics',
        listings: [
            'julius-ai',
            'rows',
            'chatgpt',
            'northstar-intelligence'
        ],
        outcome: 'Clearer weekly reporting without waiting on custom BI queries.'
    }
];
export const faqs = [
    { category: 'Marketplace', q: 'Is it free to browse and compare?', a: 'Yes. You can search the directory, filter by category, industry or pricing model, and compare up to four solutions side by side.' },
    { category: 'Marketplace', q: 'What kinds of listings are there?', a: 'Seven: AI tools, agents, agencies, experts, automations, jobs and courses.' },
    { category: 'Saving', q: 'Do I need an account to save or compare?', a: 'No. Saved and compared listings are kept in your own browser. Accounts are not open yet.' },
    { category: 'Providers', q: 'How do I submit my product or service?', a: 'Use Submit a listing to draft your profile, then copy or download it. Online submissions are not open yet.' },
    { category: 'Providers', q: 'What are sample listings?', a: 'Profiles marked Sample are illustrations of how agencies, experts and other listings will look. They are not real businesses or offers.' },
    { category: 'Inquiries', q: 'Can I request a recommendation?', a: 'The request page turns your needs into a brief you can copy or download. It does not send anything yet.' }
];
