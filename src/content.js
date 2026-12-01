// All the words on the site that you are likely to change live here.

export const site = {
  name: 'Lachie Sexton',
  email: 'lachiesexton@gmail.com',
  year: 2026,
}

// "What I work on": the main areas of the platform you build in day to day.
export const services = [
  {
    title: 'Platform development',
    text: 'Scoped apps, business rules, script includes and client scripts. I write code the next developer can read, and I only write it when configuration will not do the job.',
  },
  {
    title: 'Automation and workflow',
    text: 'Flow Designer flows, subflows and approvals that take the manual steps out of how our teams work, built so they are easy to follow and easy to change.',
  },
  {
    title: 'Integrations',
    text: 'REST APIs, IntegrationHub spokes and data imports that connect ServiceNow to the other tools the business relies on, with sensible error handling and logging.',
  },
]

// "How I deliver a change": the software lifecycle section. Each stage has:
//   name     short label shown on the arch
//   tagline  one line under the stage title
//   matters  why the stage is important (and what goes wrong when it is skipped)
//   how      what you actually do, one point per item
//   youGet   what the stage leaves behind
// This is a first draft in your voice: change anything so it matches how you really work.
export const lifecycle = [
  {
    id: 'discover',
    name: 'Discover',
    tagline: 'Understand the problem before the story.',
    matters:
      'A ticket or a request usually describes a solution someone has already imagined. Taking a little time to find the real problem is the cheapest work in the whole change, because rewording a requirement costs nothing and reworking a live flow costs a lot.',
    how: [
      'I talk to the people who will use it every day, not only the person who raised the request.',
      'I look at how the work really happens today, including the spreadsheets and workarounds.',
      'I check what the platform already does out of the box before planning anything custom.',
      'I write up clear acceptance criteria so everyone agrees what “done” means.',
    ],
    youGet: 'A well-understood story with acceptance criteria the team has agreed on.',
  },
  {
    id: 'design',
    name: 'Design',
    tagline: 'Sketch it before building it.',
    matters:
      'ServiceNow makes it easy to build quickly, which also makes it easy to build something tangled. A little design up front keeps forms, data and approvals simple enough to look after in three years’ time.',
    how: [
      'I start with standard tables and features, and customise only where there is a clear reason.',
      'I sketch the data model, forms and flows and talk them through with the team before building.',
      'I plan roles and access controls up front, rather than patching them on later.',
      'I note down the design decisions I make, and why, so they are easy to find later.',
    ],
    youGet: 'A simple design the team has reviewed, with the reasoning written down.',
  },
  {
    id: 'build',
    name: 'Build',
    tagline: 'Build small, and build in the open.',
    matters:
      'Build is where shortcuts get baked in. Clean, upgrade-friendly work now means fewer surprises when ServiceNow releases twice a year, and an instance the next developer can actually understand.',
    how: [
      'I work in a development instance and keep my update sets small and focused.',
      'I reach for configuration and Flow Designer before custom code, and use scoped apps for anything bigger.',
      'I demo working pieces early, so feedback comes while it is still cheap to act on.',
      'I name and comment everything clearly, and ask for a peer review before it moves on.',
    ],
    youGet: 'Working, reviewed changes that are built to upgrade cleanly.',
  },
  {
    id: 'test',
    name: 'Test',
    tagline: 'Break it before your users do.',
    matters:
      'A change that works on my screen can fail for a different role, device or set of data. Testing is where those problems are found cheaply, before they cost the business time or trust in the platform.',
    how: [
      'I test as each kind of user, not just as an admin.',
      'I add Automated Test Framework tests for the things that must never break.',
      'I test on a recently cloned instance, so it behaves like production.',
      'I support user acceptance testing on real scenarios, and fix what people find.',
    ],
    youGet: 'Passing tests, a signed-off UAT and fewer surprises in production.',
  },
  {
    id: 'release',
    name: 'Release',
    tagline: 'Go live calmly.',
    matters:
      'Releases are where good work gets a bad name. A planned, rehearsed release with a way back turns go-live into a non-event instead of an all-hands emergency.',
    how: [
      'I move changes through our instances in order, from development to test to production.',
      'I follow the change process and check for collisions and preview errors before committing.',
      'I rehearse on test and write a short release checklist, including how we would roll back.',
      'I keep an eye on things during go-live and straight after it.',
    ],
    youGet: 'A quiet go-live, a rollback plan and clear notes on what changed.',
  },
  {
    id: 'support',
    name: 'Support',
    tagline: 'Look after it, then improve it.',
    matters:
      'Go-live is the start. Real use shows what is working and what is not, and every ServiceNow upgrade can touch our changes. Platforms that keep being looked after keep delivering value. Platforms that do not end up rebuilt.',
    how: [
      'I look at real usage and feedback after release, instead of guessing.',
      'I pick up defects quickly and keep the backlog of improvements honest.',
      'I review skipped records and customisations before each upgrade, so nothing breaks.',
      'I keep documentation up to date, so no one depends on me to understand how it works.',
    ],
    youGet: 'A stable platform, a clear backlog and documentation others can use.',
  },
]

// "How I work": the habits you bring to the team.
export const principles = [
  {
    title: 'Listen first',
    text: 'I spend time with the people who will use what I build before I configure anything.',
  },
  {
    title: 'Keep it simple',
    text: 'The best ServiceNow solution is the smallest one that does the job. Out of the box first, custom code last.',
  },
  {
    title: 'Leave it better',
    text: 'Clear names, comments and documentation, so the next developer (often future me) can pick it up without a guided tour.',
  },
  {
    title: 'Own it after go-live',
    text: 'Shipping is not the finish line. I follow up on what I release, tune what needs tuning and fix what breaks.',
  },
]

// The scrolling strip of certifications under the hero.
//   code   the short name, shown in bold
//   name   the full certification name
export const certifications = [
  { code: 'CSA', name: 'Certified System Administrator' },
  { code: 'CAD', name: 'Certified Application Developer' },
  { code: 'CIS-ITSM', name: 'IT Service Management' },
  { code: 'CIS-RC', name: 'Risk and Compliance' },
  { code: 'CIS-VR', name: 'Vulnerability Response' },
  { code: 'CIS-DF', name: 'Data Foundations (CMDB and CSDM)' },
]
