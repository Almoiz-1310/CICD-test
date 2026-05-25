'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { AssetType } from '@/generated/prisma/client';
import { labelForAssetType } from '@/lib/asset-types';

type Review = {
  id: string;
  status: string;
  requestedAt: string;
  asset: {
    id: string;
    name: string;
    type: AssetType;
    owner: { name: string; email: string };
    department: { name: string };
  };
};

export function ReviewQueueClient({ reviews }: { reviews: Review[] }) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Review queue</h1>
      {reviews.length === 0 ? (
        <p className="text-sm text-muted-foreground">No pending reviews.</p>
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-card">
          {reviews.map((r) => (
            <li
              key={r.id}
              className="flex items-center justify-between px-4 py-4"
            >
              <div>
                <Link
                  href={`/review/${r.id}`}
                  className="font-medium text-foreground hover:underline"
                >
                  {r.asset.name}
                </Link>
                <p className="text-sm text-muted-foreground">
                  {labelForAssetType(r.asset.type)} · {r.asset.department.name}{' '}
                  · {r.asset.owner.name}
                </p>
              </div>
              <span className="text-xs text-muted-foreground">{r.status}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ReviewDetailClient({
  review,
}: {
  review: {
    id: string;
    status: string;
    githubPrUrl: string | null;
    asset: {
      id: string;
      name: string;
      contextDoc: string | null;
      testingReportDoc: string | null;
      mermaidSource: string | null;
      githubPrUrl: string | null;
      owner: { name: string };
    };
  };
}) {
  const router = useRouter();
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function action(kind: 'approve' | 'reject') {
    setLoading(true);
    setError(null);
    const res = await fetch(`/api/reviews/${review.id}/${kind}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ comment }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? 'Action failed');
      return;
    }
    router.push('/review');
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <Link href="/review" className="text-sm text-primary hover:underline">
          ← Back to queue
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">{review.asset.name}</h1>
        <p className="text-sm text-muted-foreground">
          Owner: {review.asset.owner.name} · Status: {review.status}
        </p>
        {(review.githubPrUrl || review.asset.githubPrUrl) && (
          <a
            href={review.githubPrUrl ?? review.asset.githubPrUrl ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-primary hover:underline"
          >
            View GitHub PR
          </a>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DocPanel title="context.md" content={review.asset.contextDoc} />
        <DocPanel
          title="testing-report.md"
          content={review.asset.testingReportDoc}
        />
      </div>

      {review.asset.mermaidSource && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">
            Workflow diagram (supporting)
          </h2>
          <pre className="overflow-auto rounded-lg border border-border bg-card p-4 text-xs">
            {review.asset.mermaidSource}
          </pre>
        </section>
      )}

      <section className="space-y-3 rounded-lg border border-border bg-card p-5">
        <label className="block text-sm font-medium">Reviewer comment</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-3">
          <button
            type="button"
            disabled={loading}
            onClick={() => action('approve')}
            className="btn-primary disabled:opacity-50"
          >
            Approve
          </button>
          <button
            type="button"
            disabled={loading || !comment.trim()}
            onClick={() => action('reject')}
            className="rounded-md border border-border px-4 py-2 text-sm font-medium disabled:opacity-50"
          >
            Reject
          </button>
        </div>
      </section>
    </div>
  );
}

function DocPanel({
  title,
  content,
}: {
  title: string;
  content: string | null;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <h2 className="mb-2 font-semibold">{title}</h2>
      <pre className="max-h-96 overflow-auto whitespace-pre-wrap text-xs text-muted-foreground">
        {content ?? '—'}
      </pre>
    </div>
  );
}
