// The one fact sheet. The page's built-in answers and the AI prompt in api/chat.js both read it.
export const EMAIL = 'krshubham0801@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/kumar-shubham-232b6331a';
export const GITHUB = 'https://github.com/Sh8ubham';

export const PROJECTS = [
  { id: 'second-look', name: 'Second Look', match: /second.?look|2nd look/,
    what: 'Second Look tells a product team whether to trust an A/B test result, then says whether to ship, rerun or discard it.',
    find: 'In its sample test, a dashboard says B won by 7.2% (p = 0.035). Second Look says it isn\'t a win yet, because the team checked 8 times and that needed p below 0.012.',
    how: 'It runs four checks: the user split (chi-square), repeated checking (Pocock limits), test size (power for the planned lift) and false positive risk.',
    limits: 'It handles one yes-or-no metric and two variants only. It is open for its first real users and has no results to report yet. Its sample tests are invented.',
    built: 'HTML, CSS and JavaScript, with a small Node backend on Vercel Blob for saved tests.',
    live: 'https://second-look-five-orpin.vercel.app', code: GITHUB + '/second-look' },
  { id: 'launch-gate', name: 'Launch Gate', match: /launch.?gate/,
    what: 'Launch Gate decides whether an AI feature is good enough to ship, corrected for the mistakes an AI judge makes when it scores answers.',
    find: 'In the sample, the AI judge reports 87%, above an 85% bar. After correction, Hinglish answers are likely only 54% to 78% good, so it says to ship to English users only.',
    how: 'It corrects the judge\'s score using a batch of answers that people labelled (Lee et al., arXiv 2511.21140) and shows a 95% range for each user group.',
    limits: 'The sample data is invented, there has been no user testing yet, and it doesn\'t check the judge separately for each group.',
    built: 'HTML, CSS and JavaScript, with no dependencies.',
    live: 'https://launch-gate-rosy.vercel.app', code: GITHUB + '/launch-gate' },
  { id: 'heavy-users', name: 'Heavy Users', match: /heavy.?users?|pricing|subscription/,
    what: 'Heavy Users works out whether an AI subscription survives its heaviest customers, and compares unlimited, hard-limit and pay-for-extra plans.',
    find: 'The sample plan earns a 66% margin on a typical customer but 33% across everyone, because 15% of customers cost more than they pay.',
    how: 'Typical (median) and heavy (90th percentile) usage set a lognormal curve. It places 1,000 customers along the curve and works out profit for each.',
    limits: 'The curve is an assumption, the sample is invented, there has been no user testing yet, and it doesn\'t predict demand at a new price.',
    built: 'HTML, CSS and JavaScript, with no dependencies.',
    live: 'https://heavy-users.vercel.app', code: GITHUB + '/heavy-users' },
  { id: 'experiment-trust-audit', name: 'Can we trust this test?', match: /trust this test|trust.?audit|upworthy|headline|traffic split|sample ratio/,
    what: 'This is an audit of 27,614 real Upworthy headline tests that finds when the A/B testing tool stopped splitting visitors fairly.',
    find: 'Visitor counts alone date the fault to 25 June 2013 to 10 January 2014, the same dates the archive\'s authors published. In that period 70% of tests fail the check, yet 2,750 of the failing tests reported a "significant" winner.',
    how: 'SQL turns 128,215 rows into one row per test with chi-square statistics, then Python finds the run of days whose failure rate differs most from the rest.',
    limits: 'The fault was already published, so this validates a method and is not a discovery. An equal split is assumed, because the intended split was not recorded.',
    built: 'SQL and Python.',
    live: 'https://experiment-trust-audit.vercel.app', code: GITHUB + '/experiment-trust-audit' },
  { id: 'cost-of-peeking', name: 'The cost of peeking', match: /peek|asos|stop(ping)? early|early stop/,
    what: 'This study replays 78 real ASOS experiments to show what happens when a team stops a test the first time it looks significant.',
    find: 'Stopping at the first good-looking day gave 223 calls, and 121 of them (54%) didn\'t hold at the end. With planned checks, 42 of 143 (29%) didn\'t hold. In simulation, planned checks kept false alarms at 5.1% and finished 24% sooner when the effect was real.',
    how: 'SQL builds every interim look, and Python computes group sequential and always-valid limits, checked against published values.',
    limits: 'The last recorded day is a reference point, not the truth, and the 354 comparisons are not independent. Metrics are anonymised, so it makes no revenue claim.',
    built: 'SQL and Python.',
    live: 'https://cost-of-peeking.vercel.app', code: GITHUB + '/cost-of-peeking' },
  { id: 'activation-moment', name: 'The activation moment', match: /activation|open university|retention|learners?|course/,
    what: 'This study finds the early habit that best separates online learners who stay from those who leave, across 29,252 course enrolments.',
    find: 'Being active on 4 or more of the first 14 days separated them best. Learners who did that stayed 26.7 points more often, and 18.5 points more often than similar learners.',
    how: 'SQL turns 10.6 million click rows into learner histories. Rules are chosen on 2013 and scored on 2014, then a doubly robust estimate compares similar learners.',
    limits: 'It is observational data, so it can\'t prove that more active days cause people to stay. It covers seven Open University modules only.',
    built: 'SQL and Python.',
    live: 'https://activation-moment.vercel.app', code: GITHUB + '/activation-moment' },
  { id: 'apti', name: 'Apti.live', match: /apti/,
    what: 'Apti.live is a free aptitude prep app for campus placements, with no login. Shubham wrote the product requirements, got it to its first users, then used the data to decide what to fix.',
    find: 'More than 2,350 people have used it. The largest leak was at activation, where 49% dropped off. People who finished 4 or more questions had 1.7 times higher next-day retention, so Shubham launched an A/B test of a notification after the fourth question.',
    live: 'https://apti.live' },
  { id: 'atomquest', name: 'AtomQuest', match: /atom/, older: true,
    what: 'AtomQuest is a goal-tracking portal with separate Employee, Manager and Admin roles, an audit log, and database-level data isolation.',
    built: 'Next.js, Supabase and PostgreSQL.',
    live: 'https://atom-eight-xi.vercel.app', code: GITHUB + '/Atom' },
  { id: 'cricscope', name: 'CricScope', match: /cric|ipl/, older: true,
    what: 'CricScope predicts IPL match outcomes. Shubham built it with a collaborator.',
    built: 'Python, Pandas, Scikit-learn and Streamlit.',
    code: 'https://github.com/Arnav-Singh-5080/CricScope' },
  { id: 'chatroom', name: 'Realtime Chatroom', match: /chat.?room|real.?time/, older: true,
    what: 'Realtime Chatroom is a room-based chat whose messages delete themselves after a set time.',
    built: 'Next.js, TypeScript, Elysia and Upstash Redis.',
    live: 'https://realtime-chatroom-nine.vercel.app', code: GITHUB + '/realtime-chatroom' },
  { id: 'agri', name: 'Agri Vision', match: /agri/, older: true,
    what: 'Agri Vision is an open source project where Shubham raised the weather service\'s test coverage from 79% to 98%.',
    built: 'Python and Pytest.',
    code: 'https://github.com/neeru24/Agri-Vision' },
];

export const INFO = {
  contact: `Email is the best way to reach Shubham: ${EMAIL}. Shubham is also on LinkedIn and GitHub.`,
  hire: `Yes. Shubham is a final-year student at BIT Mesra, graduating in 2027, and is looking for a product role. The best next step is an email to ${EMAIL}.`,
  education: 'Shubham is studying for a B.Tech in Mechanical Engineering at Birla Institute of Technology, Mesra (2023 to 2027), and is Editor-in-Chief of its News and Publication Society.',
  experience: 'Shubham was 2nd runner-up in the Airtel Network Sync Challenge (December 2026) with Team AIROCON, planning how to keep 5G working at a stadium final with 1,00,000 fans. Internships: data analytics at Central Coalfields Limited (July 2026), generative AI testing at BuildFastWithAI (June to July 2025) and engineering at MECON Limited (May to June 2025).',
  skills: 'The projects show product work (requirements, decision logs, launch and pricing calls), experiment analysis and statistics, SQL and Python, and web tools in JavaScript. Older projects used Next.js, TypeScript and PostgreSQL.',
  made: 'Shubham built the six main projects and this site with Claude Code. AI wrote much of the code, and Shubham directed the product. Each project has its own tests and public code.',
};

const link = (p) => [p.live && `live ${p.live}`, p.code && `code ${p.code}`].filter(Boolean).join(', ');
export const SHEET = [
  ...Object.entries(INFO).map(([k, v]) => `${k}: ${v}`),
  `LinkedIn: ${LINKEDIN}`, `GitHub: ${GITHUB}`, '',
  ...PROJECTS.map((p) => [`## ${p.name}${p.older ? ' (older project)' : ''}`, p.what, p.find,
    p.how && `Method: ${p.how}`, p.limits && `Limits: ${p.limits}`, p.built && `Built with: ${p.built}`,
    `Links: ${link(p)}`].filter(Boolean).join('\n')),
].join('\n');

const names = (list) => list.map((p) => p.name).join(', ').replace(/, ([^,]*)$/, ' and $1');

// Built-in answers. `last` is the project discussed most recently, so "show me its code" works.
export function answer(question, last) {
  const q = ' ' + question.toLowerCase().replace(/[^a-z0-9%.&' ]+/g, ' ').trim() + ' ';
  const has = (re) => re.test(q);
  const main = PROJECTS.filter((p) => !p.older), older = PROJECTS.filter((p) => p.older);
  const named = PROJECTS.filter((p) => p.match.test(q));
  const say = (text, projects = [], contact = false) => ({ text, projects, contact });

  if (has(/phone|mobile number|cgpa|gpa|grade|salary|ctc|\bage\b|address|resume|\bcv\b/))
    return say(`That isn't on this site. Email Shubham at ${EMAIL} and ask directly.`, [], true);
  if (named.length > 1)
    return say(named.slice(0, 3).map((p) => p.what).join('\n\n'), named.slice(0, 3));

  const it = has(/\b(it|its|it's|that|this one|this project)\b/) && PROJECTS.find((p) => p.id === last);
  const p = named[0] || it;
  if (p) {
    if (has(/code|github|repo|source|\blinks?\b|\burl\b/)) return say(`Here ${p.live && p.code ? 'are the links' : 'is the link'} for ${p.name}.`, [p]);
    if (has(/limit|weak|wrong|caveat|missing|not do|can't|cannot|flaw|problem with/) && p.limits) return say(p.limits, [p]);
    if (has(/stack|tech|built with|language|framework|tools? (did|used)/) && p.built) return say(`${p.name} uses ${p.built}`, [p]);
    if (has(/how (does|did|do|is|was)|method|works?\b|calculate|statistic/) && p.how) return say(p.how, [p]);
    if (has(/find|found|show|result|learn|discover|outcome|number/) && p.find) return say(p.find, [p]);
    return say([p.what, p.find].filter(Boolean).join(' '), [p]);
  }
  if (has(/contact|reach|e.?mail|linkedin|get in touch|talk to|message|connect|call (him|her|them|you|shubham)/)) return say(INFO.contact, [], true);
  if (has(/hire|hiring|available|availability|job|role|intern(ship)? (open|avail)|open to|looking for|recruit|opportunit/)) return say(INFO.hire, [], true);
  if (has(/older|earlier|previous|other project/)) return say(`Earlier projects: ${names(older)}. Ask about any of them by name.`, older);
  if (has(/first|best|favou?rite|start with|recommend|which (one|project)|strongest/))
    return say('Start with Second Look. It opens on a test that looks like a win, then shows why it isn\'t one yet, and you can try your own numbers. For analysis of real data, open The cost of peeking.', [PROJECTS[0], PROJECTS[4]]);
  if (has(/a\/?b test|ab test| a b test|experiment/))
    return say('Three projects are about A/B tests. Second Look checks one result, Can we trust this test? audits 27,614 of them, and The cost of peeking shows what stopping early does.', [PROJECTS[0], PROJECTS[3], PROJECTS[4]]);
  if (has(/ ai feature|llm|judge|eval/)) return say(PROJECTS[1].what + ' ' + PROJECTS[1].find, [PROJECTS[1]]);
  if (has(/project|portfolio|\bls\b|work on|built|build|made|make/) && !has(/this (site|page|website|portfolio)|with ai|claude/))
    return say(`Six main projects: ${names(main.slice(0, 6))}. Before those, Shubham built Apti.live. Ask about any of them.`, main.slice(0, 6));
  if (has(/claude|with ai|ai (write|wrote|help)|this (site|page|website|portfolio)|who (built|made)/)) return say(INFO.made);
  if (has(/study|college|university|degree|education|mesra|\bbit\b|graduat/)) return say(INFO.education);
  if (has(/experience|intern|airtel|mecon|coalfields|buildfast|worked|career|award/)) return say(INFO.experience);
  if (has(/skill|stack|tech|sql|python|javascript|good at|strength|language|know/)) return say(INFO.skills);
  if (has(/who (is|are)|about (you|shubham|him|her|them)|yourself|introduc|shubham/)) return say(`${INFO.hire.replace(/^Yes\. /, '').replace(/ The best next.*/, '')} Each of the six main projects takes a number that looks good and checks how much of it holds up.`, [], true);
  if (has(/^ (hi|hey|hello|yo|namaste|help|menu|thanks|thank you|ok|cool)\b/)) return say('Ask about any project, what Shubham has worked on, or how to get in touch.');
  return say(`I don't have an answer for that. I can cover the projects, Shubham's background and contact details. For anything else, email ${EMAIL}.`, [], true);
}
