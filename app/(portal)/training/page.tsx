import type { Metadata } from 'next';
import { auth } from '@/lib/auth';
import { getTrainingForUser } from '@/lib/data/training';
import { pageTitle } from '@/lib/site';
import { ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: pageTitle('Training'),
};

export default async function TrainingPage() {
  const session = await auth();
  const modules = session?.user?.id
    ? await getTrainingForUser(session.user.id)
    : [];

  const byTrack = modules.reduce(
    (acc, m) => {
      (acc[m.track] ??= []).push(m);
      return acc;
    },
    {} as Record<string, typeof modules>
  );

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold">Training & Enablement</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Complete required modules before submitting assets of each type
          (BR-01).
        </p>
      </div>

      {Object.entries(byTrack).map(([track, mods]) => (
        <section key={track}>
          <h2 className="mb-4 text-lg font-semibold">{track}</h2>
          <ul className="space-y-3">
            {mods.map((m) => (
              <li
                key={m.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-4"
              >
                <div>
                  <div className="font-medium">{m.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {m.estimatedMinutes} min
                    {m.completed ? ' · Completed' : ''}
                  </div>
                </div>
                <a
                  href={m.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  Open
                  <ExternalLink className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
