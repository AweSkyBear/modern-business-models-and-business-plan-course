# Modern Business Models & Business Plan

A free, hands-on course that takes you from an idea to a business plan whose numbers hold.
Mostly digital business and creative work, plus services, shops, physical products and purpose-driven models.

**13 modules · text, narrated walkthroughs, quizzes · 11 interactive labs · a plan builder.**

| # | Module | Lab |
| --- | --- | --- |
| 00 | Start Here | – |
| 01 | How Business Models Work | CanvasLab |
| 02 | Digital Product Models | SubscriptionLab |
| 03 | Platforms, Attention & Ecosystems | AudienceLab |
| 04 | Creative Arts & Creators | CreativeMixLab |
| 05 | Services, Products & Places | CapacityLab |
| 06 | Customers & Evidence | MarketLab |
| 07 | Pricing | PricingLab |
| 08 | The Numbers | CashLab |
| 09 | Getting Customers | FunnelLab |
| 10 | Running It: Legal, Operations & Risk | RiskLab |
| 11 | Writing the Business Plan | PlanReviewLab |
| 12 | Capstone: Your Business Plan | PlanBuilder |

Three invented businesses run through the whole course with consistent numbers: **Tempo** (software for
music teachers), **Studio Mira** (illustrator) and **Spoke** (bicycle repair shop).

## Run it

Requires Node 24.

```bash
npm install
npm run docs:dev        # http://localhost:5173
```

| Script | Does |
| --- | --- |
| `npm run docs:build` / `docs:preview` | build the site / look at the build |
| `npm test` | tests the arithmetic behind the labs, and the numbers in Tempo's finished plan |
| `npm run verify:lessons` | every lesson exists and has its walkthrough, quiz and takeaways |
| `npm run verify:videos` | every embedded YouTube video still exists (needs internet) |

Progress and plan drafts are stored only in the visitor's browser. There is no account and no tracking.
Embedded videos load from YouTube when the learner clicks them.

## Publish for free

- **GitHub Pages**: push to a public repository, then Settings → Pages → Source: *GitHub Actions*.
  [`deploy-docs.yml`](.github/workflows/deploy-docs.yml) does the rest.
- **Netlify**: connect the repository, [`netlify.toml`](netlify.toml) is included.
- **Cloudflare Pages / Vercel**: build command `npm run docs:build`, output `docs/.vitepress/dist`, `NODE_VERSION=24`.

## Change it

Read [SPEC.md](SPEC.md) first. [`docs/.vitepress/course.ts`](docs/.vitepress/course.ts) is the single source of
truth for modules, lessons, titles and times.

Fees, laws and platform rules were checked in December 2026, see `docs/reference/sources.md`. Check again before
you teach with them. The course is not legal, tax or investment advice.
