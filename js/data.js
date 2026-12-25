// EVERYTHING YOU MIGHT WANT TO EDIT LIVES HERE.
// Change a number once and it changes on every page.

export const FACTS = {
  founded: '2017',
  minds: '20,000+',
  sessions: '600+',
  trainers: '25+',
  industries: '12+'
};

export const CONTACT = {
  email: 'connect@braingeniehub.com',
  phone: '+91 96294 36241',
  phoneLink: '+919629436241',
  linkedin: 'https://www.linkedin.com/in/mohanapriyaa-t/',
  youtube: 'https://www.youtube.com/@braingenietrainings7961',
  facebook: 'https://m.facebook.com/BrainGenieEducare/',
  // Paste a form endpoint here (for example from formspree.io) and the contact form
  // will deliver messages straight to your inbox. Empty = it opens the visitor's email app.
  formEndpoint: ''
};

export const CLIENTS = [
  { name: 'L&T', logo: 'lt.svg' },
  { name: 'SRF', logo: 'srf.svg' },
  { name: 'ONGC', logo: 'ongc.png' },
  { name: 'Indian Overseas Bank', logo: 'iob.png' },
  { name: 'HC Intellect', logo: 'hc-intellect.svg' },
  { name: 'Cholamandalam MS General Insurance' },
  { name: 'India Cements Capital' },
  { name: 'Sona Comstar' },
  { name: 'Anthology' },
  { name: 'InspiriSYS' }
];

export const VOICES = [
  { quote: 'We could sense huge transformation in employees in their confidence level, communication and behavior.', name: 'M. Robert Rajasekeran', role: 'Principal, L&T Construction', about: 'Three-week training with Mohanapriyaa and Ranjani', logo: 'lt.svg' },
  { quote: 'Your ability to simplify complex concepts and provide practical, real-world examples were particularly impressive.', name: 'Dhivya G', role: 'Manager, Human Resources, HC Intellect', about: 'Three-day Effective Leadership Training', logo: 'hc-intellect.svg' },
  { quote: 'Needless to say, your engagement and commitment to the assignment is one of the best in the industry.', name: 'Managing Director', role: 'European automotive MNC', about: 'TRIAD TNA and leadership change programme' },
  { quote: 'I would like to thank you and your team on behalf of SRF, for the excellent services provided to us for the past eight months.', name: 'Mrs. Vanilakshmi', role: 'HR, SRF Private Limited', about: 'Eight months of corporate training', logo: 'srf.svg' },
  { quote: 'The sessions were engaging and the trainer was very professional.', name: 'P. Venkatachalam', role: 'HR Manager, India Cements Capital', about: 'Communication training' }
];

// theme: leadership | communication | collaboration | sales | culture
export const STORIES = [
  { id: 'rnd', big: '450+', unit: 'engineers, 22 cohorts', client: 'Leading automotive R&D centre', title: 'Strengthening human skills in R&D', theme: 'communication', who: 'R&D engineers across 22 learning cohorts', challenge: ['Communication gaps held back effectiveness', 'Critical thinking needed strengthening', 'Accountability and ownership had to improve'], approach: [['Communication Gym', 'Practice, feedback and refinement'], ['Think Better Challenge', 'Critical thinking through simulations'], ['Ownership Shift', 'Experiences that build accountability and initiative']], results: ['Participants became more confident contributors', 'Managers reported examples of increased ownership', 'Discussions expanded beyond technical expertise'], outcome: 'Stronger human skills for high-performing R&D teams.' },
  { id: 'automotive', big: '0', unit: 'attrition in the six months after work began', client: 'European automotive MNC', title: 'Rebuilding belief in a leadership team', theme: 'leadership', who: 'Senior leaders responsible for growth and execution', challenge: ['Leadership gaps were holding back growth plans', 'Strategic alignment was inconsistent', 'Senior management was losing confidence in the unit'], approach: [['TRIAD diagnostic', 'Organisation, function and individual assessment'], ['Leadership X-Ray', 'Behavioural gap analysis and stakeholder insight'], ['Transformation Blueprint', 'Leadership roadmap and recommendations']], results: ['Leaders set a vision to grow the business by 100% in four years', 'Management approved the new vision', 'Previously unspoken challenges came to the surface'], outcome: 'Management regained confidence in the leaders of the business unit.' },
  { id: 'anthology', big: '30%', unit: 'rise in employee satisfaction, post-training survey', client: 'Anthology', title: 'From technical expert to trusted people leader', theme: 'leadership', who: '11 first-time managers from technical backgrounds', challenge: ['Moving from individual contributor to manager', 'Hesitant to delegate', 'Avoided difficult conversations', 'Struggled with time and priorities'], approach: [['ActionBridge', 'A 30-day journey of coaching, practice and reinforcement'], ['LeaderShift Simulation', 'A gamified route into people leadership'], ['Leadership Impact Review', 'Progress measured with managers after one month']], results: ['More effective delegation and prioritisation', 'Better and more frequent feedback', 'Difficult conversations handled well'], outcome: 'Managers moved into leadership with measurable improvement in feedback, delegation and time management.' },
  { id: 'lnt-leaders', big: '6', unit: 'months, one leadership journey', client: 'L&T leaders', title: 'A six-month leadership transformation', theme: 'leadership', who: 'Mid-level leaders across Heavy Civil, Water, and Buildings & Factories', challenge: ['Promoted for technical expertise, not people leadership', 'Difficult conversations were often avoided', 'Behaviour change was hard to sustain'], approach: [['360° Leadership Mirror', 'Feedback assessments before and after'], ['Leadership Simulation Lab', 'Real-world leadership challenges'], ['Coaching Conversations', 'Individual development and accountability']], results: ['Greater self-awareness', 'Coaching surfaced practical blind spots', 'Follow-up feedback showed movement in targeted behaviours'], outcome: 'More effective leadership across verticals through self-awareness, feedback and people skills.' },
  { id: 'inspirisys', big: '25', unit: 'people managers', client: 'InspiriSYS', title: 'Stronger conversations with Gen Z', theme: 'culture', who: 'People managers across technology and delivery', challenge: ['Difficult conversations were avoided', 'Feedback came late or unclear', 'Expectations and ownership were misaligned'], approach: [['Gen Z Voice Survey', 'Captured expectations and workplace challenges'], ['Assertive Conversations Lab', 'Simulated difficult conversations'], ['Inside a Gen Z Mind', 'Managers see the workplace through Gen Z eyes']], results: ['Clearer, more effective feedback', 'Better understanding of Gen Z', 'Stronger trust and accountability in the post-journey survey'], outcome: 'Managers handle difficult conversations with clarity and empathy.' },
  { id: 'chola', big: '6', unit: 'virtual sessions across India', client: 'Cholamandalam MS General Insurance', title: 'Women leaders, virtual journey', theme: 'leadership', who: 'Emerging and mid-level women leaders from across India', challenge: ['Limited executive presence', 'Difficulty influencing and communicating confidently', 'Learning faded between sessions'], approach: [['Leadership Quest', 'Gamified leadership experiences'], ['Story-Led Transformation', 'A queen-themed leadership journey'], ['Momentum Partners', 'Reflection, accountability and workplace action']], results: ['Participants kept revisiting their action commitments', 'Deeper leadership conversations', 'Peer accountability held momentum between sessions'], outcome: 'A stronger leadership pipeline with more confidence, visibility and influence.' },
  { id: 'lnt-construction', big: '15', unit: 'days from campus to site', client: 'L&T Construction', title: 'Workplace-ready front line supervisors', theme: 'communication', who: 'Diploma engineer trainees moving from campus to workplace', challenge: ['Strong technical skill, low communication confidence', 'Difficulty adapting to workplace expectations', 'Limited ownership and professional mindset'], approach: [['Workplace Reality Lab', 'Real-world workplace simulations'], ['Communication Playground', 'Repeated practice and feedback'], ['Launch Pad Presentation', 'Final presentation and readiness assessment']], results: ['Trainees became more willing to speak up', 'Engineers observed greater ownership', 'A shift from student to professional thinking'], outcome: 'Young engineers who contribute from day one.' },
  { id: 'india-cements', big: '30', unit: 'day action sprint', client: 'India Cements Capital', title: 'Building frontline sales confidence', theme: 'sales', who: 'Sales managers and professionals across India', challenge: ['Inconsistent sales conversations across teams', 'Objections reduced confidence and momentum', 'Winning practices were rarely shared'], approach: [['Sales Pressure Cooker', 'Objection handling and difficult-customer simulations'], ['Regional Wisdom Exchange', 'Winning practices shared across locations'], ['30-Day Action Sprint', 'Immediate workplace application']], results: ['Greater confidence with customers', 'Better preparation for sales discussions', 'Practical ideas adopted from peers in other regions'], outcome: 'More confident and consistent customer engagement.' },
  { id: 'materials', big: '4.5/5', unit: 'feedback on every training programme', client: 'Construction materials manufacturer', title: 'It started as a two-day workshop', theme: 'culture', who: 'A 300-person organisation', challenge: ['Asked for a communication workshop', 'The diagnosis found low motivation and no clear strategy among managers'], approach: [['TRIAD TNA', 'An in-depth study instead of a quick fix'], ['Six-month calendar', 'Soft skills and technical skills together'], ['Operational excellence', 'Lean, Six Sigma, value stream mapping and 5S']], results: ['Decade-old career progression policy rewritten', 'Welfare policies updated', 'New projects in operations, supply chain and sales'], outcome: 'Policy, training and operations changed together, and motivation rose.' },
  { id: 'silos', big: '3', unit: 'stages to reset a team', client: 'Reputed IT company', title: 'Breaking down silos', theme: 'collaboration', who: 'Team leads and functional heads from interdependent teams', challenge: ['Teams operated in silos', 'Ego clashes affected working relationships', 'Collaboration had broken down'], approach: [['The Silo Effect', 'Experience the cost of poor collaboration'], ['Behaviour Mirror Games', 'Team dynamics reflected through gameplay'], ['Team Charter Reset', 'Agreements and expectations rebuilt']], results: ['Hidden team dynamics surfaced quickly and safely', 'Participants recognised the cost of siloed behaviour', 'HR reported noticeably better interactions'], outcome: 'Healthier interactions, owned by the teams themselves.' },
  { id: 'sona', big: '2', unit: 'generations, one team', client: 'Sona Comstar', title: 'Bridging the Gen Z collaboration gap', theme: 'collaboration', who: 'People managers and Gen Z employees across functions', challenge: ['Generational differences affected collaboration', 'Managers struggled to engage Gen Z', 'Assumptions replaced real dialogue'], approach: [['Culture Decode', 'Assessment of workplace realities'], ['Gen Z Lens', 'Understanding expectations and motivations'], ['Bridge Builder Labs', 'Solving problems together']], results: ['Managers gained insight into Gen Z expectations', 'Employees understood organisational realities better', 'Teams found practical ways to work together'], outcome: 'Better collaboration, built on mutual understanding.' }
];

export const VIDEOS = [
  ['uA07Q6dVOgA', 'Three-day leadership training for project managers'],
  ['tLCrrWa4MQk', 'Leadership and influence for VPs and top executives'],
  ['Sc2XU-lnymg', 'Communication and interpersonal skills for team leads'],
  ['QsUGpV6odfo', 'Two-day leadership programme for bank managers'],
  ['-uM5gUtn2Hk', 'Three-day leadership training, HC Intellect'],
  ['pr_0Aj5yUvQ', 'Hands-on email etiquette training']
];
export const EVENT_VIDEOS = [
  ['SOZFvaLVahg', '35th year reunion at Yelagiri'],
  ['wYmLaQiadnA', 'Holi celebration'],
  ['AwyYVqFAnA4', 'Four-day summer camp for kids'],
  ['owpCiU5sU_Y', 'Annamalai University reunion, 1984-88 batch']
];

export const FAQS = [
  ['What exactly is behavioural training?', 'It is structured practice in skills such as giving feedback, handling a difficult customer and working across teams. People try, receive feedback and try again.'],
  ['Will it be a long PowerPoint?', 'No. Most of the time is spent in simulations, role plays and cases drawn from your own workplace. We follow the 70-20-10 model, so about a tenth is formal teaching.'],
  ['Do you have a ready-made programme we can pick?', 'We have a library of tested simulations, but we start with a TRIAD TNA and build the programme around your people and situations.'],
  ['How will I know it worked?', 'We use the Kirkpatrick model. Did they find it useful, did they learn, are they behaving differently, did it help the business? You get before-and-after checks and a progress report.'],
  ['Who usually attends?', 'Frontline staff, supervisors, middle managers and senior leaders, usually in separate groups.'],
  ['Have you worked in our industry?', 'So far: IT, banking and finance, healthcare, manufacturing, retail, education, hospitality, real estate and FMCG.']
];

// The "Tell us your challenge" assistant. Add words to teach it new problems.
export const MATCHES = [
  { id: 'managers', words: ['new manager', 'first time', 'first-time', 'promot', 'delegat', 'team lead', 'supervisor', 'feedback', 'difficult conversation', 'manager'], title: 'Corporate training: first-time manager journey', why: 'They were promoted for being good at the job. Feedback, delegation and hard conversations are a different job, so we rehearse those.', page: 'services.html#training', story: 'anthology' },
  { id: 'coach', words: ['senior', 'leader', 'executive', 'cxo', 'vp', 'director', 'coach', 'strategy', 'presence', 'women', 'vision'], title: 'Leadership coaching with ICF-certified coaches', why: 'At that level, few people tell you the truth. We collect it with 360-degree feedback, then coach one to one on decisions that are on your desk now.', page: 'services.html#coaching', story: 'lnt-leaders' },
  { id: 'genz', words: ['gen z', 'genz', 'young', 'generation', 'fresher', 'millennial'], title: 'Gen Z collaboration programme', why: 'Each side is working from assumptions. A shared simulation replaces them with real dialogue.', page: 'services.html#training', story: 'inspirisys' },
  { id: 'silo', words: ['silo', 'collaborat', 'conflict', 'ego', 'morale', 'team building', 'teambuilding', 'offsite', 'bond', 'celebrat', 'event', 'outing', 'fun', 'engagement'], title: 'Team experiences and corporate events', why: 'A team in a simulation behaves much as it does at work, which gives everyone something concrete to discuss.', page: 'services.html#events', story: 'silos' },
  { id: 'sales', words: ['sales', 'customer', 'objection', 'target', 'revenue', 'client', 'service'], title: 'Sales Pressure Cooker', why: 'Your team practises objections and difficult customers under pressure, then takes a 30-day sprint back to work.', page: 'services.html#training', story: 'india-cements' },
  { id: 'comms', words: ['communicat', 'speak', 'present', 'email', 'english', 'confiden', 'engineer', 'technical', 'soft skill', 'campus', 'trainee'], title: 'Communication Gym', why: 'Short rounds with direct feedback and repetition, until speaking up becomes routine.', page: 'services.html#training', story: 'rnd' },
  { id: 'trainer', words: ['trainer', 'i train', 'out of ideas', 'facilitat', 'gameshop', 'game design', 'my sessions', 'train the'], title: 'GameShop, the two-day workshop for trainers', why: 'You leave with ten kinds of games, ready-made templates and a three-step formula for making your own.', page: 'gamification.html#gameshop' },
  { id: 'unsure', words: ['not sure', 'unsure', 'stick', 'follow up', 'follow-up', 'attrition', 'motivat', 'culture', 'everything', "don't know", 'dont know', 'quit', 'leaving', 'resign'], title: 'Free TRIAD TNA consultation', why: 'If you aren’t sure what’s wrong, let’s find out before you spend on training. One client wanted a two-day workshop and really needed a new career policy.', page: 'contact.html', story: 'materials' }
];

// Founder cards. Paste Ranjani's profile address into "linkedin". While it is empty the button opens a LinkedIn search for the name.
export const FOUNDERS = [
  { name: 'Mohanapriyaa', photo: 'founder-left.png', linkedin: 'https://www.linkedin.com/in/mohanapriyaa-t/', text: 'Mohanapriyaa co-led a three-week programme at L&T Construction, where the principal described a “huge transformation” in employees’ confidence, communication and behaviour.' },
  { name: 'Ranjani Pandian', photo: 'founder-right.png', linkedin: '', text: 'Ranjani co-led the L&T Construction programme with Mohanapriyaa. Ranjani works from the principle the company was founded on: people retain what they have practised.' }
];

// The problems clients walk in with. They drive the home page finder AND the board simulation on the About page.
// chip: the problem. fix: our recommendation.
// asks: four situations. Each option is [what you would do, 0 poor | 1 okay | 2 good, what happens next].
export const PROBLEMS = [
  { id: 'managers', chip: 'First-time managers avoid difficult conversations', fix: 'They were promoted for technical results and rarely prepared to manage people. We rehearse the conversations they avoid, then coach them for 30 days while they have those conversations at work.', story: 'anthology', page: 'services.html#training', plan: ['Sit with the managers and find which conversations they keep skipping', 'Run a simulation where they delegate, give feedback and get it wrong safely', 'Thirty days of coaching at work, then ask their own managers what changed'],
    asks: [
      ['Arun was promoted last month. His old teammate keeps missing deadlines. What should Arun do?', [['Quietly finish the work himself', 0, 'Arun is now doing two jobs, and the teammate thinks all is well.'], ['Talk to him alone, today', 2, 'Awkward for five minutes. Then it turns out he was waiting on another team.'], ['Bring it up in the team meeting', 0, 'The room goes quiet. So does the teammate, for weeks.']]],
      ['Arun checks every file before it leaves the team. He is online till 11 pm. First step?', [['Hire one more person', 1, 'Now he checks one more person’s files.'], ['Hand over one full task, and agree what “done” looks like', 2, 'The first one comes back 80% right. The third one is better than his.'], ['Ask everyone to be more careful', 0, 'They are careful. They also send him everything, just in case.']]],
      ['Appraisals are next week. One rating will upset someone. How does Arun open?', [['“HR has decided the ratings…”', 0, 'Now they are angry with HR and have stopped trusting Arun.'], ['“You are doing great, but…”', 1, 'They heard “but” and nothing after it.'], ['“Here is what I saw, and here is what it caused.”', 2, 'They don’t love it. They do nod, and ask what to change.']]],
      ['You send Arun and ten others for a two-day workshop. What happens on day three?', [['Nothing. Work piles up and they go back to normal', 1, 'Honest answer. This is what usually happens.'], ['Each picks one conversation to have this week, and someone asks about it', 2, 'That one question on Friday does more than forty slides.'], ['They get a certificate', 0, 'It is framed. Nothing else changes.']]]
    ] },
  { id: 'silos', chip: 'Departments work in silos', fix: 'Asking people to collaborate rarely changes how they work. We put interdependent teams into a simulation where nobody can succeed alone, then turn what they notice into a working agreement.', story: 'silos', page: 'services.html#events', plan: ['Find out where work actually gets stuck between teams', 'The Silo Effect: a game that shows what poor collaboration costs', 'Teams write their own working agreement and we check how it is holding up'],
    asks: [
      ['Sales promised a date. Product heard about it from the customer. Where do you start?', [['Copy both heads on a long email', 0, 'Eleven replies later, everyone has proof it was not them.'], ['Put both teams in a room to map the last order together', 2, 'They find the gap in twenty minutes. It was one missing handover.'], ['Create a new approval step', 1, 'Fewer surprises, slower orders.']]],
      ['Two team leads have not spoken properly since March. You…', [['Wait. They are adults', 0, 'Their teams have picked sides by now.'], ['Meet each one, then both together with one shared problem', 2, 'They still aren’t friends. They do fix the problem.'], ['Move one of them to another team', 1, 'Quiet again. Until the next two.']]],
      ['Every department hit its target. The company missed its own. What does that tell you?', [['Targets were too low', 0, 'Raised targets, same result, more tired people.'], ['Teams are winning their own games, not the same game', 2, 'Exactly. Give two teams one number to share.'], ['Finance made a mistake', 0, 'The figures were right.']]],
      ['You plan a team outing to fix it. What makes it count?', [['A nicer resort', 0, 'Everyone enjoyed it, and sat with their own team.'], ['Mixed teams, and a talk afterwards about what they noticed', 2, 'Somebody says “we do this at work too”. That is the moment.'], ['Making it compulsory', 0, 'Full attendance and very little conversation.']]]
    ] },
  { id: 'genz', chip: 'Managers and Gen Z talk past each other', fix: 'Each side is working from assumptions. We survey your younger employees, show managers the findings, and have both groups solve a live business problem together.', story: 'inspirisys', page: 'services.html#training', plan: ['A short survey: what your younger team members really expect', 'Managers practise clear, early feedback on tricky real cases', 'Both sides solve a work problem together and set shared expectations'],
    asks: [
      ['Divya, 23, asks why a report is needed at all. Her manager should…', [['Say “because the client wants it”', 1, 'True. She does it, without much thought.'], ['Show her who reads it and what they decide with it', 2, 'She does it, and suggests a shorter version. The client prefers that one.'], ['Tell her to focus on her work', 0, 'She does. She also updates her CV.']]],
      ['Karthik leaves at 6 sharp each day. His work is done. You feel…', [['He isn’t committed', 0, 'You mention it. Now he stays till 8 and does less.'], ['Fine. Check the work, not the chair', 2, 'He stays late on his own the week it matters.'], ['He needs more work', 1, 'He finishes that by 6 too.']]],
      ['A new joiner made a mistake on Monday. When do you tell them?', [['At the half-yearly review', 0, 'They made it eleven more times. Nobody said a word.'], ['The same day, in two minutes, in private', 2, 'They say thanks and mean it.'], ['When it happens again', 1, 'It happened again on Tuesday.']]],
      ['Managers say Gen Z has no patience. Gen Z says managers never explain. Next?', [['A talk on generational differences', 1, 'Interesting slides. Same corridor talk.'], ['Swap roles for an hour and solve a real case', 2, 'A manager says “I would have quit too”. The room starts listening.'], ['A stricter policy', 0, 'Now they agree on one thing: the policy.']]]
    ] },
  { id: 'leaving', chip: 'Good people keep leaving', fix: 'We look for the cause before recommending training. One client asked for a communication workshop. The diagnosis pointed to a career policy that was ten years out of date.', story: 'materials', page: 'contact.html', plan: ['TRIAD TNA: look at the company, the departments and the people before suggesting anything', 'Tell you honestly what training can fix and what it can’t', 'A six-month calendar for the parts that need skills, and policy help for the rest'],
    asks: [
      ['Three resignations in a month. The exit forms all say “better opportunity”. You…', [['Match the salaries', 1, 'One stays. Two others have now heard that resigning works.'], ['Call them after they leave and ask again', 2, 'Now they tell you. It was the same two reasons each time.'], ['Hire faster', 0, 'The new hires leave for the same reasons.']]],
      ['Your best performer has gone quiet in meetings. What is it?', [['Just a busy phase', 0, 'The resignation email arrives on a Friday.'], ['A sign. Ask this week what has changed', 2, 'They have been waiting four months for someone to ask.'], ['Shyness', 0, 'They were running those meetings in June.']]],
      ['Someone asks “what is my next role here?” Nobody knows. That is a…', [['Training problem', 0, 'You train them well. Someone else hires them.'], ['Company problem. The career path is not clear', 2, 'Right. And no workshop can fix that one.'], ['Problem with that person', 0, 'Four others had the same question and didn’t ask.']]],
      ['The MD wants a two-day motivation workshop. You say…', [['Yes, booking it now', 1, 'Two good days. The resignations continue.'], ['Give us a week to find out why first', 2, 'That week saves you the cost of the wrong workshop.'], ['No budget', 0, 'There is budget for hiring replacements, though.']]]
    ] },
  { id: 'sales', chip: 'Sales teams concede on price', fix: 'Your team knows the product and loses its footing when a customer pushes back. We rehearse the objections you hear most, under pressure, then support a 30-day sprint with real customers.', story: 'india-cements', page: 'services.html#training', plan: ['Collect the objections your team hears every week', 'Sales Pressure Cooker: practise them with the heat turned up', 'Share what the best regions do, then a 30-day sprint with real customers'],
    asks: [
      ['Customer: “Your price is 20% more than the other company.” Your salesperson…', [['Offers a discount', 0, 'The customer now wonders what the real price was.'], ['Asks what the other quote covers', 2, 'It covers about half. Now you are comparing properly.'], ['Says the others are no good', 0, 'The customer respects them, and now trusts you less.']]],
      ['Chennai closes twice as many deals as other regions. What do you do?', [['Announce it in the group', 1, 'Plenty of congratulations. No one learns how.'], ['Get Chennai to show the others one real call', 2, 'It was one question they ask in the first minute.'], ['Raise everyone’s target', 0, 'Chennai is now annoyed as well.']]],
      ['“I’ll think about it and call you.” The best reply?', [['“Sure sir, take your time.”', 0, 'You never hear from him again.'], ['“What would you need to be sure about?”', 2, 'He says it out loud: delivery dates. That you can answer.'], ['“This offer ends today.”', 1, 'Sometimes it works. He won’t pick up the next call.']]],
      ['Your team loved the sales training. A month later, how do you check?', [['Ask if they liked it', 0, 'They did. That tells you nothing about the calls.'], ['Listen to three real calls', 2, 'You hear the pause, and then the question. It stuck.'], ['Wait for the quarter to end', 1, 'You’ll know, but too late to help anybody.']]]
    ] },
  { id: 'speak', chip: 'Capable people stay silent', fix: 'The ideas are there. What is missing is practice in presenting them. Short rounds, direct feedback and repetition build that confidence.', story: 'rnd', page: 'services.html#training', plan: ['Watch a normal meeting and see who doesn’t talk, and why', 'Communication Gym: short rounds, feedback, one more try', 'A final presentation in front of people who matter to them'],
    asks: [
      ['Your engineer spots a flaw but says nothing in the review. Why, mostly?', [['She doesn’t care', 0, 'She spent her Sunday thinking about it.'], ['Last time someone spoke, they were laughed at', 2, 'Yes. People remember that for years.'], ['Poor English', 1, 'Perhaps a little. But she explains it perfectly over tea.']]],
      ['How do you get the quiet ones talking?', [['Point at them: “You haven’t said anything”', 0, 'Now they are quiet and terrified.'], ['Let pairs talk first, then share', 2, 'Suddenly there are nine ideas on the board.'], ['Give the loud ones less time', 1, 'Fairer. Still silent.']]],
      ['An engineer has five minutes with the client. What helps most?', [['Forty polished slides', 0, 'Time is up at slide six.'], ['Three practice rounds with honest feedback', 2, 'Round one was painful. Round three got a “very clear, thank you”.'], ['“Don’t be nervous!”', 0, 'They are now nervous about being nervous.']]],
      ['The programme went well. How do you keep it going?', [['Trust that they learned it', 0, 'Two weeks later, the same three people are talking.'], ['A new person runs the Monday meeting each week', 2, 'By week six, nobody remembers who the quiet ones were.'], ['Send the slides again', 0, 'Marked as read.']]]
    ] }
];

// The spinning wheel on the Gamification page: [topic, question, options, right answer, what to say after]
export const TRIVIA = [
  ['Our story', 'Who started BrainGenie?', ['Two colleagues who were friends', 'A university', 'A business school'], 0, 'Mohanapriyaa and Ranjani were working in Chennai when they decided corporate training could be done better.'],
  ['Our story', 'Where is BrainGenie based?', ['Bangalore', 'Chennai', 'Mumbai'], 1, 'Chennai. We travel, though, and we run virtual programmes too.'],
  ['Our story', 'In which country did we win first place for gamified learning?', ['Finland', 'Singapore', 'Germany'], 0, 'First place at CCE Finland, for gamified learning.'],
  ['Our story', 'What were we the first in India to do?', ['Online quizzes', 'Outdoor workshops on gamification in training', 'Management journals'], 1, 'It moved trainers out of the classroom and into the activity.'],
  ['How people learn', 'In the 70-20-10 model, what is the 70?', ['Lectures', 'Reading', 'Doing the thing'], 2, '70% doing, 20% learning from other people, 10% formal teaching.'],
  ['How people learn', 'What does MOT stand for at BrainGenie?', ['Movement Oriented Training', 'Monthly Online Test', 'Managers On Time'], 0, 'You move, you feel it, then you talk about it.'],
  ['How people learn', 'When does most follow-up after a workshop stop?', ['After a year', 'As soon as everyone is back at work', 'It never stops'], 1, 'Work piles up. That’s why we built Genie90.'],
  ['Finding the problem', 'TRIAD TNA looks at three levels. Which three?', ['Organisation, function, individual', 'Past, present, future', 'HR, finance, sales'], 0, 'Company, department, person. We look at all three before suggesting a workshop.'],
  ['Finding the problem', 'A client asked for a communication workshop. What did they need?', ['A longer workshop', 'A new career policy', 'A bigger venue'], 1, 'True story. Their promotion policy was a decade old.'],
  ['Measuring it', 'The Kirkpatrick model starts with “reaction”. Where does it end?', ['Certificates', 'Attendance', 'Results'], 2, 'Reaction, learning, behaviour, results.'],
  ['Measuring it', 'What gets checked at L&T’s leadership journey before and after?', ['Attendance', '360-degree feedback', 'Typing speed'], 1, 'The people around a leader notice change first.'],
  ['Our games', 'What do trainers learn at GameShop?', ['To make their own games', 'To code video games', 'To sell board games'], 0, 'Ten kinds of games, and a three-step way to invent more.'],
  ['Our games', 'Who trained in the Sales Pressure Cooker?', ['Retail trainees', 'India Cements Capital’s sales team', 'Bank managers'], 1, 'They followed it with a 30-day sprint with real customers.'],
  ['Our games', 'What do trainees do on the Launch Pad at L&T Construction?', ['Visit a supplier', 'Give their final presentation', 'Fill in a form'], 1, 'Fifteen days from campus to site, ending with a readiness assessment.']
];

// Genie90: pick a skill, see what the 90 days look like. A sample plan, written to show how it works.
export const G90 = {
  stages: [
    [1, 'Workshop week', 'People practise on real situations. Each person leaves with one written commitment.'],
    [8, 'First attempts', 'People apply it at work. We send prompts, and their managers know what to look for.'],
    [31, 'Sustaining it', 'Work gets busy and old habits return. Coaching calls and check-ins are concentrated here.'],
    [76, 'Measuring it', 'We ask colleagues what has changed, compare it with day one, and report to you.']
  ],
  skills: {
    'Giving feedback': [[1, 'You', 'My commitment: one honest two-minute chat every week.'], [5, 'Genie90', 'Who is your first chat with? Just reply with a name.'], [9, 'You', 'First one done. Uncomfortable, and he thanked me.'], [16, 'Manager', 'Saw you talk to Ravi after the review. Nicely done.'], [30, 'Genie90', 'Four weeks, three chats. What made you skip one?'], [42, 'Coach', 'Let’s practise the one you are avoiding. Friday, 15 minutes?'], [60, 'You', 'Had the conversation I had been putting off. It went well.'], [75, 'Genie90', 'Two weeks to go. Ask someone: is my feedback clearer now?'], [90, 'HR report', 'Before: “finds out at appraisal time.” Now: “tells us the same week.”']],
    'Letting go of work': [[1, 'You', 'My commitment: hand over one full task, not half.'], [6, 'Genie90', 'Which task? The one you enjoy counts double.'], [11, 'You', 'Gave Meena the weekly report. Checked it only twice.'], [19, 'Manager', 'You left at 6:30 yesterday. Good to see.'], [33, 'Genie90', 'Did you take any task back this month? Be honest.'], [47, 'Coach', 'She did it her way and it worked. What is hard about that?'], [61, 'You', 'Meena trained someone else on it. It runs without me now.'], [77, 'Genie90', 'Ask your team: what else should I hand over?'], [90, 'HR report', 'Before: everything waits for one person. Now: three people can sign off.']],
    'Speaking up': [[1, 'You', 'My commitment: say one thing in every Monday meeting.'], [7, 'Genie90', 'Monday is tomorrow. Write your one sentence now.'], [8, 'You', 'Raised one point today. It was discussed.'], [21, 'Manager', 'Your point about testing saved us a week.'], [36, 'Genie90', 'You’ve spoken in four of five meetings. What happened in the fifth?'], [50, 'Coach', 'Ready to run the meeting once? I’ll sit at the back.'], [64, 'You', 'Ran the meeting. We finished ten minutes early.'], [78, 'Genie90', 'Find a quieter colleague and ask what they think.'], [90, 'HR report', 'Before: “very quiet, very good.” Now: “asks the question we missed.”']]
  }
};
