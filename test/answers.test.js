import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { answer, SHEET, PROJECTS, EMAIL } from '../public/kb.js';

const cases = [
  ['What is Second Look?', 'second-look', /A\/B test result/],
  ['how does launch gate work', 'launch-gate', /people labelled/],
  ['what are the limits of Heavy Users?', 'heavy-users', /assumption/],
  ['What did the ASOS data show?', 'cost-of-peeking', /54%/],
  ['tell me about the upworthy audit', 'experiment-trust-audit', /27,614/],
  ['what tech does the activation moment use', 'activation-moment', /SQL and Python/],
  ['how many people use apti?', 'apti', /2,350/],
  ['tell me about AtomQuest', 'atomquest', /audit log/],
  ['what is cricscope', 'cricscope', /IPL/],
  ['Which project should I open first?', 'second-look', /Start with Second Look/],
];
for (const [q, id, re] of cases) test(q, () => { const a = answer(q); assert.equal(a.projects[0]?.id, id, a.text); assert.match(a.text, re); });

const general = [
  ['How do I reach Shubham?', /krshubham0801/], ['are you available for hire', /product role/], ['what is your email', /krshubham0801/],
  ['where did they study', /Mechanical/], ['any internships?', /Central Coalfields/], ['what skills', /SQL and Python/],
  ['list all projects', /Second Look, Launch Gate/], ['who built this site', /Claude Code/], ['who is shubham', /BIT Mesra/],
  ['older projects', /AtomQuest/], ['what is their phone number', /isn't on this site/], ['whats the cgpa', /isn't on this site/],
  ['hello', /Ask about any project/], ['what is the capital of France', /don't have an answer/], ['write me a poem', /don't have an answer/],
  ['can I see the resume', /isn't on this site/], ['ls', /Six main projects/], ['do you know python', /SQL and Python/],
];
for (const [q, re] of general) test(q, () => assert.match(answer(q).text, re));

test('follow-up uses the last project', () => {
  assert.match(answer('show me its code', 'launch-gate').text, /Launch Gate/);
  assert.match(answer('what are its limits?', 'second-look').text, /two variants/);
  assert.equal(answer('how does it work', 'heavy-users').projects[0].id, 'heavy-users');
});
test('no private details in anything visitors or the AI can see', () => {
  const page = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
  for (const s of [SHEET, page]) assert.ok(!/\+91|\b[6-9]\d{9}\b|cgpa/i.test(s));
});
