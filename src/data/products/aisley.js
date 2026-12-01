// src/data/products/aisley.js
const aisley = {
  id: 'aisley',
  title: 'Aisley',
  subtitle: 'Signed, tamper-evident receipts for AI-agent activity. A B2B startup I co-founded (Jun. to Sep. 2026).',
  href: '/products/aisley',
  heroImage: '/AisleyHero.png',
  tags: ['AI Agents', 'B2B', 'Startup', 'Full-Stack', 'APIs & SDKs'],

  blocks: {
    overviewText:
      'Aisley gave startups verifiable records of what their AI agents did. Every model call, tool action, policy decision and human approval became a signed, tamper-evident receipt, so a team could show exactly what happened when a model error or hallucination created legal or operational risk, without storing raw sensitive data. I co-founded Aisley in Toronto as Co-Founder, Product & Engineering, building the product alongside my co-founder from June to September 2026.',

    problemAudience: [
      { k: 'Problem', v: 'When an AI agent makes a mistake, companies need proof of what the model saw, which tools it called, which policies applied and who approved the action.' },
      { k: 'Audience', v: 'Startups putting AI agents into real workflows, such as customer-support refunds.' },
    ],

    features: [
      'Signed, tamper-evident receipts for model calls, tool actions, policy decisions and approvals',
      'TypeScript and Python SDKs with OpenAI and Anthropic integrations',
      'Privacy-conscious local hashing, so raw sensitive data is never stored',
      'Verification APIs, a dashboard, a CLI and JSON audit exports',
    ],

    howItWorks: [
      { k: 'Capture', v: 'SDKs record model and tool calls and hash inputs and outputs locally' },
      { k: 'Sign', v: 'Deterministic serialization, SHA-256 hashing, Ed25519 signing and receipt chaining' },
      { k: 'Ingest', v: 'Authenticated ingestion APIs with idempotent retries and replay detection' },
      { k: 'Verify', v: 'Verification APIs, a Next.js/PostgreSQL dashboard and JSON audit exports' },
    ],

    skillsTools: [
      { k: 'Product', v: 'Customer discovery, MVP scoping, product demos, prioritizing with a co-founder' },
      { k: 'Engineering', v: 'API and SDK design, cryptographic signing, automated testing' },
      { k: 'Stack', v: 'TypeScript, Python, Next.js, PostgreSQL, Docker, AWS, Terraform' },
    ],

    keyWork: [
      'Defined the receipt contract covering model calls, tool actions, policy decisions and approval evidence.',
      'Built TypeScript and Python SDKs plus authenticated ingestion and verification APIs.',
      'Shipped a Next.js/PostgreSQL dashboard, a CLI, OpenAI and Anthropic integrations, Docker packaging and AWS Terraform infrastructure.',
      'Demonstrated the full flow with customer-support refund workflow examples.',
      'Maintained 414 passing automated tests across TypeScript and Python.',
    ],

    results: [
      'Built and demoed the MVP to multiple prospective companies.',
      'Ran discovery with 5 companies on expanding into compliance, then rejected the expansion after finding lower-cost incumbents and kept the MVP focused on verifiable AI-agent records.',
      'Wound the company down in September 2026.',
    ],
  },
}

export default aisley
