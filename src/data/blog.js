// Blog posts, newest first. To add a post, copy one block, give it a new `slug` and edit the text.
// `date` is YYYY-MM-DD. Links in text: [label](url). `sources` are keys from SOURCES in guides.js.

export const POSTS = [
  {
    slug: 'uk-graduate-visa-18-months-2027',
    title: 'UK Graduate Visa Cut to 18 Months from January 2027',
    description: 'From 1 January 2027 the UK Graduate visa lasts 18 months, not 2 years. See who is affected, what it costs and how students from Punjab should plan.',
    category: 'UK',
    img: '/img/dest-uk.webp',
    alt: 'London skyline',
    date: '2026-12-31',
    intro: 'The UK’s post-study work visa, often called PSW, is getting shorter. If you apply for the Graduate visa on or after 1 January 2027, you will get 18 months instead of 2 years. Here is what that means for students from Punjab.',
    sections: [
      {
        h: 'What has changed?',
        table: {
          head: ['When you apply', 'Bachelor’s or master’s', 'PhD or other doctorate'],
          rows: [
            ['On or before 31 December 2026', '2 years', '3 years'],
            ['On or after 1 January 2027', '18 months', '3 years'],
          ],
        },
        after: ['The date you apply is what counts. It does not matter when you started or finished your course.'],
      },
      {
        h: 'How much does the Graduate visa cost?',
        p: ['The application fee is £937. You also pay the healthcare surcharge, which is usually £1,035 for each year. Include this in your budget from the beginning, because it comes at the end of your course when money is often tight.'],
      },
      {
        h: 'Can you extend it?',
        p: ['No. The Graduate visa cannot be extended. To stay longer, you need to switch to another visa, such as the Skilled Worker visa, which needs a job with a licensed sponsor.'],
      },
      {
        h: 'Is the UK still worth it?',
        p: ['For many students, yes. But 18 months goes quickly, so the plan needs to be stronger than before:'],
        ul: [
          'Choose a course that leads to a real job, not only the cheapest one',
          'Look at the university’s placement support before you accept an offer',
          'Start applying for jobs in your final term, not after your results',
          'Focus on employers who hold a sponsor licence',
          'Do not rely on UK earnings to pay your tuition fee',
        ],
      },
      {
        h: 'Get advice before you choose a course',
        p: ['If you are planning a 2027 intake, talk to us first. We will compare the UK with [Canada](/destinations/canada) and [Australia](/destinations/australia) for your marks and budget, and tell you honestly which one makes sense. You can also see the full [UK Student visa costs](/destinations/uk).'],
      },
    ],
    faqs: [
      { q: 'I started my UK course in 2025. Will I get 2 years?', a: 'Only if you applied for the Graduate visa by 31 December 2026. Applications from 1 January 2027 get 18 months, whenever the course started.' },
      { q: 'Does the change affect PhD students?', a: 'No. Graduates with a PhD or other doctorate still get 3 years.' },
    ],
    sources: ['ukGraduate', 'ukStudent'],
  },
  {
    slug: 'uk-study-visa-without-ielts',
    title: 'UK Study Visa Without IELTS: Is It Possible in 2027?',
    description: 'Yes, some students can get a UK study visa without IELTS. Learn how universities assess English, what level you need and which mistakes to avoid.',
    category: 'UK',
    img: '/img/vs-uk.webp',
    alt: 'Student planning to study in the UK',
    date: '2026-12-31',
    intro: 'Yes, it is possible to get a UK study visa without IELTS, but not without proving your English. The difference matters. Here is how it works for Indian students.',
    sections: [
      {
        h: 'What English level does the UK ask for?',
        ul: [
          'Degree level or above: CEFR level B2 in reading, writing, speaking and listening',
          'Below degree level: CEFR level B1',
        ],
        after: ['IELTS is only one way to prove this. It is not the only way.'],
      },
      {
        h: 'Ways to prove English without IELTS',
        ul: [
          'University assessment: for degree-level courses, a UK higher education provider can check your English itself, as long as you meet level B2',
          'Another approved test: you can take a different Secure English Language Test from the UK government’s approved list',
          'A degree taught in English: if you studied your degree in English outside the UK, you can use it with an assessment from Ecctis',
          'Earlier UK study: a UK degree, or UK school qualifications started when you were under 18, can also count',
        ],
      },
      {
        h: 'Does 12th class English or an MOI letter work?',
        p: [
          'It depends on the university. Some may consider your 12th English marks or a Medium of Instruction (MOI) letter as part of their own assessment, and some will also interview you. Others insist on a test. Each university sets its own policy and can change it for any intake.',
          'India is not on the UK’s list of majority English-speaking countries, so an Indian passport alone does not exempt you.',
        ],
      },
      {
        h: 'Should you still take IELTS?',
        p: ['Often, yes. A good score gives you more universities to choose from, may help with scholarships and prepares you for lectures and interviews. If your spoken English is weak, studying without a test only moves the problem to the UK.'],
      },
      {
        h: 'Mistakes to avoid',
        ul: [
          'Paying a deposit before the university confirms your English proof in writing',
          'Using a fake MOI letter, which can lead to a refusal and a long ban',
          'Believing anyone who says “no IELTS means guaranteed visa”',
          'Forgetting that you may still be asked about your course in an interview',
        ],
      },
      {
        h: 'Check your profile for free',
        p: ['Send us your 12th or degree marksheets and we will tell you which UK universities may accept them. [Book a free assessment](/contact) or see the full [UK visa costs and rules](/destinations/uk).'],
      },
    ],
    faqs: [
      { q: 'Can I get a UK visa without IELTS after 12th?', a: 'Possibly, if a university is satisfied that your English meets level B2 for a degree course. Each university decides its own policy.' },
      { q: 'Is PTE accepted for the UK?', a: 'Only tests on the UK government’s approved list count as a Secure English Language Test. Check the exact test name on GOV.UK before you book.' },
    ],
    sources: ['ukEnglish', 'ukStudent'],
  },
  {
    slug: 'canada-study-visa-refused-what-to-do',
    title: 'Canada Study Visa Refused? What to Do Next',
    description: 'Canada study permit refused? Understand the common reasons, what to fix and when to reapply, from Punjab Immigration in Amritsar.',
    category: 'Canada',
    img: '/img/dest-canada.webp',
    alt: 'Canadian city skyline',
    date: '2026-12-31',
    intro: 'A refusal letter hurts, especially after months of work. But for many students it is not the end. The important thing is not to rush and send the same file again.',
    sections: [
      {
        h: 'Step 1: Read the refusal letter carefully',
        p: ['The letter tells you which parts of the application did not satisfy the officer. The Canadian government says a study permit may be refused if you do not have:'],
        ul: [
          'A valid letter of acceptance',
          'Proof of enough money to support yourself',
          'A passed medical exam, if one was needed',
          'A convincing explanation of your main purpose and your plan to leave Canada at the end of your studies',
        ],
      },
      {
        h: 'Step 2: Find the real reason',
        p: ['Money and the intention to leave Canada are among the most common grounds for refusal. Ask yourself honestly:'],
        ul: [
          'Did the bank statements explain where the money came from?',
          'Does this course make sense after your earlier studies or job?',
          'Was the study plan personal, or copied from the internet?',
          'Were gaps, past refusals and family details fully explained?',
        ],
      },
      {
        h: 'Step 3: Fix it with new evidence',
        p: ['Canada’s immigration department warns that applying again with the same information will not change the decision. A new application needs something new: clearer funds, a better course choice, a stronger study plan or missing documents.'],
      },
      {
        h: 'Step 4: Check that your documents are still valid',
        ul: [
          'Funds: one person now needs CAD $23,448 for living costs outside Quebec, plus tuition and travel',
          'Attestation letter: you cannot reuse a provincial attestation letter (PAL) after a refusal, so you need a new one if your course requires it',
          'Letter of acceptance: ask your college to move your start date if the intake has passed',
        ],
      },
      {
        h: 'When should you reapply?',
        p: ['There is usually no fixed waiting period, but the right time is when the problem is fixed, not the next morning. In some cases another intake, another course or another country such as the [UK](/destinations/uk) or [Australia](/destinations/australia) is the better choice.'],
      },
      {
        h: 'Get your refusal reviewed in Amritsar',
        p: ['Bring your refusal letter and a copy of the full application to our Ranjit Avenue office. We will go through it with you and tell you honestly whether to reapply. [Book a free assessment](/contact) to start.'],
      },
    ],
    faqs: [
      { q: 'Will a Canada refusal affect my UK or Australia visa?', a: 'You must declare it if the form asks. A refusal does not automatically mean another one, but hiding it can cause serious trouble.' },
      { q: 'How many times can I apply for a Canada study permit?', a: 'There is generally no set limit. But repeating the same application wastes fees and does not improve your chances.' },
    ],
    sources: ['caFunds', 'caPal'],
  },
  {
    slug: 'canada-study-permit-cost-2027',
    title: 'Canada Study Permit Cost for 2027: Funds and Fees',
    description: 'How much money do you need for a Canada study permit in 2027? See the living funds, visa fees and hidden costs for students from Punjab.',
    category: 'Canada',
    img: '/img/vs-canada.webp',
    alt: 'Student planning to study in Canada',
    date: '2026-12-31',
    intro: 'Canada raised the money students must show on 1 September 2026. Here is what a single student from Punjab should plan for in 2027.',
    sections: [
      {
        h: 'Government costs and required funds',
        table: {
          head: ['Item', 'Amount'],
          rows: [
            ['Living funds for one person (outside Quebec)', 'CAD $23,448'],
            ['Study permit fee', 'CAD $150'],
            ['Biometrics', 'CAD $85'],
            ['Tuition', 'First year’s fee; varies by college and course'],
            ['Travel', 'Your flight to Canada'],
          ],
        },
        after: ['The living amount is on top of tuition and travel. Before 1 September 2026 it was CAD $22,895, so older articles and videos may show the wrong figure.'],
      },
      {
        h: 'Costs people forget',
        ul: [
          'English test and any retest',
          'College application fees and the seat deposit',
          'Medical exam, courier and document translation',
          'First month’s rent and deposit, bedding and winter clothes',
          'Changes in the rupee exchange rate',
        ],
      },
      {
        h: 'How to show your funds properly',
        ul: [
          'Use money that is genuinely available to you or your parents',
          'Explain large recent deposits, for example with a land sale deed or loan letter',
          'Add income proof such as tax returns, J-forms or salary slips',
          'Never use a “show money” agent, as false documents can lead to a ban',
        ],
      },
      {
        h: 'Can part-time work cover the cost?',
        p: ['Not fully. Eligible students can work up to 24 hours a week off campus during term. That can help with daily expenses, but you should not depend on it for tuition.'],
      },
      {
        h: 'Plan your budget with us',
        p: ['We can help you plan the full cost of the course you are considering. See more on our [Canada page](/destinations/canada) or [book a free assessment](/contact).'],
      },
    ],
    faqs: [
      { q: 'Is a GIC still compulsory for Canada?', a: 'It was a requirement of the SDS route, which has closed. A GIC can still be used as one way to show funds in a regular application.' },
      { q: 'How much bank balance is needed for a Canada student visa?', a: 'For one person outside Quebec: CAD $23,448 for living costs, plus your first year’s tuition and travel.' },
    ],
    sources: ['caFunds', 'caFees', 'caWork'],
  },
  {
    slug: 'australia-student-visa-new-rules-cost',
    title: 'Australia Student Visa: New Rules and Costs for 2027',
    description: 'Australia changed its student visa rules on 2 October 2026. See the new visa charge, funds, work hours and family rules for Indian students.',
    category: 'Australia',
    img: '/img/dest-australia.webp',
    alt: 'Sydney skyline',
    date: '2026-12-31',
    intro: 'Australia is still a popular choice for students from Punjab, but it became more expensive and stricter in 2026. Here is what to know before you apply for a 2027 intake.',
    sections: [
      {
        h: 'What does it cost?',
        table: {
          head: ['Item', 'What to expect'],
          rows: [
            ['Student visa charge (subclass 500)', 'A$2,500, reported for applications from 1 July 2026'],
            ['Living funds for one person', 'About A$29,710 for 12 months'],
            ['Tuition', 'Varies by course and university'],
            ['Health cover (OSHC)', 'Depends on the provider and length of stay'],
          ],
        },
        after: ['The visa charge is a big amount to lose on a weak application, so get the file right the first time. Confirm the latest charge on the Home Affairs website before paying.'],
      },
      {
        h: 'What changed on 2 October 2026?',
        ul: [
          'Many temporary visa holders in Australia can no longer apply for a student visa from inside the country',
          'Students already there may also be restricted when they apply for another student visa',
          'Partners and children are generally harder to include, unless an exemption applies',
        ],
        after: ['The plan of going on a visitor visa and changing to a student visa later is no longer a safe one.'],
      },
      {
        h: 'Can you work while studying?',
        p: ['Yes. Student visa holders can work up to 48 hours a fortnight while the course is running, and without a limit during course breaks. You cannot start before your course begins.'],
      },
      {
        h: 'How to make your application stronger',
        ul: [
          'Pick a course that follows from your past studies or work',
          'Explain why you chose Australia over a similar course in India',
          'Show clean funds with a clear source',
          'Avoid changing to a cheaper college after you arrive, as it can put your visa at risk',
        ],
      },
      {
        h: 'Talk to us before you pay',
        p: ['We will check your profile, budget and family situation against the new rules. See our [Australia page](/destinations/australia) or [book a free assessment](/contact).'],
      },
    ],
    faqs: [
      { q: 'Can I take my wife or husband to Australia on a student visa?', a: 'It has been harder since 2 October 2026 and generally needs an exemption. Have your case checked before you apply.' },
      { q: 'What is the age limit for the Australian post-study work visa?', a: 'For the Temporary Graduate visa (subclass 485) you normally need to be 35 or under, with some exceptions.' },
    ],
    sources: ['auStudent', 'auGuide', 'auGrad'],
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
