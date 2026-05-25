'use client';

import { useState } from 'react';
import type { UserRole } from '@/generated/prisma/client';
import { ASSET_TYPE_OPTIONS } from '@/lib/asset-types';

type User = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
};

export function AdminPageClient({
  users,
  departments,
}: {
  users: User[];
  departments: { id: string; name: string }[];
}) {
  const [retroError, setRetroError] = useState<string | null>(null);
  const [retroOk, setRetroOk] = useState<string | null>(null);

  async function changeRole(userId: string, role: UserRole) {
    await fetch(`/api/admin/users/${userId}/role`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
    });
    window.location.reload();
  }

  async function retroSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setRetroError(null);
    setRetroOk(null);
    const fd = new FormData(form);
    const res = await fetch('/api/admin/retroactive', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: fd.get('name'),
        type: fd.get('type'),
        purpose: fd.get('purpose'),
        departmentId: fd.get('departmentId'),
        ownerId: fd.get('ownerId'),
        ownerContact: fd.get('ownerContact'),
        governanceJustification: fd.get('governanceJustification'),
        retroactiveAttestationRef: fd.get('retroactiveAttestationRef'),
        toolUsed: fd.get('toolUsed'),
        githubRepoUrl: fd.get('githubRepoUrl'),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setRetroError(data.error ?? 'Failed');
      return;
    }
    setRetroOk(`Registered asset ${data.assetId}`);
    form.reset();
  }

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-semibold">COE Admin</h1>

      <section>
        <h2 className="mb-4 text-lg font-semibold">User roles</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-muted-foreground">
              <th className="py-2">User</th>
              <th className="py-2">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-border">
                <td className="py-3">
                  {u.name} ({u.email})
                </td>
                <td className="py-3">
                  <select
                    value={u.role}
                    onChange={(e) =>
                      changeRole(u.id, e.target.value as UserRole)
                    }
                    className="rounded-md border border-border px-2 py-1"
                  >
                    <option value="employee">employee</option>
                    <option value="reviewer">reviewer</option>
                    <option value="coe_admin">coe_admin</option>
                    <option value="read_only">read_only</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-2 text-lg font-semibold">Retroactive registration</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Import pre-existing Fulcrum assets for catalog visibility only — not
          for shipping new work without review.
        </p>
        <form onSubmit={retroSubmit} className="space-y-3">
          <input
            name="name"
            placeholder="Asset name"
            required
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
          <select
            name="type"
            required
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            {ASSET_TYPE_OPTIONS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <textarea
            name="purpose"
            placeholder="Purpose"
            required
            rows={2}
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
          <select
            name="departmentId"
            required
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
          <select
            name="ownerId"
            required
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
          <input
            name="ownerContact"
            type="email"
            placeholder="Owner contact"
            required
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
          <textarea
            name="governanceJustification"
            placeholder="Governance justification (required)"
            required
            rows={3}
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
          <input
            name="retroactiveAttestationRef"
            placeholder="Attestation ref (optional)"
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
          <input
            name="toolUsed"
            placeholder="Tool used"
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
          <input
            name="githubRepoUrl"
            placeholder="GitHub repo URL"
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
          {retroError && <p className="text-sm text-red-600">{retroError}</p>}
          {retroOk && <p className="text-sm text-green-700">{retroOk}</p>}
          <button type="submit" className="btn-primary">
            Register retroactive asset
          </button>
        </form>
      </section>
    </div>
  );
}
