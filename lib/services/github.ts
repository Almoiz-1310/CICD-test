import { Octokit } from '@octokit/rest';

export async function createWorkflowPullRequest(params: {
  assetName: string;
  workflowJson: string;
  contextMd: string;
  testingReportMd: string;
  mermaidSource?: string;
}): Promise<string | null> {
  const token = process.env.GITHUB_TOKEN;
  const owner = process.env.COE_REPO_OWNER;
  const repo = process.env.COE_WORKFLOWS_REPO;
  if (!token || !owner || !repo) {
    console.warn('[github] Missing GITHUB_TOKEN or repo config — PR skipped');
    return null;
  }

  const octokit = new Octokit({ auth: token });
  const slug = params.assetName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 40);
  const branch = `coe/submit-${slug}-${Date.now()}`;
  const path = `workflows/${slug}.json`;

  try {
    const mainRef = await octokit.git.getRef({
      owner,
      repo,
      ref: 'heads/main',
    });
    const baseSha = mainRef.data.object.sha;

    await octokit.git.createRef({
      owner,
      repo,
      ref: `refs/heads/${branch}`,
      sha: baseSha,
    });

    await octokit.repos.createOrUpdateFileContents({
      owner,
      repo,
      path,
      message: `COE: submit ${params.assetName}`,
      content: Buffer.from(params.workflowJson).toString('base64'),
      branch,
    });

    const files = [
      { path: `${slug}/context.md`, content: params.contextMd },
      { path: `${slug}/testing-report.md`, content: params.testingReportMd },
    ];
    if (params.mermaidSource) {
      files.push({
        path: `${slug}/diagram.mmd`,
        content: params.mermaidSource,
      });
    }
    for (const f of files) {
      await octokit.repos.createOrUpdateFileContents({
        owner,
        repo,
        path: f.path,
        message: `COE: add ${f.path}`,
        content: Buffer.from(f.content).toString('base64'),
        branch,
      });
    }

    const pr = await octokit.pulls.create({
      owner,
      repo,
      title: `COE Review: ${params.assetName}`,
      head: branch,
      base: 'main',
      body: `Automated COE submission.\n\nPrimary review: \`${slug}/context.md\` and \`${slug}/testing-report.md\`.`,
    });
    return pr.data.html_url;
  } catch (err) {
    console.error('[github] PR creation failed', err);
    return null;
  }
}
