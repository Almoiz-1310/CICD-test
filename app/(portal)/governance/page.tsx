import type { Metadata } from 'next';
import { getGovernanceSections } from '@/lib/data/governance';
import { pageTitle } from '@/lib/site';

export const metadata: Metadata = {
  title: pageTitle('Governance'),
};

export default async function GovernancePage() {
  const sections = await getGovernanceSections();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold">Governance</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Versioned COE policies — synced with reviewer Claude project (BR-11).
        </p>
      </div>

      {sections.map((s) => (
        <section key={s.sectionKey}>
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 className="text-lg font-semibold">{s.title}</h2>
            <span className="text-xs text-muted-foreground">v{s.version}</span>
          </div>
          <div className="whitespace-pre-wrap rounded-lg border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
            {s.content}
          </div>
          {s.updatedBy && (
            <p className="mt-2 text-xs text-muted-foreground">
              Updated by {s.updatedBy.name}
            </p>
          )}
        </section>
      ))}

      <section>
        <h2 className="mb-3 text-lg font-semibold">Roles and contacts</h2>
        <div className="overflow-hidden rounded-lg border border-border bg-card text-sm">
          <table className="w-full">
            <thead className="bg-secondary/60 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Contact</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['COE Lead', 'ai-coe@fulcrum.test'],
                ['AI Platform', 'ai-platform@fulcrum.test'],
                ['Responsible AI', 'legal-ai@fulcrum.test'],
              ].map(([r, c]) => (
                <tr key={r} className="border-t border-border">
                  <td className="px-4 py-3 font-medium">{r}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
