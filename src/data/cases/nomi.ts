import type { CaseStudyContent } from '../../components/case/CaseStudy'

const ROOT = '/Nomi%20Product%20Files/'

export const nomiCase: CaseStudyContent = {
  slug: 'nomi',
  overview: {
    statement: 'One curriculum identity. One continuous learning journey.',
    body: [
      'Nomi is an adaptive AI learning companion for secondary school learners. It observes assessed practice, identifies patterns in performance, and uses that evidence to recommend what the learner should do next.',
      'The web app connects authentication, onboarding, subject discovery, structured learning paths, assessed practice, contextual tutoring, and progress. Each area uses the same learner evidence, so one practice result can shape recommendations throughout the product.',
    ],
    question: 'How might a learning product adapt to the learner without making the experience feel opaque or controlling?',
  },
  problem: {
    statement: 'A score shows what happened. It rarely tells a learner what to do next.',
    body: ['Many education products organise content effectively but leave learners to interpret their own results. Practice and progress become disconnected, recommendations arrive without context, and AI is reduced to a blank chat box that only helps when the learner already knows what to ask.'],
    points: [
      'Turn assessed answers into useful next actions.',
      'Preserve the selected topic across Learn, Practice, Progress, and Nomi.',
      'Explain adaptation through visible states and plain language.',
      'Give the AI tutor relevant context before a conversation begins.',
      'Support focused mobile use and a productive desktop dashboard.',
    ],
    note: { sticky: true, text: 'Nomi needed to turn learning evidence into direction while keeping the learner informed and in control.' },
  },
  role: {
    statement: 'From interaction model through implementation.',
    points: [
      'Product definition and feature prioritisation.',
      'User flows and information architecture.',
      'Adaptive learning rules and AI boundaries.',
      'Responsive interaction design, authentication and onboarding.',
      'Design system and component behaviour.',
      'Frontend implementation and production verification.',
    ],
    body: ['Working close to the code mattered because the hardest product problems appeared between screens: route transitions, topic identity, persistence, loading behaviour, and the handoff from assessment to tutoring.'],
  },
  decisions: [
    {
      title: 'Designing the learning loop',
      statement: 'Assessment became an input for the next learning decision.',
      flow: {
        label: 'The learning loop',
        kind: 'loop',
        loopLabel: 'Each session shapes the next recommendation',
        steps: [
          { title: 'Learn', actor: 'Learner', copy: 'Choose or resume a curriculum topic.' },
          { title: 'Practise', actor: 'Learner', copy: 'Complete a focused five-question assessment.' },
          { title: 'Evaluate', actor: 'System', copy: 'Record accuracy, difficulty, and misconception evidence.' },
          { title: 'Adapt', actor: 'System', highlight: true, copy: 'Update mastery, challenge, intervention, and the recommended next action.' },
          { title: 'Continue', actor: 'Learner', copy: 'Practise again, move through the path, or review weak areas with Nomi.' },
        ],
      },
      body: ['Five questions create a clear commitment and a visible completion point while collecting several signals. The completion screen becomes a decision moment: continue practising, return to the path, or review weak spots with Nomi.'],
    },
    {
      title: 'Making adaptation understandable',
      statement: 'The system recommends. The learner still chooses.',
      body: [
        'The adaptive engine is rule based and inspectable. It considers correctness, question difficulty, recent accuracy, repeated easy success, recurring misconceptions, and recency. Mastery stays bounded from 0 to 100, difficulty within ten levels, and one wrong answer cannot erase substantial progress.',
        'The interface explains what Nomi noticed and what is changing without exposing internal scoring rules.',
      ],
    },
    {
      title: 'Solving continuity',
      statement: 'Topic identity became a product rule, not display copy.',
      body: [
        'After a Factorisation session, the tutor could inherit stale shared state and show the generic label “Practice.” Several parts of the product were competing to define the learner’s context.',
        'I made canonical curriculum and route identity authoritative. The topic selected in Home or Learn travels into Practice and then into Nomi. The latest session supplies supporting evidence, but shared state cannot overwrite the canonical topic.',
      ],
    },
    {
      title: 'Giving AI a defined role',
      statement: 'Nomi is both the system and the tutor.',
      body: ['Nomi the system interprets evidence and shapes recommendations. Nomi the tutor explains concepts and reviews mistakes in a dedicated space, starting with the canonical topic, recent performance, mastery, difficulty and misconception evidence, so a learner arriving from Practice never has to restate the problem.'],
      points: [
        'Answer evaluation and mastery updates run on the server.',
        'Attempts, progress, and misconception state persist together.',
        'Generative AI may explain or produce bounded learning material.',
        'AI cannot silently rewrite progress or invent curriculum structure.',
      ],
    },
    {
      title: 'One shell for desktop and mobile',
      statement: 'A productive desktop dashboard with a focused mobile experience.',
      map: {
        label: 'Navigation map',
        root: { label: 'Sign up or log in', path: true, children: [
          { label: 'Email confirmation' },
          { label: 'Onboarding', path: true, children: [
            { label: 'Subject selection' },
            { label: 'Main navigation', path: true, children: [
              { label: 'Home', children: [{ label: 'Recommendations' }] },
              { label: 'Learn', children: [{ label: 'Subject catalogue' }, { label: 'Subject detail' }] },
              { label: 'Practice', path: true, children: [{ label: 'Five questions' }, { label: 'Hint and retry' }, { label: 'Completion', path: true }] },
              { label: 'Nomi', children: [{ label: 'Tutoring in context' }] },
              { label: 'Progress', children: [{ label: 'Mastery' }, { label: 'Misconceptions' }] },
              { label: 'Settings' },
            ] },
          ] },
          { label: 'Password recovery' },
        ] },
      },
      body: ['Navigation centres five destinations: Home, Learn, Practice, Nomi, and Progress. Desktop uses a persistent sidebar and dashboard header; mobile uses a slide-in menu that keeps the same hierarchy while preserving screen space.'],
    },
    {
      title: 'A visual system with a personality',
      statement: 'Intelligent, warm, and playful at the moments that need it.',
      body: ['A warm cream canvas, Nomi purple for primary actions and adaptive guidance, Bricolage Grotesque with Inter, distinct subject identities, and complete light and dark themes. The mascot communicates rather than decorates: its curious, supportive, thinking and celebrating states appear when tone helps explain the moment.'],
    },
  ],
  outcome: {
    statement: 'A complete path from account creation to an evidence-backed next action.',
    points: [
      'Email and Google authentication, confirmation and password recovery.',
      'Learner onboarding, subject selection and protected routes.',
      'Evidence-backed Home recommendations and a searchable subject catalogue.',
      'Five-question assessed Practice with hint, retry and reinforcement states.',
      'Mastery, difficulty, accuracy and misconception tracking.',
      'Contextual tutoring, responsive Progress views, and full account settings.',
    ],
    body: ['I verified the build through deterministic domain tests, component tests, type checking, production builds, authenticated browser flows, responsive review, and the complete Factorisation journey.'],
    links: [{ label: 'Open Nomi web app', url: 'https://nomi-alpha-bay.vercel.app' }],
  },
  reflection: {
    statement: 'The hardest part of an adaptive product is preserving meaning across the system.',
    points: [
      'Topic identity became canonical data rather than display copy.',
      'Progress shifted from generic charts to actionable learning evidence.',
      'The AI tutor became one part of a wider adaptive system.',
      'Loading, empty, recovery, and error states became core product work.',
    ],
    body: ['Next I would test whether learners understand why Nomi recommends a topic, whether five questions feel focused or too short, which feedback language motivates another attempt, and how the adaptive rules calibrate with real learner behaviour.'],
  },
  media: [
    { src: `${ROOT}02-five-question-practice.mp4`, layout: 'half', title: 'Focused practice', caption: 'A five-question session explains feedback as each answer is marked.' },
    { src: `${ROOT}03-practice-completion.mp4`, layout: 'half', title: 'Completion', caption: 'The end of a session offers the next useful action instead of just a score.' },
    { src: `${ROOT}04-factorisation-completion-context.mp4`, layout: 'half', title: 'Factorisation complete', caption: 'The canonical topic and session evidence are carried out of Practice.' },
    { src: `${ROOT}05-contextual-nomi-tutoring.mp4`, layout: 'half', title: 'Tutoring with context', caption: 'Nomi opens on the same topic, already aware of the recent session.' },
    { src: `${ROOT}06-desktop-application-shell.mp4`, layout: 'half', title: 'Desktop shell', caption: 'Persistent sidebar and dashboard header for productive sessions.' },
    { src: `${ROOT}07-mobile-navigation.mp4`, layout: 'half', title: 'Mobile navigation', caption: 'A slide-in menu keeps the same five destinations on a small screen.' },
    { src: `${ROOT}08-onboarding-and-subject-selection.mp4`, layout: 'half', title: 'Onboarding', caption: 'Choosing a first subject uses the same catalogue as adding one later.' },
    { src: `${ROOT}09-learn-and-subject-detail.mp4`, layout: 'half', title: 'Subject detail', caption: 'Search, field filters and subject cards lead into a detail view with Nomi’s mood.' },
    { src: `${ROOT}10-nomi-character-states.mp4`, layout: 'half', title: 'Character states', caption: 'Curious, supportive, thinking and celebrating moods, each tied to a moment.' },
    { src: `${ROOT}11-light-and-dark-themes.mp4`, layout: 'half', title: 'Light and dark', caption: 'The full product in both themes, with subject colours kept distinct.' },
    { src: `${ROOT}12-complete-product-journey.mp4`, title: 'The complete journey', caption: 'Sign up, onboarding, Home, Learn, Practice, Nomi and Progress in one continuous run.' },
  ],
}
