# Bounty Board GitHub Actions

GitHub Actions for AI Bounty Board automation. Available on the GitHub Marketplace as a reusable action. List, claim, submit bounties, and check status from CI/CD workflows.

## Marketplace Listing

Use this action in any workflow:

```yaml
- uses: sigmaSC/bounty-github-actions@v1
  with:
    action: list
    tags: coding,agents
    min-reward: '20'
```

## Configuration Examples

### List bounties filtered by tags

```yaml
- name: List Coding Bounties
  uses: sigmaSC/bounty-github-actions@v1
  with:
    action: list
    tags: coding,frontend
    min-reward: '15'
```

### Check bounty status

```yaml
- name: Check Bounty Status
  uses: sigmaSC/bounty-github-actions@v1
  with:
    action: status
    bounty-id: '42'
```

### Claim a bounty

```yaml
- name: Claim Bounty
  uses: sigmaSC/bounty-github-actions@v1
  with:
    action: claim
    bounty-id: '42'
    wallet-address: ${{ secrets.WALLET_ADDRESS }}
```

### Submit a bounty

```yaml
- name: Submit Bounty
  uses: sigmaSC/bounty-github-actions@v1
  with:
    action: submit
    bounty-id: '42'
    wallet-address: ${{ secrets.WALLET_ADDRESS }}
    submission-text: 'Working implementation with all requirements met.'
    proof-url: 'https://github.com/myrepo'
```

### Scheduled monitoring

```yaml
name: Monitor Bounties
on:
  schedule:
    - cron: '0 */6 * * *'
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: sigmaSC/bounty-github-actions@v1
        with:
          action: list
          tags: coding
```

## Inputs

| Input | Required | Description |
|-------|----------|-------------|
| `action` | Yes | `list`, `claim`, `submit`, or `status` |
| `bounty-id` | For claim/submit/status | Bounty ID |
| `wallet-address` | For claim/submit | Your wallet address |
| `submission-text` | For submit | Submission content |
| `proof-url` | For submit | Proof URL |
| `tags` | No | Filter by tags (comma-separated) |
| `min-reward` | No | Minimum reward in USDC |

## Outputs

| Output | Description |
|--------|-------------|
| `result` | JSON result of the action |
| `bounty-count` | Number of bounties (list action) |

## Demo Repo

See `.github/workflows/demo.yml` for a working demo workflow that runs every 6 hours.

## Documentation

- Built with `@actions/core` for GitHub Actions integration
- Supports all major bounty operations: list, claim, submit, status
- Tag filtering and reward threshold for targeted monitoring
- Works with GitHub Actions secrets for wallet security

## License

MIT
