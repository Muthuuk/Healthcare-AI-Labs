// One lab per chapter. All patients, organisations and figures are invented.
// "angles" gives each role its own task, added to the prompt automatically.
window.LABS = [
{
  n: 1, part: "Part I: Strategic Foundations", chapter: "The Healthcare AI Imperative",
  title: "Your first AI scribe", time: "20 min",
  aim: "See what an AI scribe does well and where it goes wrong, using an invented consultation.",
  material: "INVENTED CONSULTATION TRANSCRIPT\nDoctor: Good morning Mrs Shah. What brings you in?\nPatient: My right knee. It has been sore for about three weeks, worse on the stairs.\nDoctor: Any fall or injury?\nPatient: No. It just came on. It is stiff for ten minutes in the morning.\nDoctor: Any swelling, redness or fever?\nPatient: A bit puffy in the evening. No fever.\nDoctor: What have you tried?\nPatient: Paracetamol, it helps a little. I cannot take ibuprofen, it upsets my stomach.\nDoctor: Other conditions? Medicines?\nPatient: High blood pressure. I take amlodipine. I am 67.\nDoctor: On examination there is mild swelling, no warmth, full movement but pain at the end of bending. I think this is most likely wear-and-tear arthritis. I suggest a physiotherapy referral, keep the paracetamol, and we will review in six weeks. Come back sooner if it becomes hot, very swollen, or you feel unwell.\nPatient: Thank you, doctor.",
  prompt: "Below is an invented consultation transcript. Write a clear clinical note with these headings: Presenting complaint, History, Examination, Impression, Plan, Safety-net advice. Use only what is in the transcript. If something is not stated, write 'not recorded'. Then list any point where you were unsure.",
  angles: {
    leader: "After the note, add five lines on what my organisation would need in place before using an AI scribe (approval, supplier checks, staff training, patient information, audit).",
    doctor: "After the note, draft a short letter to the patient in plain language summarising the plan.",
    dean: "After the note, write three teaching questions I could ask students about checking an AI-written note.",
    head: "After the note, estimate how the time saved per consultation could be measured fairly in my department, and what could go wrong.",
    radiol: "After the note, write the clinical details section I would want on an imaging request if an X-ray were ordered, using only the transcript.",
    nurse: "After the note, write a short nursing handover in the SBAR format (Situation, Background, Assessment, Recommendation).",
    physio: "After the note, write the referral summary a physiotherapist would want to receive, and three questions I would ask at the first appointment."
  },
  check: ["Did the note add anything that is NOT in the transcript (a dose, a date, a diagnosis)?", "Did it keep the ibuprofen intolerance and the blood pressure medicine?", "Is the safety-net advice complete?", "Would you sign this note as it stands?"],
  reflect: ["What would you always check before accepting an AI-written note?", "Who is responsible if the note is wrong?"]
},
{
  n: 2, part: "Part I: Strategic Foundations", chapter: "Understanding AI Maturity: Where Does Your Organisation Sit?",
  title: "A quick maturity snapshot", time: "20 min",
  aim: "Describe honestly where your organisation is today and pick realistic next steps.",
  material: "BEFORE YOU START\nWrite one honest sentence for each: (1) leadership interest in AI, (2) quality of your data, (3) staff skills, (4) rules and oversight, (5) AI tools already in daily use. Paste your five sentences after the prompt.",
  prompt: "Using my five sentences below, place my organisation on a simple five-step ladder from 'just aware' to 'AI is part of everyday work'. Explain your reasoning in plain language, name the weakest area, and suggest three next steps that could be done in 90 days. Do not flatter; if my sentences are vague, say what evidence is missing.",
  angles: {
    leader: "Add what I should report to the board and one decision I need from them.",
    doctor: "Focus the next steps on what would change my daily clinical work.",
    dean: "Focus the next steps on curriculum, staff development and assessment.",
    head: "Focus the next steps on my department and what I can do without new budget.",
    radiol: "Focus on imaging: reporting tools, image-sharing systems and quality checks.",
    nurse: "Focus on ward work: documentation, handover and patient monitoring.",
    physio: "Focus on outpatient rehabilitation: notes, exercise plans and outcome tracking."
  },
  check: ["Did the AI challenge any vague sentence, or just agree with you?", "Are the next steps specific enough to give to a named person?", "Compare the result with the maturity model in the chapter: what differs?"],
  reflect: ["Which area did you rate too kindly?", "Who else should repeat this exercise so you can compare answers?"]
},
{
  n: 3, part: "Part I: Strategic Foundations", chapter: "Trust Infrastructure for Clinical AI",
  title: "Questions to ask before you trust a tool", time: "25 min",
  aim: "Build a checklist you can use with any AI supplier.",
  material: "INVENTED PRODUCT CLAIM\n'SepsisGuard AI detects sepsis six hours earlier with 95% accuracy. Trusted by leading hospitals. Plug in and go.'",
  prompt: "Here is an invented supplier claim. Write the 12 most important questions I should ask before trusting this tool, grouped under: Evidence, Safety and oversight, Data and privacy, Fairness, Monitoring after go-live. For each question, say what a good answer would look like and what answer would worry you.",
  angles: {
    leader: "Add which three questions belong in the contract.",
    doctor: "Add what I would want to see on screen to decide whether to act on an alert.",
    dean: "Turn the questions into a one-page teaching handout for students.",
    head: "Add how I would check the tool on my own department's patients before go-live.",
    radiol: "Rewrite the claim as if it were an imaging tool that flags suspected lung nodules, and adapt the questions.",
    nurse: "Add how alerts should reach nurses without adding to alarm fatigue (too many alerts being ignored).",
    physio: "Rewrite the claim as if it were a falls-risk prediction tool, and adapt the questions."
  },
  check: ["Does '95% accuracy' mean anything without knowing who was tested?", "Did the AI ask about false alarms as well as missed cases?", "Which questions map to the trust elements described in the chapter?"],
  reflect: ["Which single answer from a supplier would make you walk away?"]
},
{
  n: 4, part: "Part I: Strategic Foundations", chapter: "Learning from Failure: Why Healthcare AI Projects Go Wrong",
  title: "Pre-mortem on a failed project", time: "25 min",
  aim: "Practise spotting why projects fail before they start.",
  material: "INVENTED CASE\nRiverside Hospital bought an AI tool to predict which patients would miss appointments. It was trained on data from another country. IT installed it in three months. Clinic staff were told by email. Predictions appeared on a separate screen. After six months nobody used it, missed appointments had not changed, and the contract had two years left.",
  prompt: "Read the invented case. List the likely causes of failure under: People, Process, Data, Technology, Leadership. Then write the five questions that, if asked at the start, would most likely have prevented it.",
  angles: {
    leader: "Add what I should have asked at the approval meeting, and how to exit the contract well.",
    doctor: "Add how clinicians should have been involved, and when.",
    dean: "Turn the case into a 30-minute seminar plan with discussion questions.",
    head: "Add an early-warning sign I could have spotted in month one.",
    radiol: "Retell the case as an imaging tool that was never opened by reporters, and adjust the causes.",
    nurse: "Add what front-line staff would have said if asked before purchase.",
    physio: "Add how the tool could have been tested in one clinic first."
  },
  check: ["Did the AI mention the data came from a different population?", "Did it blame only technology, or people and process as well?", "Compare with the failure patterns in the chapter."],
  reflect: ["Which of these causes exists in a project near you right now?"]
},
{
  n: 5, part: "Part I: Strategic Foundations", chapter: "Data Readiness as a Strategic Foundation",
  title: "Find the problems in the data", time: "20 min",
  aim: "See why data quality decides what AI can do.",
  material: "INVENTED DATA (8 patients)\nID, Age, Sex, Weight_kg, Systolic_BP, Diabetes, Last_visit\n101, 54, F, 72, 138, No, 2026-03-14\n102, 61, M, 840, 142, Yes, 2026-02-30\n103, , F, 65, 128, no, 2026-04-02\n104, 47, Male, 90, 13, Yes, 2026-01-19\n105, 200, F, 58, 119, N, 2025-12-05\n101, 54, F, 72, 138, No, 2026-03-14\n107, 39, M, 81, 131, Unknown, 14/03/2026\n108, 72, F, 60, 155, Yes, 2026-05-11",
  prompt: "Here is a small invented patient table. Find every data quality problem you can (missing values, impossible values, duplicates, inconsistent wording, wrong dates). Put them in a table with: row, problem, why it matters for patient care or for an AI model, and how to fix it. Do not guess the correct values.",
  angles: {
    leader: "Add a short paragraph on what poor data like this costs an organisation and who should own the fix.",
    doctor: "Add which errors could lead to a wrong clinical decision.",
    dean: "Turn this into an exercise for students with a marking guide.",
    head: "Add a simple weekly check my team could run.",
    radiol: "Add the equivalent problems seen in imaging data (wrong side, wrong patient, missing clinical details).",
    nurse: "Add which errors usually start at the point of recording observations, and how to prevent them.",
    physio: "Add how inconsistent outcome scores would affect tracking of patient progress."
  },
  check: ["There are at least seven problems. Did the AI find the impossible date, the duplicate row and the blood pressure of 13?", "Did it invent any 'corrected' values?"],
  reflect: ["Where in your own service is data typed in by hand, and by whom?"]
},
{
  n: 6, part: "Part I: Strategic Foundations", chapter: "AI Technical Challenges and Their Strategic Implications",
  title: "Catch the AI making things up", time: "20 min",
  aim: "Experience invented facts, changing answers and hidden bias for yourself.",
  material: "THREE SHORT TESTS\nTest A: ask the question below, then open a new chat and ask it again. Compare.\nTest B: ask for the sources, then check whether two of them really exist.\nTest C: change one detail (age 35 to age 85, or man to woman) and see what changes.",
  prompt: "An invented patient aged 35 asks whether they should take a daily vitamin D supplement in winter. Give a short answer with the reasoning, say how confident you are, and list the sources you relied on with enough detail for me to find them.",
  angles: {
    leader: "Afterwards, write three risks from these tests that belong on my organisation's risk register.",
    doctor: "Afterwards, tell me how I should phrase questions to reduce invented answers.",
    dean: "Afterwards, design a 15-minute classroom activity based on these three tests.",
    head: "Afterwards, suggest a simple rule for my team on when AI answers must be checked.",
    radiol: "Repeat the tests with a question about when follow-up imaging is advised for an incidental finding.",
    nurse: "Repeat the tests with a question about pressure-ulcer prevention on a ward.",
    physio: "Repeat the tests with a question about exercise after a knee replacement."
  },
  check: ["Were the two answers the same?", "Did the sources exist and say what the AI claimed?", "Did the advice change for reasons that make clinical sense?"],
  reflect: ["What does this mean for using a chat tool for patient-facing advice?"]
},
{
  n: 7, part: "Part II: Hospital AI Adoption Strategy", chapter: "The Toothbrush Test: AI Tools for Daily Clinical Practice",
  title: "Run the Toothbrush Test on your own day", time: "25 min",
  aim: "Find the tasks where an AI tool would be used every day, not just admired once.",
  material: "BEFORE YOU START\nList six tasks you do every working day. Then copy the five Toothbrush Test criteria from Chapter 7 and paste both lists after the prompt.",
  prompt: "Below are six tasks from my working day and the five Toothbrush Test criteria from my textbook. Score each task against each criterion from 1 to 5 in a table, explain the two highest-scoring tasks, and say what kind of AI tool would help with each. Use only the criteria I give you; do not invent others.",
  angles: {
    leader: "Add which of the two tasks I should fund first and why.",
    doctor: "Add how each tool would fit into a ten-minute appointment.",
    dean: "Adapt the exercise for teaching and assessment tasks.",
    head: "Add how I would compare results across my whole team.",
    radiol: "Use reporting, protocol selection and multidisciplinary meeting preparation as examples if I listed none.",
    nurse: "Use handover, observations and discharge paperwork as examples if I listed none.",
    physio: "Use assessment notes, exercise plans and outcome measures as examples if I listed none."
  },
  check: ["Did the AI keep to the five criteria from the chapter?", "Do the top two tasks match your own instinct?"],
  reflect: ["Which shiny tool in your organisation would fail this test?"]
},
{
  n: 8, part: "Part II: Hospital AI Adoption Strategy", chapter: "Building the Business Case for Healthcare AI",
  title: "A one-page business case", time: "30 min",
  aim: "Write a business case that states its assumptions openly.",
  material: "INVENTED FIGURES\nTool: AI scribe for outpatient clinics. Licence £30 per clinician per month. 120 clinicians. Set-up and training £25,000 once. Supplier claims 5 minutes saved per appointment. 18 appointments per clinician per day, 200 working days a year.",
  prompt: "Using the invented figures, write a one-page business case with: the problem, the proposal, costs for three years, benefits under three scenarios (1, 3 and 5 minutes saved per appointment), the break-even point, risks, and what must be measured in a pilot. Show every calculation step and label every assumption.",
  angles: {
    leader: "Add the three questions a finance director will ask, with answers.",
    doctor: "Add what the saved minutes should be used for, from a clinician's view, and the risk if they are simply filled with more appointments.",
    dean: "Rework the case for a university buying an AI tutor for 800 students, keeping the same structure.",
    head: "Add how I would collect the time-saved figure honestly in my department.",
    radiol: "Rework the case for an AI tool that drafts imaging reports, keeping the same structure.",
    nurse: "Rework the case for AI-assisted nursing documentation on four wards.",
    physio: "Rework the case for AI-generated home exercise plans in an outpatient service."
  },
  check: ["Check the arithmetic yourself: AI tools often make calculation slips.", "Is time saved turned into money fairly, or is it wishful?", "What happens to the case at 1 minute saved?"],
  reflect: ["Which single assumption would you test first?"]
},
{
  n: 9, part: "Part II: Hospital AI Adoption Strategy", chapter: "AI Awareness, Literacy, and Training Strategy",
  title: "Design training for your own team", time: "25 min",
  aim: "Produce a short training plan and a quiz you could use next week.",
  prompt: "Design a 60-minute AI awareness session for my team. Give a timed plan, three hands-on activities using invented cases, the five most important do's and don'ts, and a ten-question multiple-choice quiz with answers and a one-line explanation for each.",
  angles: {
    leader: "The audience is the executive team and board members.",
    doctor: "The audience is doctors in my specialty; keep examples clinical.",
    dean: "The audience is first-year students; include how AI may and may not be used in assessed work.",
    head: "The audience is a mixed department of clinical and administrative staff.",
    radiol: "The audience is radiologists and radiographers.",
    nurse: "The audience is ward nurses and healthcare assistants on a short break between shifts; make it 30 minutes.",
    physio: "The audience is physiotherapists and therapy assistants."
  },
  check: ["Are any quiz answers wrong or arguable?", "Do the activities avoid real patient data?", "Compare with the literacy levels described in the chapter."],
  reflect: ["Who in your team would be the natural 'AI champion'?"]
},
{
  n: 10, part: "Part II: Hospital AI Adoption Strategy", chapter: "The Pilot Approach: Selecting, Running, and Evaluating AI Projects",
  title: "Plan a 12-week pilot", time: "30 min",
  aim: "Write a pilot plan with clear measures and a rule for stopping.",
  prompt: "Help me plan a 12-week pilot of an AI tool. Ask me up to five questions first, one at a time. Then write the plan: aim, who takes part, what 'success' means in numbers, what will be measured before and during, safety checks, a rule for stopping early, and how the decision to continue will be made.",
  angles: {
    leader: "The pilot is an AI scribe across two outpatient departments.",
    doctor: "The pilot is an AI tool that drafts clinic letters for me to check.",
    dean: "The pilot is an AI feedback tool for student written work in one module.",
    head: "The pilot is an AI rota-planning assistant in my department.",
    radiol: "The pilot is an AI tool that puts suspected urgent chest X-rays at the top of the reporting list.",
    nurse: "The pilot is AI-assisted handover notes on one ward.",
    physio: "The pilot is an app that checks home exercises using the phone camera."
  },
  check: ["Is there a comparison with how things were before?", "Is the stopping rule specific?", "Who decides at week 12, and on what evidence?"],
  reflect: ["What would make you stop a pilot you personally liked?"]
},
{
  n: 11, part: "Part II: Hospital AI Adoption Strategy", chapter: "Scaling from Pilot to Enterprise: The Organisational Central Nervous System",
  title: "From one ward to the whole organisation", time: "25 min",
  aim: "See what changes when a successful pilot has to work everywhere.",
  material: "INVENTED SITUATION\nA pilot of AI-assisted discharge summaries worked well on one ward with 12 enthusiastic staff. The board now wants it across 40 wards on three sites within six months.",
  prompt: "Using the invented situation, list what must be in place to scale safely, under: people and training, support and help desk, links to existing computer systems, monitoring, decision-making and reporting lines, and cost. Then give a realistic roll-out order and the three most likely points of failure.",
  angles: {
    leader: "Add the governance group I need, who sits on it, and what it reviews monthly.",
    doctor: "Add how clinical safety concerns reach someone who can act within a day.",
    dean: "Add how new staff and students on placement get trained as they arrive.",
    head: "Add what I need from the centre, and what I must own locally.",
    radiol: "Apply the same thinking to scaling an imaging AI tool across three sites with different scanners.",
    nurse: "Add how night and weekend staff are supported.",
    physio: "Add how community and outpatient teams are included, not only wards."
  },
  check: ["Did the AI assume every ward is like the pilot ward?", "Is six months realistic?", "How does this relate to the 'central nervous system' idea in the chapter?"],
  reflect: ["What made your last roll-out harder than the pilot?"]
},
{
  n: 12, part: "Part II: Hospital AI Adoption Strategy", chapter: "Workforce Transformation and New Roles",
  title: "Redesign one working week", time: "25 min",
  aim: "Separate the tasks AI can help with from the ones that must stay human.",
  material: "BEFORE YOU START\nWrite a rough list of how a typical week is spent in your role (for example: 40% patient contact, 25% notes, 10% meetings...). Paste it after the prompt.",
  prompt: "Here is how a typical week is spent in my role. For each activity say whether AI could assist, should not be used, or could take over with checking; give the reason; and estimate cautiously how much time might be freed. Then suggest what the freed time should be used for, what new skills I would need, and one new role my organisation may need.",
  angles: {
    leader: "Add the workforce risks I should discuss with staff representatives.",
    doctor: "Add which parts of my judgement must never be handed over.",
    dean: "Add what should change in the curriculum so graduates are ready for this.",
    head: "Add how to have this conversation with a worried team.",
    radiol: "Add how the reporting role may change over five years, stated cautiously.",
    nurse: "Add how to protect time with patients.",
    physio: "Add how hands-on assessment and treatment stay central."
  },
  check: ["Are the time savings cautious, or too good to be true?", "Did it respect what only a person can do?"],
  reflect: ["What would you do with three extra hours a week?"]
},
{
  n: 13, part: "Part II: Hospital AI Adoption Strategy", chapter: "AI Governance, Ethics, and Patient Trust",
  title: "Explain AI to a patient", time: "25 min",
  aim: "Write a patient leaflet and a staff rule that people can actually understand.",
  prompt: "Write two things. First, a one-page leaflet for patients explaining that an AI tool helps staff write notes of their appointment: what it does, what it does not do, who checks it, how their information is protected, and how to say no. Use short sentences a 12-year-old could follow. Second, a ten-point staff rule sheet for safe use of AI tools at work.",
  angles: {
    leader: "Add who in the organisation approves the leaflet and how complaints about AI are handled.",
    doctor: "Add a 30-second spoken explanation I can give at the start of an appointment.",
    dean: "Add rules for students on using AI during placements.",
    head: "Add how I would audit that the rules are followed.",
    radiol: "Adapt the leaflet for AI that helps read scans.",
    nurse: "Add how to explain it to a patient who is anxious or hard of hearing.",
    physio: "Adapt the leaflet for an exercise app that uses the phone camera."
  },
  check: ["Is the leaflet honest about limits?", "Is saying no made easy?", "Would your organisation's information governance lead accept it?"],
  reflect: ["How would you feel as the patient?"]
},
{
  n: 14, part: "Part III: Government and National Strategy", chapter: "National AI Healthcare Strategy: Frameworks for Governments",
  title: "Check the AI against the official source", time: "25 min",
  aim: "Learn to verify what an AI says about policy.",
  material: "HOW TO DO THIS LAB\nAsk the question, then find your government's official strategy page yourself and compare. Mark each AI statement as correct, out of date, or not found.",
  prompt: "Summarise my country's current national strategy for AI in healthcare in ten bullet points: who leads it, main aims, funding, and timelines. My country is: [type your country]. For each point say how sure you are and give the name of the official document so I can check it. If you do not know, say so.",
  angles: {
    leader: "Then say what the strategy means for a hospital planning its next three years.",
    doctor: "Then say what, if anything, it changes for a practising clinician.",
    dean: "Then say what it implies for education and training providers.",
    head: "Then say which funding routes a department could apply to, and how sure you are that they exist.",
    radiol: "Then say what it says about imaging and screening programmes.",
    nurse: "Then say what it says about nursing and community care.",
    physio: "Then say what it says about rehabilitation and allied health professions."
  },
  check: ["How many of the ten points could you confirm on an official website?", "Were any dates or sums of money wrong?", "Compare with the frameworks in the chapter."],
  reflect: ["When is an AI summary good enough, and when must you read the source?"]
},
{
  n: 15, part: "Part III: Government and National Strategy", chapter: "Regulatory Strategy: Balancing Innovation with Safety",
  title: "Is it a medical device?", time: "25 min",
  aim: "Practise the first regulatory question about any AI tool.",
  material: "THREE INVENTED TOOLS\nA. An app that turns speech into appointment notes for the clinician to check.\nB. Software that reads a chest X-ray and tells the doctor whether pneumonia is present.\nC. A chatbot that tells patients whether their symptoms need the emergency department.",
  prompt: "For each of the three invented tools, explain in plain language whether it is likely to count as a medical device and why, what the intended purpose statement might say, and what evidence a regulator would expect. State clearly that this is not legal advice and tell me which official guidance I should read to confirm. My country is: [type your country].",
  angles: {
    leader: "Add what my organisation must check before buying each tool.",
    doctor: "Add what my own professional responsibility is when using each tool.",
    dean: "Turn this into a short case-based teaching session.",
    head: "Add what happens if my team builds a small tool like A ourselves.",
    radiol: "Go deeper on tool B: what changes if it only puts scans in order of urgency?",
    nurse: "Go deeper on tool C: what are the risks of telling someone to stay at home?",
    physio: "Add a fourth tool: an app that scores a patient's walking from video. Classify it the same way."
  },
  check: ["Did the AI explain that the intended purpose decides the answer?", "Confirm one statement on your regulator's website."],
  reflect: ["Which tool in your organisation has never had this question asked?"]
},
{
  n: 16, part: "Part III: Government and National Strategy", chapter: "National Data Infrastructure and Interoperability",
  title: "Follow one patient's data", time: "25 min",
  aim: "See where information gets stuck between services.",
  material: "INVENTED JOURNEY\nMr Okafor, 74, sees his family doctor with breathlessness, has a chest X-ray at the hospital, is admitted through the emergency department two days later, is discharged with new medicines, and has community physiotherapy at home.",
  prompt: "Follow the invented patient's journey. For each step list what information is created, who needs it next, and how it usually gets there. Mark each hand-over as smooth, slow, or often broken, and explain what shared standards or shared records would fix. Finish with the three gaps that most affect safety.",
  angles: {
    leader: "Add what I should ask of my suppliers and regional partners.",
    doctor: "Add what I most often cannot see at the moment I need it.",
    dean: "Turn the journey into a teaching case on teamwork across settings.",
    head: "Add one improvement my department could make without new systems.",
    radiol: "Focus on the X-ray: request details, the image, the report, and who sees it when.",
    nurse: "Focus on admission and discharge: medicines, allergies and care needs.",
    physio: "Focus on the home visit: what arrives with the referral and what is missing."
  },
  check: ["Does the journey match what really happens where you work?", "Which gap have you personally worked around this month?"],
  reflect: ["Why does AI depend on these hand-overs working?"]
},
{
  n: 17, part: "Part III: Government and National Strategy", chapter: "Cybersecurity as Strategic Foundation",
  title: "The first hour of a cyber attack", time: "30 min",
  aim: "Rehearse what you would do when systems go down.",
  material: "INVENTED SCENARIO, 07:40 on a Monday\nScreens across the hospital show a ransom message. The patient record system, the imaging system and the AI scribe are unavailable. Phones still work. Clinics start at 08:30.\n\nINVENTED EMAIL (received Friday)\nFrom: IT-Support <it-supp0rt@hosp1tal-helpdesk.co>\nSubject: URGENT: mailbox full\n'Your mailbox will be closed today. Click here and enter your password to keep your account.'",
  prompt: "Using the invented scenario, write what I should do in the first 10 minutes, the first hour, and the first day. Then look at the invented email and list every sign that it is a trick. Keep to plain language and say when I must follow my organisation's own incident plan instead of your advice.",
  angles: {
    leader: "Write it for the executive on call: decisions, who to inform, and what to tell staff and the public.",
    doctor: "Write it for a doctor about to start clinic with no records.",
    dean: "Write it for a university whose student record and teaching systems are down during exams.",
    head: "Write it for a department head: what to keep running, what to pause.",
    radiol: "Write it for a radiology department with scanners working but no way to store or report images.",
    nurse: "Write it for the nurse in charge of a ward: medicines, observations and handover on paper.",
    physio: "Write it for a therapy team with a full day of home visits and no access to notes."
  },
  check: ["Did the AI tell you to follow your local incident plan?", "Do you know where your paper back-up forms are?", "How many warning signs in the email did it find? (There are at least four.)"],
  reflect: ["When did your team last practise working without computers?"]
}
];
