// All the words on the site that you are likely to change live here.

export const site = {
  name: 'Lachie Sexton',
  email: 'lachie@lachiesexton.example', // replace with your real address
  year: 2026,
}

export const services = [
  {
    title: 'Implementation',
    text: 'New to ServiceNow, or adding a module like ITSM, HRSD or CSM? I scope it, configure it and get your people comfortable with it.',
  },
  {
    title: 'Fix and tidy',
    text: 'Slow forms, tangled workflows, years of custom code nobody wants to touch. I untangle it and leave clear notes behind.',
  },
  {
    title: 'Custom builds and integrations',
    text: 'Scoped apps, Flow Designer automations and integrations with the tools you already use, built to upgrade cleanly.',
  },
]

// The software lifecycle section. Each stage has:
//   name     short label shown on the arch
//   tagline  one line under the stage title
//   matters  why the stage is important (and what goes wrong when it is skipped)
//   how      what you actually do, one point per item
//   youGet   what the client walks away with
// This is a first draft in your voice: change anything so it matches how you really work.
export const lifecycle = [
  {
    id: 'discover',
    name: 'Discover',
    tagline: 'Work out what you actually need.',
    matters:
      'Most struggling ServiceNow projects were not badly built. They were built to the wrong brief. This is the cheapest stage in the whole project, because changing a sentence costs nothing and changing a live workflow costs a lot.',
    how: [
      'I talk to the people who will use it every day, not only the people who signed off the project.',
      'I map how work really flows today, including the spreadsheets and side-channels nobody mentions.',
      'I check what is already in your instance, so we never build what ServiceNow does out of the box.',
      'I turn it all into a short, ranked list of what matters most and what can wait.',
    ],
    youGet: 'A one-page brief and a prioritised list you can say yes or no to.',
  },
  {
    id: 'design',
    name: 'Design',
    tagline: 'Sketch it before building it.',
    matters:
      'ServiceNow makes it easy to build quickly, which also makes it easy to build something tangled. A little design keeps your forms, data and approvals simple enough to look after in three years’ time.',
    how: [
      'I start with the platform’s standard tables and features, and customise only where there is a clear reason.',
      'I sketch the forms, workflows and roles first and walk you through them before I build anything.',
      'I plan who can see and change what, so permissions are designed in rather than patched on later.',
      'I write down the decisions I make, and why I made them.',
    ],
    youGet: 'Simple designs and mock-ups that you have reviewed and signed off.',
  },
  {
    id: 'build',
    name: 'Build',
    tagline: 'Build small, and build in the open.',
    matters:
      'Build is where shortcuts get baked in. Clean, upgrade-friendly work now means fewer surprises when ServiceNow releases twice a year, and an instance the next admin can actually understand.',
    how: [
      'I work in a development instance, never in production.',
      'I reach for configuration and Flow Designer before custom code, and use scoped apps for anything bigger.',
      'I build in small pieces and show you working screens often, so nothing arrives as a surprise.',
      'I name and comment everything clearly, as if someone else will read it tomorrow.',
    ],
    youGet: 'Working features you have already seen, built to upgrade cleanly.',
  },
  {
    id: 'test',
    name: 'Test',
    tagline: 'Break it before your users do.',
    matters:
      'A change that works on my screen can fail for a different role, device or set of data. Testing is where those problems are found cheaply, before they cost your team time or trust.',
    how: [
      'I test as each kind of user, not just as an admin.',
      'I use ServiceNow’s Automated Test Framework to keep checking the things that must never break.',
      'I test on a recently refreshed instance, so it behaves like production.',
      'I ask your team to try it on real scenarios, and I fix what they find.',
    ],
    youGet: 'A short test summary showing what was checked and what passed.',
  },
  {
    id: 'release',
    name: 'Release',
    tagline: 'Go live calmly.',
    matters:
      'Releases are where good projects get a bad name. A planned, rehearsed release with a way back turns go-live into a non-event instead of an all-hands emergency.',
    how: [
      'I move changes through your instances in order, from development to test to production.',
      'I rehearse the release on test and write a short checklist, including how we would roll back.',
      'I choose a quiet time and tell your people what is changing, in plain language.',
      'I am online during go-live and straight after it.',
    ],
    youGet: 'A calm go-live, a rollback plan and short guides for your team.',
  },
  {
    id: 'support',
    name: 'Support',
    tagline: 'Look after it, then improve it.',
    matters:
      'Launch is the start. Real use shows what is working and what is not, and every ServiceNow upgrade can touch your changes. Teams that keep tending the platform keep getting value from it. Teams that do not end up rebuilding.',
    how: [
      'I check in after go-live and look at real usage and feedback instead of guessing.',
      'I fix issues quickly and keep a short list of improvements with you.',
      'I review your customisations before each ServiceNow upgrade, so nothing breaks.',
      'I leave clear handover notes, so you never depend on me to understand your own instance.',
    ],
    youGet: 'Handover notes, an improvement list and someone to call.',
  },
]

export const principles = [
  {
    title: 'Listen first',
    text: 'I spend time with the people who will use the platform each day before I configure anything.',
  },
  {
    title: 'Keep it simple',
    text: 'The best ServiceNow setup is the smallest one that does the job. I resist customisation for its own sake.',
  },
  {
    title: 'Explain as we go',
    text: 'You will always know what I changed and why. Plain-language handovers, never a black box.',
  },
  {
    title: 'Stay after go-live',
    text: 'Launch is the start. I check in, tune what needs tuning, and I’m a call away when something breaks.',
  },
]

// The journey section. Four stages of a ServiceNow implementation, from first steps to flying.
// Each stage has:
//   name     the stage word on the step
//   line     one line under the stage title
//   signs    "you might be here if..." points
//   help     how you support them at this stage
//   next     what moving up to the next stage looks like (leave out for the last stage)
// This is a first draft in your voice: change anything so it matches how you really work.
export const journey = [
  {
    id: 'crawl',
    name: 'Crawl',
    line: 'Getting started, one steady step at a time.',
    signs: [
      'You are new to ServiceNow, or the licence has been bought but not much is built.',
      'Nobody on your team is sure where to start.',
      'Work still runs on email, spreadsheets and goodwill.',
    ],
    help: [
      'I run a friendly discovery session and turn it into a small, clear first release.',
      'I set up the basics properly: the right modules, sensible roles and clean data.',
      'I explain what I am doing in plain language, so your team learns as we go.',
    ],
    next: 'Your first process runs on the platform and people actually use it.',
  },
  {
    id: 'walk',
    name: 'Walk',
    line: 'The basics work. Now make them steady.',
    signs: [
      'One or two processes are live, such as incidents or requests.',
      'People use it, but they also grumble about it.',
      'You have a long wish list and no clear order for it.',
    ],
    help: [
      'I tidy forms and workflows so they are quicker and clearer for your people.',
      'I help you rank the wish list and then work through it a piece at a time.',
      'I add simple reporting, so you can see what is working and what is not.',
    ],
    next: 'More teams join, and the platform feels reliable rather than fragile.',
  },
  {
    id: 'run',
    name: 'Run',
    line: 'Growing fast. Keep it tidy while it does.',
    signs: [
      'Several teams are on the platform and want different things.',
      'Customisations have piled up and upgrades feel risky.',
      'Integrations with other tools are on the list, or already causing trouble.',
    ],
    help: [
      'I review what has been built, remove what is not needed and fix what is fragile.',
      'I build integrations and automations in Flow Designer and scoped apps, made to upgrade cleanly.',
      'I help you set simple rules for who can change what, so growth stays safe.',
    ],
    next: 'Upgrades become routine, and the platform quietly supports the whole business.',
  },
  {
    id: 'fly',
    name: 'Fly',
    line: 'It works. Now make it remarkable.',
    signs: [
      'The platform is stable, trusted and part of daily life.',
      'You are looking at automation, AI and better experiences for your people.',
      'You want a second pair of eyes you can trust, not a long project.',
    ],
    help: [
      'I help you pick improvements that make a real difference, and skip the shiny ones that do not.',
      'I pilot new features such as virtual agents and automation in small, safe steps.',
      'I stay on call as a trusted advisor, for a few hours a month or a few weeks a year.',
    ],
  },
]
