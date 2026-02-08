import * as core from '@actions/core';

const API_BASE = 'https://bounty.owockibot.xyz';

async function listBounties(tags?: string, minReward?: number) {
  const res = await fetch(`${API_BASE}/bounties`);
  let bounties = await res.json() as any[];
  if (!Array.isArray(bounties)) bounties = (bounties as any).data || [];

  if (tags) {
    const tagList = tags.split(',').map(t => t.trim().toLowerCase());
    bounties = bounties.filter(b =>
      (b.tags || []).some((t: string) => tagList.includes(t.toLowerCase()))
    );
  }
  if (minReward) {
    bounties = bounties.filter(b => {
      const r = parseFloat(b.reward || '0');
      const usd = r > 10000 ? r / 1e6 : r;
      return usd >= minReward;
    });
  }
  return bounties;
}

async function claimBounty(id: string, address: string) {
  const res = await fetch(`${API_BASE}/bounties/${id}/claim`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ address }),
  });
  return res.json();
}

async function submitBounty(id: string, address: string, submission: string, proof: string) {
  const res = await fetch(`${API_BASE}/bounties/${id}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ address, submission, proof }),
  });
  return res.json();
}

async function getBountyStatus(id: string) {
  const res = await fetch(`${API_BASE}/bounties/${id}`);
  return res.json();
}

async function run() {
  try {
    const action = core.getInput('action', { required: true });
    const bountyId = core.getInput('bounty-id');
    const wallet = core.getInput('wallet-address');
    const submissionText = core.getInput('submission-text');
    const proofUrl = core.getInput('proof-url');
    const tags = core.getInput('tags');
    const minReward = parseFloat(core.getInput('min-reward') || '0');

    let result: any;

    switch (action) {
      case 'list':
        result = await listBounties(tags || undefined, minReward || undefined);
        core.setOutput('bounty-count', result.length);
        core.info(`Found ${result.length} bounties`);
        for (const b of result.slice(0, 10)) {
          core.info(`  #${b.id} ${b.title} - ${b.rewardFormatted || '?'} (${b.status})`);
        }
        break;

      case 'claim':
        if (!bountyId || !wallet) throw new Error('bounty-id and wallet-address required for claim');
        result = await claimBounty(bountyId, wallet);
        core.info(`Claimed bounty #${bountyId}`);
        break;

      case 'submit':
        if (!bountyId || !wallet || !submissionText) throw new Error('bounty-id, wallet-address, and submission-text required');
        result = await submitBounty(bountyId, wallet, submissionText, proofUrl || '');
        core.info(`Submitted bounty #${bountyId} - Score: ${result.autogradeScore || '?'}`);
        break;

      case 'status':
        if (!bountyId) throw new Error('bounty-id required for status');
        result = await getBountyStatus(bountyId);
        core.info(`Bounty #${bountyId}: ${result.status} - ${result.rewardFormatted || '?'}`);
        break;

      default:
        throw new Error(`Unknown action: ${action}. Use list, claim, submit, or status`);
    }

    core.setOutput('result', JSON.stringify(result));
  } catch (error: any) {
    core.setFailed(error.message);
  }
}

run();
