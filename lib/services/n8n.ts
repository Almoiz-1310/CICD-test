export async function activateN8nWorkflow(workflowJson: unknown): Promise<{
  ok: boolean;
  workflowId?: string;
  error?: string;
}> {
  const baseUrl = process.env.N8N_API_URL;
  const apiKey = process.env.N8N_API_KEY;
  if (!baseUrl || !apiKey) {
    return { ok: false, error: 'N8N_API_URL or N8N_API_KEY not configured' };
  }

  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, '')}/api/v1/workflows`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-N8N-API-KEY': apiKey,
      },
      body: JSON.stringify(workflowJson),
    });
    if (!res.ok) {
      const text = await res.text();
      return { ok: false, error: text || res.statusText };
    }
    const data = (await res.json()) as { id?: string };
    return { ok: true, workflowId: data.id };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : 'Unknown error',
    };
  }
}
