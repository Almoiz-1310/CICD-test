import {
  AssetType,
  AssetStatus,
  UserRole,
  ReviewStatus,
} from '@/generated/prisma/client';
import { prisma } from '../lib/db';

const DEPARTMENTS = [
  'Sales',
  'Legal',
  'Customer Success',
  'Finance',
  'Engineering',
] as const;

const EXTRA_USERS = [
  { email: 'priya.r@fulcrum.test', name: 'Priya R.', dept: 'Legal' },
  { email: 'lina.t@fulcrum.test', name: 'Lina T.', dept: 'Finance' },
  { email: 'marco.d@fulcrum.test', name: 'Marco D.', dept: 'Engineering' },
  { email: 'alex.k@fulcrum.test', name: 'Alex K.', dept: 'Sales' },
  {
    email: 'jordan.m@fulcrum.test',
    name: 'Jordan M.',
    dept: 'Customer Success',
  },
  { email: 'sam.w@fulcrum.test', name: 'Sam W.', dept: 'Finance' },
  { email: 'taylor.h@fulcrum.test', name: 'Taylor H.', dept: 'Sales' },
  { email: 'riley.n@fulcrum.test', name: 'Riley N.', dept: 'Engineering' },
];

type AssetTemplate = {
  name: string;
  type: AssetType;
  status: AssetStatus;
  purpose: string;
  dept: (typeof DEPARTMENTS)[number];
  tool: 'Claude' | 'n8n';
  systems: string[];
  maturity?: number;
  minutesPerRun?: number;
  runsPerWeek?: number;
  retroactive?: boolean;
};

const ASSET_TEMPLATES: AssetTemplate[] = [
  // Polished (20)
  {
    name: 'Fathom → Salesforce sync',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Pushes Fathom call summaries into Salesforce opportunity records after each recorded meeting.',
    dept: 'Sales',
    tool: 'n8n',
    systems: ['Fathom', 'Salesforce'],
    maturity: 5,
    minutesPerRun: 15,
    runsPerWeek: 40,
  },
  {
    name: 'Contract intake classifier',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Routes incoming contracts to the correct Legal reviewer based on risk tier and jurisdiction.',
    dept: 'Legal',
    tool: 'n8n',
    systems: ['Google Drive', 'Jira'],
    maturity: 4,
    minutesPerRun: 8,
    runsPerWeek: 25,
  },
  {
    name: 'BQ revenue dashboard',
    type: 'microsite',
    status: 'approved',
    purpose:
      'Self-serve revenue dashboard on BigQuery with daily refresh for Finance stakeholders.',
    dept: 'Finance',
    tool: 'Claude',
    systems: ['BigQuery'],
    maturity: 4,
    minutesPerRun: 20,
    runsPerWeek: 30,
  },
  {
    name: 'Release notes generator',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Compiles merged GitHub PRs into customer-facing release note drafts on tag push.',
    dept: 'Engineering',
    tool: 'n8n',
    systems: ['GitHub', 'Slack'],
    maturity: 4,
    minutesPerRun: 25,
    runsPerWeek: 4,
  },
  {
    name: 'Forecast copilot skill',
    type: 'skill',
    status: 'approved',
    purpose:
      'Conversational skill for finance forecasting queries in the Finance Slack workspace.',
    dept: 'Finance',
    tool: 'Claude',
    systems: ['Slack', 'BigQuery'],
    maturity: 3,
    minutesPerRun: 10,
    runsPerWeek: 35,
  },
  {
    name: 'Onboarding email sequence',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Seven-step onboarding email sequence personalized by plan type and primary use case.',
    dept: 'Customer Success',
    tool: 'n8n',
    systems: ['HubSpot'],
    maturity: 4,
    minutesPerRun: 5,
    runsPerWeek: 50,
  },
  {
    name: 'Deal scoring enrichment',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Nightly enrichment of open Salesforce opportunities with ML-derived close likelihood scores.',
    dept: 'Sales',
    tool: 'n8n',
    systems: ['Salesforce', 'BigQuery'],
    maturity: 5,
    minutesPerRun: 2,
    runsPerWeek: 7,
  },
  {
    name: 'NDA clause checker',
    type: 'skill',
    status: 'approved',
    purpose:
      'Reviews NDA drafts against Fulcrum standard clauses and flags non-standard terms.',
    dept: 'Legal',
    tool: 'Claude',
    systems: ['Google Docs'],
    maturity: 3,
    minutesPerRun: 12,
    runsPerWeek: 15,
  },
  {
    name: 'Support macro suggester',
    type: 'skill',
    status: 'approved',
    purpose:
      'Suggests Zendesk macros and tags from ticket body text for tier-1 agents.',
    dept: 'Customer Success',
    tool: 'Claude',
    systems: ['Zendesk'],
    maturity: 3,
    minutesPerRun: 3,
    runsPerWeek: 120,
  },
  {
    name: 'Expense report assistant',
    type: 'business_artifact',
    status: 'approved',
    purpose:
      'Structured prompt pack and checklist for AI-assisted expense report review.',
    dept: 'Finance',
    tool: 'Claude',
    systems: ['Concur'],
    maturity: 2,
    minutesPerRun: 8,
    runsPerWeek: 20,
  },
  {
    name: 'Incident comms template pack',
    type: 'business_artifact',
    status: 'approved',
    purpose:
      'Pre-approved status page and customer email templates for SEV1–SEV3 incidents.',
    dept: 'Engineering',
    tool: 'Claude',
    systems: ['Slack', 'PagerDuty'],
    maturity: 3,
    minutesPerRun: 30,
    runsPerWeek: 2,
  },
  {
    name: 'Lead routing workflow',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Assigns inbound leads to AEs by territory, segment, and current capacity.',
    dept: 'Sales',
    tool: 'n8n',
    systems: ['Salesforce', 'Slack'],
    maturity: 4,
    minutesPerRun: 4,
    runsPerWeek: 80,
  },
  {
    name: 'Churn risk digest',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Weekly digest of at-risk accounts from product usage signals to CS owners.',
    dept: 'Customer Success',
    tool: 'n8n',
    systems: ['BigQuery', 'Slack'],
    maturity: 4,
    minutesPerRun: 15,
    runsPerWeek: 1,
  },
  {
    name: 'SOC2 evidence collector',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Pulls access logs and config snapshots into the compliance evidence folder.',
    dept: 'Engineering',
    tool: 'n8n',
    systems: ['GitHub', 'Okta'],
    maturity: 5,
    minutesPerRun: 45,
    runsPerWeek: 1,
  },
  {
    name: 'Pricing FAQ microsite',
    type: 'microsite',
    status: 'approved',
    purpose:
      'Internal pricing and packaging FAQ for Sales and CS with approved talking points.',
    dept: 'Sales',
    tool: 'Claude',
    systems: [],
    maturity: 2,
    minutesPerRun: 5,
    runsPerWeek: 60,
  },
  {
    name: 'RFP response assistant',
    type: 'skill',
    status: 'approved',
    purpose:
      'Drafts first-pass RFP answers from approved knowledge base snippets.',
    dept: 'Sales',
    tool: 'Claude',
    systems: ['Google Drive'],
    maturity: 3,
    minutesPerRun: 60,
    runsPerWeek: 3,
  },
  {
    name: 'Vendor security questionnaire',
    type: 'business_artifact',
    status: 'approved',
    purpose:
      'Standard answers library for vendor security reviews with Legal pre-approval.',
    dept: 'Legal',
    tool: 'Claude',
    systems: [],
    maturity: 3,
    minutesPerRun: 40,
    runsPerWeek: 2,
  },
  {
    name: 'Payroll anomaly notifier',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Flags payroll batch rows that deviate from expected ranges before submission.',
    dept: 'Finance',
    tool: 'n8n',
    systems: ['Workday', 'Slack'],
    maturity: 4,
    minutesPerRun: 10,
    runsPerWeek: 2,
  },
  {
    name: 'API deprecation announcer',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Notifies integrators of upcoming API deprecations based on sunset calendar.',
    dept: 'Engineering',
    tool: 'n8n',
    systems: ['GitHub', 'Email'],
    maturity: 3,
    minutesPerRun: 5,
    runsPerWeek: 1,
  },
  {
    name: 'QBR deck builder',
    type: 'interactive_prototype',
    status: 'approved',
    purpose:
      'Prototype flow to assemble quarterly business review slides from CRM and usage data.',
    dept: 'Customer Success',
    tool: 'Claude',
    systems: ['Salesforce', 'BigQuery'],
    maturity: 3,
    minutesPerRun: 90,
    runsPerWeek: 4,
  },

  // Active (12)
  {
    name: 'CS ticket triage agent',
    type: 'skill',
    status: 'submitted',
    purpose:
      'LLM agent that tags, prioritizes, and suggests first responses on inbound Zendesk tickets.',
    dept: 'Customer Success',
    tool: 'Claude',
    systems: ['Zendesk'],
    maturity: 2,
  },
  {
    name: 'Competitive battlecard generator',
    type: 'skill',
    status: 'submitted',
    purpose:
      'Generates draft battlecards from public competitor pages and internal win/loss notes.',
    dept: 'Sales',
    tool: 'Claude',
    systems: ['Google Drive'],
    maturity: 2,
  },
  {
    name: 'Legal hold notifier',
    type: 'n8n_workflow',
    status: 'submitted',
    purpose:
      'Workflow to notify custodians when a legal hold is placed on their mailbox or drives.',
    dept: 'Legal',
    tool: 'n8n',
    systems: ['Google Workspace'],
    maturity: 2,
  },
  {
    name: 'Cap table what-if model',
    type: 'interactive_prototype',
    status: 'submitted',
    purpose:
      'Spreadsheet-linked prototype for dilution scenarios used by Finance leadership.',
    dept: 'Finance',
    tool: 'Claude',
    systems: ['Google Sheets'],
    maturity: 2,
  },
  {
    name: 'Flaky test triage bot',
    type: 'skill',
    status: 'submitted',
    purpose:
      'Summarizes flaky CI failures and suggests likely root causes from recent diffs.',
    dept: 'Engineering',
    tool: 'Claude',
    systems: ['GitHub Actions'],
    maturity: 2,
  },
  {
    name: 'Partner portal FAQ bot',
    type: 'skill',
    status: 'submitted',
    purpose:
      'Answers partner program questions from the partner handbook — active pilot in Sales.',
    dept: 'Sales',
    tool: 'Claude',
    systems: ['Notion'],
    maturity: 1,
  },
  {
    name: 'Invoice matching helper',
    type: 'n8n_workflow',
    status: 'submitted',
    purpose:
      'Matches vendor invoices to PO lines and routes exceptions to AP reviewers.',
    dept: 'Finance',
    tool: 'n8n',
    systems: ['NetSuite'],
    maturity: 2,
  },
  {
    name: 'Escalation playbook skill',
    type: 'skill',
    status: 'submitted',
    purpose:
      'Guides CS agents through escalation criteria and required data capture.',
    dept: 'Customer Success',
    tool: 'Claude',
    systems: ['Zendesk'],
    maturity: 2,
  },
  {
    name: 'Patent prior-art scan',
    type: 'business_artifact',
    status: 'submitted',
    purpose:
      'Structured research template for preliminary prior-art review before outside counsel.',
    dept: 'Legal',
    tool: 'Claude',
    systems: [],
    maturity: 1,
  },
  {
    name: 'Sprint retro facilitator',
    type: 'skill',
    status: 'submitted',
    purpose:
      'Facilitates async sprint retros from Jira metrics and team prompts.',
    dept: 'Engineering',
    tool: 'Claude',
    systems: ['Jira'],
    maturity: 2,
  },
  {
    name: 'Territory planning assistant',
    type: 'business_artifact',
    status: 'submitted',
    purpose:
      'Analyzes territory coverage gaps using CRM account density — in active use by Sales ops.',
    dept: 'Sales',
    tool: 'Claude',
    systems: ['Salesforce'],
    maturity: 2,
  },
  {
    name: 'Renewal risk explainer',
    type: 'skill',
    status: 'submitted',
    purpose:
      'Explains renewal risk factors in plain language for CSM prep calls.',
    dept: 'Customer Success',
    tool: 'Claude',
    systems: ['Salesforce'],
    maturity: 2,
  },

  // In review (5)
  {
    name: 'Jira sprint summarizer',
    type: 'n8n_workflow',
    status: 'under_review',
    purpose:
      'End-of-sprint summary from Jira tickets and merged PR activity posted to #eng-updates.',
    dept: 'Engineering',
    tool: 'n8n',
    systems: ['Jira', 'Slack'],
    maturity: 3,
  },
  {
    name: 'Slack → PagerDuty bridge',
    type: 'n8n_workflow',
    status: 'under_review',
    purpose:
      'Creates PagerDuty incidents from specific Slack alert emoji reactions.',
    dept: 'Engineering',
    tool: 'n8n',
    systems: ['Slack', 'PagerDuty'],
    maturity: 3,
  },
  {
    name: 'Customer quote builder',
    type: 'interactive_prototype',
    status: 'under_review',
    purpose:
      'Prototype for generating list-price quotes with discount guardrails.',
    dept: 'Sales',
    tool: 'Claude',
    systems: ['Salesforce'],
    maturity: 2,
  },
  {
    name: 'GDPR DSAR tracker',
    type: 'n8n_workflow',
    status: 'under_review',
    purpose:
      'Tracks data subject access requests through intake, fulfillment, and closure.',
    dept: 'Legal',
    tool: 'n8n',
    systems: ['Jira'],
    maturity: 3,
  },
  {
    name: 'Usage anomaly dashboard',
    type: 'microsite',
    status: 'under_review',
    purpose:
      'Internal dashboard surfacing unusual product usage spikes by account.',
    dept: 'Customer Success',
    tool: 'Claude',
    systems: ['BigQuery'],
    maturity: 2,
  },

  // Approved — awaiting activation (2)
  {
    name: 'Board metrics pack',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Assembles monthly board metrics from Finance systems into a single slide deck export.',
    dept: 'Finance',
    tool: 'n8n',
    systems: ['BigQuery', 'Google Slides'],
    maturity: 4,
  },
  {
    name: 'SE demo environment reset',
    type: 'n8n_workflow',
    status: 'approved',
    purpose:
      'Resets Sales Engineering sandbox tenants to a known-good demo state nightly.',
    dept: 'Sales',
    tool: 'n8n',
    systems: ['Internal API'],
    maturity: 3,
  },

  // Changes requested (3)
  {
    name: 'HR policy Q&A bot',
    type: 'skill',
    status: 'rework_requested',
    purpose: 'Answers common HR policy questions from the employee handbook.',
    dept: 'Customer Success',
    tool: 'Claude',
    systems: ['Notion'],
    maturity: 2,
  },
  {
    name: 'Webhook retry orchestrator',
    type: 'n8n_workflow',
    status: 'rework_requested',
    purpose:
      'Retries failed outbound webhooks with exponential backoff and dead-letter queue.',
    dept: 'Engineering',
    tool: 'n8n',
    systems: ['Internal API'],
    maturity: 3,
  },
  {
    name: 'Commission statement explainer',
    type: 'skill',
    status: 'rework_requested',
    purpose: 'Explains commission statement line items for Sales reps.',
    dept: 'Sales',
    tool: 'Claude',
    systems: ['Salesforce'],
    maturity: 2,
  },

  // Rejected (3)
  {
    name: 'NDA review bot (v1)',
    type: 'skill',
    status: 'rework_requested',
    purpose:
      'Initial NDA bot rejected pending data residency review for EU contracts.',
    dept: 'Legal',
    tool: 'Claude',
    systems: ['Google Docs'],
    maturity: 1,
  },
  {
    name: 'Public GPT mirror',
    type: 'interactive_prototype',
    status: 'rework_requested',
    purpose:
      'Rejected — cannot expose internal prompts on public model endpoints.',
    dept: 'Engineering',
    tool: 'Claude',
    systems: [],
    maturity: 1,
  },
  {
    name: 'Auto-send cold email',
    type: 'n8n_workflow',
    status: 'rework_requested',
    purpose:
      'Rejected — outbound email automation requires additional Legal and Marketing approval.',
    dept: 'Sales',
    tool: 'n8n',
    systems: ['Salesforce', 'Email'],
    maturity: 1,
  },

  // Deprecated (5)
  {
    name: 'Legacy churn model (2024)',
    type: 'n8n_workflow',
    status: 'decommissioned',
    purpose: 'Superseded by Churn risk digest; decommissioned Q1 2026.',
    dept: 'Customer Success',
    tool: 'n8n',
    systems: ['BigQuery'],
    maturity: 3,
  },
  {
    name: 'Manual CSV importer',
    type: 'n8n_workflow',
    status: 'decommissioned',
    purpose: 'One-off CSV import workflow retired after native ETL launch.',
    dept: 'Finance',
    tool: 'n8n',
    systems: ['SFTP'],
    maturity: 2,
  },
  {
    name: 'GPT-3.5 FAQ experiment',
    type: 'skill',
    status: 'decommissioned',
    purpose:
      'Early FAQ experiment retired when Claude Desktop became standard.',
    dept: 'Sales',
    tool: 'Claude',
    systems: [],
    maturity: 1,
  },
  {
    name: '2023 pricing calculator',
    type: 'microsite',
    status: 'decommissioned',
    purpose: 'Old pricing microsite replaced by Pricing FAQ microsite.',
    dept: 'Sales',
    tool: 'Claude',
    systems: [],
    maturity: 1,
  },
  {
    name: 'Prototype-only design tokens',
    type: 'plugin',
    status: 'decommissioned',
    purpose: 'Exploratory design tokens — out of V1 scope per Q-8.',
    dept: 'Engineering',
    tool: 'Claude',
    systems: [],
    maturity: 1,
  },

  // Draft (2) — visible to reviewers only
  {
    name: 'Incident RCA drafter',
    type: 'skill',
    status: 'draft',
    purpose: 'Draft RCA documents from incident timelines — not yet submitted.',
    dept: 'Engineering',
    tool: 'Claude',
    systems: ['PagerDuty', 'Jira'],
    maturity: 1,
  },
  {
    name: 'Benefits enrollment helper',
    type: 'business_artifact',
    status: 'draft',
    purpose: 'Open enrollment Q&A pack — draft only.',
    dept: 'Customer Success',
    tool: 'Claude',
    systems: [],
    maturity: 1,
  },
];

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

function pickOwner(
  index: number,
  owners: { id: string; email: string; deptId: string }[],
  deptId: string
) {
  const inDept = owners.filter((o) => o.deptId === deptId);
  const pool = inDept.length > 0 ? inDept : owners;
  return pool[index % pool.length];
}

async function main() {
  const departments = await Promise.all(
    DEPARTMENTS.map((name) =>
      prisma.department.upsert({
        where: { name },
        update: {},
        create: { name },
      })
    )
  );
  const deptMap = Object.fromEntries(departments.map((d) => [d.name, d.id]));

  const coreUsers = await Promise.all([
    prisma.user.upsert({
      where: { email: 'gabe.s@fulcrum.test' },
      update: {},
      create: {
        email: 'gabe.s@fulcrum.test',
        name: 'Gabe S.',
        role: UserRole.employee,
        departmentId: deptMap.Sales,
      },
    }),
    prisma.user.upsert({
      where: { email: 'reviewer@fulcrum.test' },
      update: {},
      create: {
        email: 'reviewer@fulcrum.test',
        name: 'COE Reviewer',
        role: UserRole.reviewer,
        departmentId: deptMap.Engineering,
      },
    }),
    prisma.user.upsert({
      where: { email: 'admin@fulcrum.test' },
      update: {},
      create: {
        email: 'admin@fulcrum.test',
        name: 'COE Admin',
        role: UserRole.coe_admin,
        departmentId: deptMap.Engineering,
      },
    }),
    ...EXTRA_USERS.map((u) =>
      prisma.user.upsert({
        where: { email: u.email },
        update: {},
        create: {
          email: u.email,
          name: u.name,
          role: UserRole.employee,
          departmentId: deptMap[u.dept],
        },
      })
    ),
  ]);

  const [gabe, reviewer, admin] = coreUsers;
  const owners = coreUsers
    .filter((u) => u.role === UserRole.employee)
    .map((u) => ({
      id: u.id,
      email: u.email!,
      deptId: u.departmentId!,
    }));

  await prisma.reviewComment.deleteMany();
  await prisma.review.deleteMany();
  await prisma.runRecord.deleteMany();
  await prisma.asset.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.kpiSnapshot.deleteMany();
  await prisma.userTrainingCompletion.deleteMany();
  await prisma.governanceContent.deleteMany();

  await prisma.governanceContent.createMany({
    data: [
      {
        sectionKey: 'policies',
        title: 'COE Policies',
        version: '1.0.0',
        content: `All AI assets must comply with Fulcrum Responsible AI policy, data classification, and the approved-tool list (V1: Claude Desktop, n8n).

- No customer PII in non-approved third-party models
- Production assets require owner and COE reviewer
- High-risk use cases need Legal and Security sign-off`,
        updatedById: reviewer.id,
      },
      {
        sectionKey: 'approval_process',
        title: 'Asset Approval Process',
        version: '1.0.0',
        content: `1. Build in Claude Desktop (AI OS) with \`context.md\` + \`testing-report.md\`
2. Submit via portal → GitHub PR (code-bearing assets)
3. CI/CD gates (credential scan, lint, AI review)
4. COE reviewer HITL approval
5. Activation → catalog \`approved\` state`,
        updatedById: reviewer.id,
      },
    ],
  });

  await prisma.trainingModule.deleteMany();
  await prisma.trainingModule.createMany({
    data: [
      {
        title: 'Responsible AI at Fulcrum',
        track: 'Governance',
        externalUrl: '/governance',
        requiredForTypes: [],
        sortOrder: 0,
      },
      {
        title: 'Building with Claude Desktop',
        track: 'Claude',
        externalUrl: 'https://www.anthropic.com/team',
        requiredForTypes: [
          AssetType.n8n_workflow,
          AssetType.business_artifact,
          AssetType.skill,
          AssetType.plugin,
        ],
        sortOrder: 1,
      },
      {
        title: 'n8n Workflow Creation & Submission',
        track: 'n8n',
        externalUrl: 'https://docs.n8n.io',
        requiredForTypes: [AssetType.n8n_workflow],
        sortOrder: 2,
      },
    ],
  });

  const modules = await prisma.trainingModule.findMany();
  await prisma.userTrainingCompletion.createMany({
    data: coreUsers
      .filter((u) => u.role === UserRole.employee)
      .flatMap((user) =>
        modules.map((m) => ({ userId: user.id, moduleId: m.id }))
      ),
    skipDuplicates: true,
  });

  let approvedCount = 0;
  let totalHoursBaseline = 0;
  const maturityScores: number[] = [];
  const deptIdsWithApproved = new Set<string>();

  for (let i = 0; i < ASSET_TEMPLATES.length; i++) {
    const t = ASSET_TEMPLATES[i];
    const owner = pickOwner(i, owners, deptMap[t.dept]);
    const submitted = daysAgo(14 + (i % 30));
    const hasDocs = !['draft', 'submitted'].includes(t.status);

    const asset = await prisma.asset.create({
      data: {
        name: t.name,
        type: t.type,
        status: t.status,
        purpose: t.purpose,
        systemsTouched: t.systems,
        credentialsRequired:
          t.type === 'n8n_workflow'
            ? 'Org-level API credentials — scoped per integration'
            : null,
        manualTimeMinutesPerRun: t.minutesPerRun ?? null,
        estimatedRunsPerWeek: t.runsPerWeek ?? null,
        departmentId: deptMap[t.dept],
        ownerId: owner.id,
        ownerContact: owner.email,
        toolUsed: t.tool,
        githubRepoUrl:
          t.type === 'n8n_workflow'
            ? 'https://github.com/fulcrum-coe/fulcrum-coe-n8n-workflows'
            : null,
        maturityScore: t.maturity ?? null,
        contextDoc: hasDocs
          ? `# Context\n\n${t.purpose}\n\n## Systems\n${t.systems.join(', ') || 'None'}`
          : null,
        testingReportDoc: hasDocs
          ? '# Testing\n\nHappy-path verified. Error handling tested.'
          : null,
        submittedAt: [
          'under_review',
          'approved',
          'rework_requested',
        ].includes(t.status)
          ? submitted
          : null,
        approvedAt: t.status === 'approved' ? daysAgo(7 + (i % 10)) : null,
        activatedAt: t.status === 'approved' ? daysAgo(5 + (i % 14)) : null,
        decommissionedAt: t.status === 'decommissioned' ? daysAgo(30) : null,
        decommissionReason:
          t.status === 'decommissioned'
            ? 'Superseded or retired from production use.'
            : null,
        createdAt: daysAgo(45 + (i % 60)),
        updatedAt: daysAgo(i % 20),
      },
    });

    if (t.maturity) maturityScores.push(t.maturity);

    if (t.status === AssetStatus.approved) {
      approvedCount++;
      deptIdsWithApproved.add(deptMap[t.dept]);
      totalHoursBaseline +=
        ((t.minutesPerRun ?? 10) * (t.runsPerWeek ?? 10)) / 60;

      for (let d = 0; d < 7; d++) {
        const date = daysAgo(6 - d);
        const runs = 10 + ((i + d) % 15);
        const success = runs - (d % 3);
        await prisma.runRecord.create({
          data: {
            assetId: asset.id,
            date,
            runCount: runs,
            successCount: success,
            failureCount: runs - success,
            estimatedMinutesSaved: (t.minutesPerRun ?? 10) * success,
            aggregatedAt: new Date(),
          },
        });
      }
    }

    if (t.status === AssetStatus.under_review) {
      await prisma.review.create({
        data: {
          assetId: asset.id,
          status: ReviewStatus.pending,
          requestedAt: daysAgo(3 + (i % 5)),
          githubPrUrl: `https://github.com/fulcrum-coe/fulcrum-coe-n8n-workflows/pull/${100 + i}`,
        },
      });
    }

    if (t.status === AssetStatus.rework_requested) {
      const review = await prisma.review.create({
        data: {
          assetId: asset.id,
          reviewerId: reviewer.id,
          status: ReviewStatus.changes_requested,
          requestedAt: daysAgo(10),
          actionedAt: daysAgo(2),
        },
      });
      await prisma.reviewComment.create({
        data: {
          reviewId: review.id,
          authorId: reviewer.id,
          content:
            'Please expand testing-report.md with induced-error cases and document credential scopes.',
          actionType: 'request_changes',
        },
      });
    }
  }

  // Retroactive registration example
  await prisma.asset.create({
    data: {
      name: 'Pre-COE Slack alert digest',
      type: AssetType.n8n_workflow,
      status: AssetStatus.approved,
      purpose:
        'Legacy ops digest imported for catalog visibility — pre-dates COE portal.',
      systemsTouched: ['Slack'],
      departmentId: deptMap.Engineering,
      ownerId: coreUsers.find((u) => u.email === 'marco.d@fulcrum.test')!.id,
      ownerContact: 'marco.d@fulcrum.test',
      toolUsed: 'n8n',
      contextDoc: '# Retroactive\nPre-existing inventory.',
      testingReportDoc: '# Retroactive\nOperational since 2024.',
      isRetroactiveRegistration: true,
      retroactiveConfirmedById: admin.id,
      retroactiveConfirmedAt: daysAgo(60),
      retroactiveGovernanceJustification:
        'Workflow already in production before COE launch; registered for measurement and duplicate prevention.',
      activatedAt: daysAgo(200),
      approvedAt: daysAgo(200),
      maturityScore: 3,
    },
  });
  approvedCount++;

  const auditEvents = [
    'asset.submitted',
    'review.approved',
    'asset.submitted',
    'review.rejected',
    'asset.retroactive_registration',
    'review.approved',
    'asset.submitted',
    'user.login',
  ];
  for (let i = 0; i < 20; i++) {
    await prisma.auditLog.create({
      data: {
        actorId: i % 2 === 0 ? gabe.id : reviewer.id,
        eventType: auditEvents[i % auditEvents.length],
        entityType: i % 3 === 0 ? 'asset' : 'review',
        createdAt: daysAgo(i % 14),
      },
    });
  }

  const avgMaturity =
    maturityScores.length > 0
      ? maturityScores.reduce((a, b) => a + b, 0) / maturityScores.length
      : null;

  await prisma.kpiSnapshot.create({
    data: {
      approvedAssetCount: approvedCount,
      hoursSavedPerWeek: Math.round(totalHoursBaseline * 1.1),
      departmentsEnabled: deptIdsWithApproved.size,
      averageMaturityScore: avgMaturity,
      aggregatedAt: new Date(),
    },
  });

  const assetCount = await prisma.asset.count();
  console.log('Seed complete:', {
    users: coreUsers.length,
    assets: assetCount,
    approved: approvedCount,
    trainingModules: modules.length,
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
