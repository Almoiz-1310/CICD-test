import { ExternalLink, Bot, Workflow } from 'lucide-react';

const claudeUrl = process.env.CLAUDE_DESKTOP_PROJECT_URL ?? '#';
const n8nUrl = process.env.N8N_ENVIRONMENT_URL ?? '#';
const enablementUrl = process.env.ENABLEMENT_AGENT_URL ?? '#';

export function StartHere() {
  return (
    <section className="card-fulcrum p-6">
      <h2 className="text-lg font-semibold text-foreground">Start Here</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        The Fulcrum AI Center of Excellence helps you build governed AI assets
        with approved tools. Discover existing work in the catalog, complete
        training, then build in Claude Desktop and submit for COE review.
      </p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
        <li>Browse the catalog to avoid duplicate builds</li>
        <li>Complete Claude and n8n training (if applicable)</li>
        <li>
          Build in Claude Desktop — export context.md and testing-report.md
        </li>
        <li>Submit via Build for review and activation</li>
      </ol>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={claudeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <Bot className="h-4 w-4" />
          Open Claude COE Project
          <ExternalLink className="h-3 w-3" />
        </a>
        <a
          href={n8nUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          <Workflow className="h-4 w-4" />
          Open n8n
          <ExternalLink className="h-3 w-3" />
        </a>
        {enablementUrl !== '#' && (
          <a
            href={enablementUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-accent"
          >
            Ask Enablement Agent
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </div>
    </section>
  );
}
