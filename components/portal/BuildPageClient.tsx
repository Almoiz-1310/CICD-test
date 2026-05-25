'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ASSET_TYPE_OPTIONS } from '@/lib/asset-types';
import { ExternalLink } from 'lucide-react';

export function BuildPageClient({
  departments,
  departmentId,
}: {
  departments: { id: string; name: string }[];
  departmentId?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const claudeUrl = process.env.NEXT_PUBLIC_CLAUDE_DESKTOP_PROJECT_URL ?? '#';
  const n8nUrl = process.env.NEXT_PUBLIC_N8N_ENVIRONMENT_URL ?? '#';

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    const fd = new FormData(e.currentTarget);
    const n8nFile = fd.get('n8nJson') as File | null;
    let n8nWorkflowJson: unknown = undefined;
    if (n8nFile?.size) {
      try {
        n8nWorkflowJson = JSON.parse(await n8nFile.text());
      } catch {
        setError('Invalid n8n JSON file');
        setLoading(false);
        return;
      }
    }

    const res = await fetch('/api/assets/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: fd.get('name'),
        type: fd.get('type'),
        purpose: fd.get('purpose'),
        systemsTouched: String(fd.get('systemsTouched') ?? '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        credentialsRequired: fd.get('credentialsRequired'),
        manualTimeMinutesPerRun:
          parseInt(String(fd.get('manualTimeMinutesPerRun') ?? '0'), 10) ||
          undefined,
        estimatedRunsPerWeek:
          parseInt(String(fd.get('estimatedRunsPerWeek') ?? '0'), 10) ||
          undefined,
        departmentId: fd.get('departmentId'),
        ownerContact: fd.get('ownerContact'),
        contextDoc: fd.get('contextDoc'),
        testingReportDoc: fd.get('testingReportDoc'),
        toolUsed: fd.get('toolUsed'),
        n8nWorkflowJson,
      }),
    });

    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? 'Submission failed');
      return;
    }
    setMessage(
      `Submitted (${data.submissionId})${data.githubPrUrl ? ` — PR: ${data.githubPrUrl}` : ''}`
    );
    setTimeout(() => router.push('/catalog'), 2000);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Build & Submit</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Build in Claude Desktop, then submit with required review documents.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href={claudeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card p-4 text-sm font-medium hover:bg-accent"
        >
          Open Claude COE Project
          <ExternalLink className="h-4 w-4" />
        </a>
        <a
          href={n8nUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg border border-border bg-card p-4 text-sm font-medium hover:bg-accent"
        >
          Open n8n
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-lg border border-border bg-card p-6"
      >
        <Field label="Asset name" name="name" required />
        <label className="block text-sm">
          <span className="font-medium">Asset type</span>
          <select
            name="type"
            required
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
            defaultValue="n8n_workflow"
          >
            {ASSET_TYPE_OPTIONS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="Purpose (min 50 chars)"
          name="purpose"
          required
          multiline
        />
        <Field
          label="Systems touched (comma-separated)"
          name="systemsTouched"
        />
        <Field
          label="Credentials required (types/scopes only)"
          name="credentialsRequired"
        />
        <Field label="Tool used" name="toolUsed" defaultValue="Claude" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Minutes saved per run"
            name="manualTimeMinutesPerRun"
            type="number"
          />
          <Field
            label="Estimated runs per week"
            name="estimatedRunsPerWeek"
            type="number"
          />
        </div>
        <label className="block text-sm">
          <span className="font-medium">Department</span>
          <select
            name="departmentId"
            required
            defaultValue={departmentId}
            className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
          >
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="Owner contact (email)"
          name="ownerContact"
          required
          type="email"
        />
        <Field
          label="context.md (paste from Claude)"
          name="contextDoc"
          required
          multiline
        />
        <Field
          label="testing-report.md (paste from Claude)"
          name="testingReportDoc"
          required
          multiline
        />
        <label className="block text-sm">
          <span className="font-medium">
            n8n workflow JSON (file, n8n type only)
          </span>
          <input
            name="n8nJson"
            type="file"
            accept=".json"
            className="mt-1 block w-full text-sm"
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-green-700">{message}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full disabled:opacity-50"
        >
          {loading ? 'Submitting…' : 'Submit for review'}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  required,
  multiline,
  type = 'text',
  defaultValue,
}: {
  label: string;
  name: string;
  required?: boolean;
  multiline?: boolean;
  type?: string;
  defaultValue?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}</span>
      {multiline ? (
        <textarea
          name={name}
          required={required}
          rows={6}
          className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-xs"
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          defaultValue={defaultValue}
          className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
        />
      )}
    </label>
  );
}
