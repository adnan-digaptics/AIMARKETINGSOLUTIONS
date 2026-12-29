export const categories = [
    {
        name: 'AI Writing',
        slug: 'writing',
        icon: 'pen',
        color: 'violet',
        description: 'Copywriting, editing and content workflows'
    },
    {
        name: 'Image Generation',
        slug: 'images',
        icon: 'image',
        color: 'pink',
        description: 'Generate and edit visual assets'
    },
    {
        name: 'Video AI',
        slug: 'video',
        icon: 'video',
        color: 'orange',
        description: 'Create and edit video with AI'
    },
    {
        name: 'AI Chatbots',
        slug: 'chatbots',
        icon: 'chat',
        color: 'blue',
        description: 'Conversational assistants and support'
    },
    {
        name: 'Automation',
        slug: 'automation',
        icon: 'workflow',
        color: 'green',
        description: 'Connect apps and automate workflows'
    },
    {
        name: 'Coding',
        slug: 'coding',
        icon: 'code',
        color: 'indigo',
        description: 'Build and understand software'
    },
    {
        name: 'Research',
        slug: 'research',
        icon: 'search',
        color: 'cyan',
        description: 'Find and synthesize information'
    },
    {
        name: 'Voice AI',
        slug: 'voice',
        icon: 'audio',
        color: 'rose',
        description: 'Speech, transcription and voice agents'
    },
    {
        name: 'Analytics',
        slug: 'analytics',
        icon: 'chart',
        color: 'amber',
        description: 'Turn data into insights'
    },
    {
        name: 'AI Consulting',
        slug: 'consulting',
        icon: 'brief',
        color: 'slate',
        description: 'Plan and implement AI solutions'
    }
];
export const kinds = [
    'tool',
    'agent',
    'agency',
    'expert',
    'automation',
    'job',
    'course'
];
export const kindLabels = {
    tool: 'AI Tools',
    agent: 'AI Agents',
    agency: 'AI Agencies',
    expert: 'AI Experts',
    automation: 'Automations',
    job: 'AI Jobs',
    course: 'AI Courses'
};
export const kindRoutes = {
    tool: '/tools',
    agent: '/agents',
    agency: '/agencies',
    expert: '/experts',
    automation: '/automations',
    job: '/jobs',
    course: '/courses'
};
export const industries = [
    {
        slug: 'healthcare',
        name: 'Healthcare',
        description: 'Administrative workflows, scheduling and support.'
    },
    {
        slug: 'ecommerce',
        name: 'E-commerce',
        description: 'Product content, customer service and commerce.'
    },
    {
        slug: 'education',
        name: 'Education',
        description: 'Learning resources and administrative support.'
    },
    {
        slug: 'finance',
        name: 'Financial Services',
        description: 'Reporting, operations and document workflows.'
    },
    {
        slug: 'real-estate',
        name: 'Real Estate',
        description: 'Listing content, lead handling and research.'
    },
    {
        slug: 'marketing',
        name: 'Marketing',
        description: 'Campaign creation, research and reporting.'
    },
    {
        slug: 'software',
        name: 'Software',
        description: 'Developer assistance and technical workflows.'
    },
    {
        slug: 'professional-services',
        name: 'Professional Services',
        description: 'Client communication and internal processes.'
    }
];
export const categoryName = (slug)=>categories.find((c)=>c.slug === slug)?.name ?? slug;
export const slugify = (s)=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
export const seed = [
    [
        'ChatGPT',
        'tool',
        'chatbots',
        'A versatile AI assistant for writing, research, analysis and everyday problem-solving.',
        'https://chatgpt.com',
        'Freemium',
        'Assistant,Writing,Research',
        'professional-services',
        1
    ],
    [
        'Claude',
        'tool',
        'writing',
        'An AI assistant for thoughtful writing, document analysis and complex reasoning.',
        'https://claude.ai',
        'Freemium',
        'Writing,Analysis,Assistant',
        'professional-services',
        1
    ],
    [
        'Midjourney',
        'tool',
        'images',
        'Create distinctive visual concepts and artwork from text prompts.',
        'https://www.midjourney.com',
        'Paid',
        'Image,Design,Art',
        'marketing',
        1
    ],
    [
        'Perplexity',
        'tool',
        'research',
        'An answer engine for exploring questions with linked sources and follow-up research.',
        'https://www.perplexity.ai',
        'Freemium',
        'Research,Search,Answers',
        'professional-services',
        1
    ],
    [
        'GitHub Copilot',
        'tool',
        'coding',
        'An AI coding assistant that helps developers write and understand code in their editor.',
        'https://github.com/features/copilot',
        'Freemium',
        'Code,Developer,IDE',
        'software',
        1
    ],
    [
        'Canva Magic Studio',
        'tool',
        'images',
        'A collection of AI-assisted design features for creating visual content.',
        'https://www.canva.com/magic-studio/',
        'Freemium',
        'Design,Image,Marketing',
        'marketing',
        1
    ],
    [
        'Notion AI',
        'tool',
        'writing',
        'Search workspace knowledge and draft or summarize content inside Notion.',
        'https://www.notion.so/product/ai',
        'Paid',
        'Documents,Productivity,Writing',
        'professional-services'
    ],
    [
        'Runway',
        'tool',
        'video',
        'Generate and edit video using creative AI tools for production teams.',
        'https://runwayml.com',
        'Freemium',
        'Video,Editing,Creative',
        'marketing'
    ],
    [
        'ElevenLabs',
        'tool',
        'voice',
        'Generate natural speech and build voice-enabled experiences.',
        'https://elevenlabs.io',
        'Freemium',
        'Voice,Speech,Audio',
        'marketing'
    ],
    [
        'Zapier',
        'tool',
        'automation',
        'Connect applications and automate recurring work with visual workflows.',
        'https://zapier.com',
        'Freemium',
        'No-code,Integrations,Workflow',
        'professional-services'
    ],
    [
        'n8n',
        'tool',
        'automation',
        'Build flexible workflows with integrations, code and AI components.',
        'https://n8n.io',
        'Freemium',
        'Workflow,Integrations,Agents',
        'software'
    ],
    [
        'Make',
        'tool',
        'automation',
        'Design visual scenarios that connect apps and automate business processes.',
        'https://www.make.com',
        'Freemium',
        'No-code,Workflow,Integrations',
        'ecommerce'
    ],
    [
        'Cursor',
        'tool',
        'coding',
        'An AI-powered code editor for working across a software project.',
        'https://cursor.com',
        'Freemium',
        'Code,Editor,Developer',
        'software'
    ],
    [
        'Descript',
        'tool',
        'video',
        'Edit audio and video using a text-based editing workflow.',
        'https://www.descript.com',
        'Freemium',
        'Video,Audio,Editing',
        'marketing'
    ],
    [
        'Synthesia',
        'tool',
        'video',
        'Create presenter-led videos using AI avatars and generated speech.',
        'https://www.synthesia.io',
        'Paid',
        'Video,Training,Avatars',
        'education'
    ],
    [
        'Adobe Firefly',
        'tool',
        'images',
        'Generate and edit visual assets with creative AI features.',
        'https://firefly.adobe.com',
        'Freemium',
        'Image,Design,Creative',
        'marketing'
    ],
    [
        'Grammarly',
        'tool',
        'writing',
        'Improve clarity and tone in written communication.',
        'https://www.grammarly.com',
        'Freemium',
        'Writing,Editing,Grammar',
        'education'
    ],
    [
        'Jasper',
        'tool',
        'writing',
        'Draft and adapt marketing content with brand-focused tools.',
        'https://www.jasper.ai',
        'Paid',
        'Writing,Marketing,Brand',
        'marketing'
    ],
    [
        'Otter.ai',
        'tool',
        'voice',
        'Capture meeting notes and searchable transcripts.',
        'https://otter.ai',
        'Freemium',
        'Transcription,Meetings,Voice',
        'professional-services'
    ],
    [
        'Deepgram',
        'tool',
        'voice',
        'Speech recognition and voice APIs for application developers.',
        'https://deepgram.com',
        'Paid',
        'Speech,API,Transcription',
        'software'
    ],
    [
        'Dify',
        'tool',
        'chatbots',
        'Build and deploy LLM-powered applications and conversational workflows.',
        'https://dify.ai',
        'Freemium',
        'Chatbot,LLM,Workflow',
        'software'
    ],
    [
        'Voiceflow',
        'tool',
        'chatbots',
        'Design conversational assistants for web and voice channels.',
        'https://www.voiceflow.com',
        'Freemium',
        'Chatbot,Voice,Design',
        'professional-services'
    ],
    [
        'Langflow',
        'tool',
        'automation',
        'Build visual AI application flows and connect model components.',
        'https://www.langflow.org',
        'Free',
        'LLM,Workflow,Agents',
        'software'
    ],
    [
        'Elicit',
        'tool',
        'research',
        'Support literature discovery and research workflows.',
        'https://elicit.com',
        'Freemium',
        'Research,Studies,Analysis',
        'education'
    ],
    [
        'Consensus',
        'tool',
        'research',
        'Search scientific papers and explore research findings.',
        'https://consensus.app',
        'Freemium',
        'Research,Science,Search',
        'education'
    ],
    [
        'Julius AI',
        'tool',
        'analytics',
        'Explore datasets and create charts using conversational analysis.',
        'https://julius.ai',
        'Freemium',
        'Data,Analytics,Charts',
        'finance'
    ],
    [
        'Rows',
        'tool',
        'analytics',
        'Work with data and build spreadsheet-based reports.',
        'https://rows.com',
        'Freemium',
        'Data,Spreadsheet,Reporting',
        'finance'
    ],
    [
        'Replit',
        'tool',
        'coding',
        'Build and run applications in a cloud development environment.',
        'https://replit.com',
        'Freemium',
        'Code,Apps,Developer',
        'software'
    ],
    [
        'Reception One',
        'agent',
        'voice',
        'Example voice agent for answering inquiries and routing appointments.',
        '',
        'Custom',
        'Voice,Reception,Scheduling',
        'healthcare'
    ],
    [
        'Pipeline Buddy',
        'agent',
        'automation',
        'Example sales agent for qualifying leads and updating a CRM.',
        '',
        'Custom',
        'Sales,CRM,Agent',
        'real-estate'
    ],
    [
        'SupportMate',
        'agent',
        'chatbots',
        'Example support agent for answering routine customer questions.',
        '',
        'Custom',
        'Support,Chatbot,Agent',
        'ecommerce'
    ],
    [
        'Orbit AI Studio',
        'agency',
        'automation',
        'Example agency for workflow discovery, automation and CRM integrations.',
        '',
        'Custom',
        'Agency,CRM,Automation',
        'professional-services'
    ],
    [
        'Northstar Intelligence',
        'agency',
        'consulting',
        'Example consulting team for AI strategy and implementation planning.',
        '',
        'Custom',
        'Agency,Strategy,Consulting',
        'finance'
    ],
    [
        'Avery Morgan',
        'expert',
        'automation',
        'Example specialist in workflow architecture and business integrations.',
        '',
        'Custom',
        'Expert,n8n,CRM',
        'professional-services'
    ],
    [
        'Lead to CRM',
        'automation',
        'automation',
        'Example workflow template for routing form submissions into a CRM.',
        '',
        'Paid',
        'n8n,Leads,CRM',
        'real-estate'
    ],
    [
        'AI Automation Foundations',
        'course',
        'automation',
        'Example introductory course covering triggers, integrations and workflow testing.',
        '',
        'Paid',
        'Course,Beginner,Workflow',
        'education'
    ],
    [
        'AI Automation Specialist',
        'job',
        'automation',
        'Example remote role building and maintaining business automation workflows.',
        '',
        'Custom',
        'Remote,Full-time,n8n',
        'software'
    ]
];

// Extra clearly-labelled sample listings so every directory has something to show.
seed.push(
  ['Lumen Works','agency','chatbots','Example studio designing support assistants with careful human handoff.','','Custom','Agency,Chatbot,Support','ecommerce'],
  ['Fieldnote Labs','agency','analytics','Example data team building reporting pipelines and plain-language dashboards.','','Custom','Agency,Data,Reporting','healthcare'],
  ['Priya Raman','expert','consulting','Example advisor for AI readiness reviews, pilot design and team training.','','Custom','Expert,Strategy,Training','finance'],
  ['Mateo Silva','expert','coding','Example engineer integrating language models into existing products.','','Custom','Expert,LLM,APIs','software'],
  ['Hana Okafor','expert','voice','Example conversation designer for voice assistants and call flows.','','Custom','Expert,Voice,Design','healthcare'],
  ['Ledger Scout','agent','analytics','Example finance agent that flags unusual entries for human review.','','Custom','Finance,Review,Agent','finance'],
  ['Tutor Lane','agent','chatbots','Example study assistant that answers course questions from approved material.','','Custom','Education,Assistant,Agent','education'],
  ['Inbox to Brief','automation','writing','Example workflow that turns long email threads into a short daily brief.','','Paid','Email,Summary,Workflow','professional-services'],
  ['Order Desk Sync','automation','automation','Example workflow keeping orders, stock and support tickets aligned.','','Paid','Orders,Sync,Workflow','ecommerce'],
  ['Prompting for Teams','course','writing','Example workshop on reusable prompts, review habits and shared standards.','','Paid','Course,Writing,Teams','marketing'],
  ['Voice Agent Bootcamp','course','voice','Example course on designing, testing and launching a phone assistant.','','Paid','Course,Voice,Agents','software'],
  ['Conversation Designer','job','chatbots','Example contract role writing and testing assistant dialogue.','','Custom','Contract,Chatbot,Writing','ecommerce'],
  ['AI Solutions Consultant','job','consulting','Example hybrid role scoping pilots with client teams.','','Custom','Hybrid,Consulting,Strategy','professional-services']
);
