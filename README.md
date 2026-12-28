# Kumar Shubham's portfolio

Six live projects that each take a number that looks good and check how much of it holds up.

**Live site:** https://portfolio-shubham-flame.vercel.app

## Projects

| Project | What it does | Code |
|---|---|---|
| [Second Look](https://second-look-five-orpin.vercel.app) | Says whether to trust an A/B test result | [second-look](https://github.com/Sh8ubham/second-look) |
| [Launch Gate](https://launch-gate-rosy.vercel.app) | Decides whether an AI feature is good enough to ship | [launch-gate](https://github.com/Sh8ubham/launch-gate) |
| [Heavy Users](https://heavy-users.vercel.app) | Shows whether an AI plan survives its heaviest customers | [heavy-users](https://github.com/Sh8ubham/heavy-users) |
| [Can we trust this test?](https://experiment-trust-audit.vercel.app) | Audits 27,614 real headline tests for a broken user split | [experiment-trust-audit](https://github.com/Sh8ubham/experiment-trust-audit) |
| [The cost of peeking](https://cost-of-peeking.vercel.app) | Replays 78 ASOS experiments to show what stopping early costs | [cost-of-peeking](https://github.com/Sh8ubham/cost-of-peeking) |
| [The activation moment](https://activation-moment.vercel.app) | Finds the early habit that best separates learners who stay | [activation-moment](https://github.com/Sh8ubham/activation-moment) |

## The chatbot

`~/ask-me.sh` answers questions about the projects and how to get in touch, using only the facts in `public/kb.js`.

- **With a key:** `api/chat.js` asks [Gemma 4 26B](https://huggingface.co/google/gemma-4-26B-A4B-it), an open model, on Cloudflare Workers AI's free plan.
- **Without a key, or when the daily limit runs out:** the page uses its own built-in answers.

To turn the AI on, add these in Vercel and redeploy. Never commit them.

| Variable | Value |
|---|---|
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID |
| `CLOUDFLARE_API_TOKEN` | A Workers AI token |
| `CHAT_MODEL` | Optional: another Cloudflare model ID |

## Run it

You need Node 20 or later. There is nothing to install.

```
npm run dev
npm test
```

`npm run dev` serves the site at http://localhost:8144. Pushing to `main` updates the live site.

## How it was built

Built with Claude Code. The test replayed on the page is experiment `c74b98` from the [ASOS Digital Experiments Dataset](https://osf.io/64jsb/), CC BY 4.0.
