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

## Run it

One HTML page with no build step and no dependencies to install. Run `python -m http.server` and open http://localhost:8000. Pushing to `main` updates the live site.

## How it was built

Built with Claude Code. The test replayed at the top of the page is experiment `c74b98` from the [ASOS Digital Experiments Dataset](https://osf.io/64jsb/), CC BY 4.0.
