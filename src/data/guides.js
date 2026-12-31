// Longer guides shown on the visa and country pages.
// Rules change often: when you update a figure, check the official source and change `checked`.
// Text supports links written as [label](url).

const SRC = {
  caFunds: ['Canada: proof of funds', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html'],
  caPal: ['Canada: attestation letters', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/provincial-attestation-letter.html'],
  caWork: ['Canada: working off campus', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/work-off-campus.html'],
  caPgwp: ['Canada: PGWP eligibility', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation/eligibility.html'],
  caFees: ['Canada: fee list', 'https://ircc.canada.ca/english/information/fees/fees.asp'],
  ukStudent: ['UK: Student visa', 'https://www.gov.uk/student-visa'],
  ukMoney: ['UK: money you need', 'https://www.gov.uk/student-visa/money'],
  ukEnglish: ['UK: knowledge of English', 'https://www.gov.uk/student-visa/knowledge-of-english'],
  ukFamily: ['UK: partner and children', 'https://www.gov.uk/student-visa/family-members'],
  ukGraduate: ['UK: Graduate visa', 'https://www.gov.uk/graduate-visa'],
  auStudent: ['Australia: Student visa (500)', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500'],
  auGuide: ['Study Australia: student visa', 'https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/student-visa-subclass-500'],
  auGrad: ['Study Australia: graduate visa (485)', 'https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/temporary-graduate-visa-subclass-485'],
  usVisa: ['US: student visas', 'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html'],
  usSevis: ['US: I-901 SEVIS fee', 'https://www.ice.gov/sevis/i901'],
  usOpt: ['US: OPT for F-1 students', 'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students'],
};

export const SOURCES = SRC;
export const CHECKED = '31 December 2026';

export const GUIDES = {
  'study-visa': {
    title: 'Study visa guide for students from Punjab',
    sections: [
      {
        h: 'Which country suits you?',
        p: ['There is no single best country. The right choice depends on your marks, your budget, your English score and what you want to do after the course. This table compares the main points.'],
        table: {
          head: ['Country', 'Living funds to show', 'Work during study', 'After the course'],
          rows: [
            ['Canada', 'CAD $23,448 for one year (outside Quebec)', 'Up to 24 hours a week off campus', 'Post-graduation work permit, if your course and English score qualify'],
            ['UK', '£1,203 a month outside London or £1,570 in London, up to 9 months', 'Depends on the conditions on your visa', 'Graduate visa: 18 months, or 3 years after a PhD'],
            ['Australia', 'About A$29,710 for one year', 'Up to 48 hours a fortnight in term time', 'Temporary Graduate visa (485), if eligible'],
            ['USA', 'Enough for the costs shown on your I-20', 'Limited; ask your college first', 'OPT: up to 12 months, plus 24 months for eligible STEM degrees'],
          ],
        },
        after: ['These living costs are on top of your tuition fee and travel.'],
      },
      {
        h: 'Documents you will usually need',
        ul: [
          'A valid passport and recent photographs',
          '10th, 12th and any degree or diploma marksheets',
          'An English test score, or other proof of English that your university accepts',
          'An offer or confirmation from the institution: LOA for Canada, CAS for the UK, CoE for Australia or I-20 for the USA',
          'Proof of funds, with a clear explanation of where the money came from',
          'A statement in your own words about why you chose this course and country',
          'Medical or tuberculosis test results, where the country asks for them',
        ],
      },
      {
        h: 'When should you start?',
        p: ['Start 8 to 12 months before your course begins. That leaves time to prepare for English tests, apply to more than one university, arrange funds properly and fix any problem before the visa deadline.'],
      },
      {
        h: 'If you have a study gap or a past refusal',
        p: ['A gap or a refusal does not automatically end your chances, but it must be explained honestly with proof, such as work letters, medical papers or course certificates. Never hide an earlier refusal. Read our guide on [what to do after a Canada study visa refusal](/blog/canada-study-visa-refused-what-to-do).'],
      },
    ],
    faqs: [
      { q: 'Can I get a study visa without IELTS?', a: 'Sometimes. In the UK, a university can assess your English itself for degree-level courses, so IELTS is not always needed. The rules differ by country and university, so check before you apply.' },
      { q: 'How much money do I need to show?', a: 'It depends on the country and course. You normally show the first year of tuition plus living costs. For example, Canada asks for CAD $23,448 in living funds for one person outside Quebec.' },
      { q: 'Can my spouse come with me?', a: 'Only in some cases. The UK now allows it mainly for PhD and research-based higher degrees, and Australia tightened its family rules in October 2026. Ask us to check your exact course.' },
      { q: 'Do you guarantee a visa?', a: 'No, and nobody honestly can. The decision is made by the visa officer. We make sure your application is complete, truthful and well explained.' },
    ],
    sources: ['caFunds', 'caWork', 'ukMoney', 'ukGraduate', 'auGuide', 'usOpt'],
  },

  'work-visa': {
    title: 'Work visa guide: what to know before you apply',
    sections: [
      {
        h: 'How a genuine work visa works',
        p: ['Most work visas start with a real job offer from an employer who is allowed to hire from abroad. The visa comes after the job, not before it.'],
        ul: [
          'Canada: many employers need a Labour Market Impact Assessment (LMIA) before you can apply for a work permit',
          'UK: the employer must be a licensed sponsor and issue a Certificate of Sponsorship',
          'Australia: the employer must be approved to sponsor you, unless you qualify for a points-based skilled visa',
          'USA: the employer files a petition for you, for example for an H-1B speciality occupation',
        ],
      },
      {
        h: 'Documents that make your file stronger',
        ul: [
          'Experience letters that show your job title, duties, dates and salary',
          'Salary slips, bank statements or tax records that match those letters',
          'Trade certificates, degrees and any skills assessment the country asks for',
          'An English test score at the level your visa route needs',
          'A police clearance certificate and a medical test, where required',
        ],
      },
      {
        h: 'How to spot a fake job offer',
        p: ['Fake overseas job offers cost families a lot of money. Be careful if someone does any of these:'],
        ul: [
          'Promises a guaranteed visa or a job without an interview',
          'Asks for a large cash payment and will not give a receipt',
          'Sends an offer letter from a free email address, or from a company you cannot find online',
          'Will not let you check the employer or licence number yourself',
        ],
        after: ['If anything about an offer letter worries you, get advice before you pay anyone.'],
      },
    ],
    faqs: [
      { q: 'Can I get a work visa without a job offer?', a: 'Usually you need one. The main exceptions are post-study work visas, permits for eligible spouses, and some points-based skilled migration routes.' },
      { q: 'Do I need IELTS for a work visa?', a: 'Many routes ask for proof of English, but the level and accepted tests differ by country and occupation. Check the rule for your exact visa before booking a test.' },
      { q: 'Can my family come with me?', a: 'It depends on the visa type and your job. Some routes allow a spouse and children and others do not, so check this before accepting an offer.' },
    ],
    sources: [],
  },

  'pr-visa': {
    title: 'How to prepare for a PR application',
    sections: [
      {
        h: 'What decides your points',
        p: ['Canada and Australia both use points to choose skilled workers. The details differ, but the same things matter most:'],
        ul: [
          'Age: younger working-age applicants usually score higher',
          'English: a higher test score is often the quickest way to add points',
          'Education: your degree or diploma normally needs an official assessment',
          'Skilled work experience: it must match the occupation you claim',
          'Extra points: for example a provincial or state nomination, or your spouse’s skills',
        ],
      },
      {
        h: 'Steps you can take now',
        ul: [
          'Take a practice English test and find out which section is pulling your score down',
          'Get your education or skills assessment started early, as it can take months',
          'Collect detailed experience letters while you are still in touch with past employers',
          'Keep your passport valid and your names and dates the same on every document',
        ],
      },
      {
        h: 'Study first, PR later?',
        p: ['Many people from Punjab plan to study abroad first and apply for PR afterwards. This can work, but a study visa never guarantees PR. Choose a course that is useful to you even if the immigration rules change. In Canada, check that your course also qualifies for a post-graduation work permit before you pay any fees.'],
      },
    ],
    sources: ['caPgwp'],
  },

  'visitor-visa': {
    title: 'How to prepare a strong visitor visa file',
    sections: [
      {
        h: 'What the visa officer wants to know',
        p: ['Every visitor application comes down to three questions: why are you travelling, who is paying, and why will you come back? Your documents should answer all three without the officer having to guess.'],
      },
      {
        h: 'Documents to collect',
        ul: [
          'Passport, including old passports that show earlier travel',
          'Bank statements for the last few months, with an explanation of any large deposit',
          'Job letter with approved leave, or business and tax papers if you are self-employed',
          'Property, family or farming records that show your ties to India',
          'Invitation letter and proof of status from the relative or friend you are visiting',
          'A simple day-by-day travel plan that matches your budget',
        ],
      },
      {
        h: 'Mistakes that lead to refusals',
        ul: [
          'A sudden large deposit with no explanation',
          'A long trip that does not fit your income or leave from work',
          'Different dates or details in the form, letters and bookings',
          'Not mentioning a past refusal from any country',
        ],
        after: ['Do not buy a non-refundable ticket before you have the visa, unless the country specifically asks for it.'],
      },
    ],
    sources: [],
  },

  canada: {
    title: 'Canada study permit: costs and rules for 2026–27',
    sections: [
      {
        h: 'Key numbers',
        table: {
          head: ['Item', 'Current rule'],
          rows: [
            ['Living funds for one person', 'CAD $23,448 for a year, outside Quebec, on top of tuition and travel'],
            ['Study permit fee', 'CAD $150'],
            ['Biometrics fee', 'CAD $85 per person'],
            ['Work during term', 'Up to 24 hours a week off campus'],
            ['Work during scheduled breaks', 'No weekly limit, if you are eligible'],
          ],
        },
      },
      {
        h: 'Do you need an attestation letter (PAL)?',
        p: [
          'Most college and undergraduate students need a provincial or territorial attestation letter, which you get through your college or university. Since 1 January 2026, students joining a master’s or doctoral degree at a public institution do not need one.',
          'Letters issued for 2026 are valid only until 31 December 2026. If you apply in 2027, you need a letter for the 2027 intake year.',
        ],
      },
      {
        h: 'Will you get a work permit after the course?',
        p: ['Not every course leads to a post-graduation work permit (PGWP). Check these two points before you pay a deposit:'],
        ul: [
          'English: CLB 7 in all four skills for bachelor’s, master’s and doctoral graduates, or CLB 5 for college and other non-university courses',
          'Field of study: no restriction for bachelor’s, master’s and doctoral degrees, but other courses must be on the approved list',
        ],
      },
    ],
    faqs: [
      { q: 'Is SDS still available for Indian students?', a: 'No. The Student Direct Stream closed in November 2024. All students now apply through the regular study permit process.' },
      { q: 'How many hours can a student work in Canada?', a: 'Eligible students can work up to 24 hours a week off campus during term, and without a weekly limit during scheduled breaks.' },
      { q: 'My Canada visa was refused. Can I apply again?', a: 'Usually yes, but sending the same file again rarely helps. First understand the reason for refusal, then apply with new and stronger information.' },
    ],
    sources: ['caFunds', 'caFees', 'caPal', 'caWork', 'caPgwp'],
  },

  uk: {
    title: 'UK Student visa: costs and rules for 2027',
    sections: [
      {
        h: 'Key numbers',
        table: {
          head: ['Item', 'Current rule'],
          rows: [
            ['Student visa fee', '£558 when applying from outside the UK'],
            ['Healthcare surcharge', '£776 for each year of the visa'],
            ['Living funds, outside London', '£1,203 a month for up to 9 months (£10,827 in total)'],
            ['Living funds, London', '£1,570 a month for up to 9 months (£14,130 in total)'],
            ['Earliest you can apply', '6 months before the course starts'],
            ['Usual decision time', 'Within 3 weeks when applying from outside the UK'],
          ],
        },
        after: ['You also need the first year’s course fee shown on your CAS. The money must stay in the account for at least 28 days in a row, and that period must end no more than 31 days before you apply.'],
      },
      {
        h: 'English and IELTS',
        p: ['Degree-level courses need English at CEFR level B2, and courses below degree level need B1. A university can assess your English itself for degree-level study, so some students do not need IELTS. See our guide to a [UK study visa without IELTS](/blog/uk-study-visa-without-ielts).'],
      },
      {
        h: 'After your course: 18 months, not 2 years',
        p: ['If you apply for the Graduate visa on or after 1 January 2027, you get 18 months, or 3 years if you finished a PhD or other doctorate. What matters is the date you apply, not the date you started or finished the course. Read more about the [Graduate visa change](/blog/uk-graduate-visa-18-months-2027).'],
      },
      {
        h: 'Bringing your family',
        p: ['For courses that started on or after 1 January 2024, you can normally bring a partner or children only if you are doing a PhD, another doctorate or a research-based higher degree. Government-sponsored students on courses longer than 6 months can also qualify.'],
      },
    ],
    faqs: [
      { q: 'How much bank balance is needed for a UK student visa?', a: 'You need your first year’s unpaid tuition plus living costs: up to £10,827 outside London or £14,130 in London, held for at least 28 days in a row.' },
      { q: 'Can a master’s student take a spouse to the UK?', a: 'For a taught master’s, normally no. Dependants are allowed mainly for PhD, doctoral and research-based higher degrees.' },
      { q: 'Do Indian students need a TB test for the UK?', a: 'Yes, if you live in India and are going for 6 months or more. The certificate is valid for 6 months from the date of the X-ray.' },
    ],
    sources: ['ukStudent', 'ukMoney', 'ukEnglish', 'ukFamily', 'ukGraduate'],
  },

  australia: {
    title: 'Australia Student visa: costs and new rules',
    sections: [
      {
        h: 'Key numbers',
        table: {
          head: ['Item', 'What to expect'],
          rows: [
            ['Student visa (subclass 500) charge', 'A$2,500, reported for applications from 1 July 2026'],
            ['Living funds for one person', 'About A$29,710 for 12 months, on top of tuition and travel'],
            ['Work during term', 'Up to 48 hours a fortnight'],
            ['Work during course breaks', 'No limit'],
            ['Health cover', 'Overseas Student Health Cover (OSHC) for your stay, unless you are exempt'],
          ],
        },
        after: ['Charges can change, so confirm the current amount on the Home Affairs website before you pay.'],
      },
      {
        h: 'New rules from 2 October 2026',
        p: [
          'Australia changed its student visa rules on 2 October 2026. Many people already in Australia on another temporary visa can no longer apply for a student visa from inside the country, and family members are harder to include.',
          'For most students from Punjab, this means planning the right course the first time and applying from India. Some exemptions exist, so ask us before you decide.',
        ],
      },
      {
        h: 'Before you apply',
        ul: [
          'Get your Confirmation of Enrolment (CoE), which is generally needed before you apply and must still be valid when your visa is decided',
          'Arrange your health cover to start in time',
          'Explain clearly why you chose this course, this college and Australia',
          'Do not start work before your course begins',
        ],
      },
      {
        h: 'Staying to work after your course',
        p: ['The Temporary Graduate visa (subclass 485) lets eligible graduates stay and work. You normally need to be 35 or under, and the length of stay depends on your qualification.'],
      },
    ],
    faqs: [
      { q: 'How many hours can students work in Australia?', a: 'Up to 48 hours a fortnight while your course is in session, with no limit during course breaks. You cannot start work before the course begins.' },
      { q: 'Can I go on a visitor visa and change to a student visa there?', a: 'Do not plan on it. Since the October 2026 changes, most people need to apply for a student visa from outside Australia.' },
      { q: 'Can my spouse join me?', a: 'It is harder since 2 October 2026, and an exemption is generally needed. Check your case before you apply.' },
    ],
    sources: ['auStudent', 'auGuide', 'auGrad'],
  },

  us: {
    title: 'US F-1 student visa: costs and steps',
    sections: [
      {
        h: 'Main visa costs',
        table: {
          head: ['Item', 'Amount'],
          rows: [
            ['Visa application (MRV) fee', 'Around US$185'],
            ['SEVIS I-901 fee', 'US$350, paid separately'],
          ],
        },
        after: ['A new US$250 “visa integrity fee” has also been passed into law. Reports differ on whether it is being collected in India yet, so check the official website before your interview.'],
      },
      {
        h: 'The F-1 process',
        ul: [
          'Get admission to a US college that is approved to accept international students',
          'Receive your Form I-20 and check that every detail is correct',
          'Pay the SEVIS fee and keep the receipt',
          'Complete the DS-160 form, pay the visa fee and book your interview',
          'Attend the interview with your I-20, financial papers and academic records',
        ],
      },
      {
        h: 'Preparing for the interview',
        p: ['Interviews are often short, so be ready to explain in simple words why you chose this college, how the course helps your career, who is paying and what you plan to do afterwards. Learn your own file. Do not memorise a script.'],
      },
      {
        h: 'Working after your degree',
        p: ['Optional Practical Training (OPT) allows up to 12 months of work related to your course. Graduates with an eligible STEM degree can apply for 24 more months if their employer uses E-Verify.'],
      },
    ],
    faqs: [
      { q: 'How long can I work in the USA after study?', a: 'Up to 12 months on OPT, plus a 24-month extension for eligible STEM graduates. You cannot start until your work authorisation card arrives.' },
      { q: 'Is a US visa guaranteed if I have an I-20?', a: 'No. The I-20 lets you apply for the visa. The consular officer makes the final decision after your interview.' },
    ],
    sources: ['usVisa', 'usSevis', 'usOpt'],
  },
};
