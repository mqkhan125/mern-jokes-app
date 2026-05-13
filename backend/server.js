import express from 'express'

const app = express()

app.get('/', (req, res) => {
    res.send("server is ready")
})

app.get('/api/jokes', (req, res) => {
    const jokes = [
  {
    id: 1,
    title: "The Debugging Engineer",
    content:
      "A software engineer was asked if he believes in love at first sight. He replied: 'I do, but I still prefer to run tests before deployment.'",
    category: "Technology",
    language: "en",
    tags: ["engineer", "love", "coding"],
    createdAt: "2026-01-01",
  },
  {
    id: 2,
    title: "The Doctor's Appointment",
    content:
      "Patient: 'Doctor, people ignore me all the time.' Doctor: 'Next please!'",
    category: "Medical",
    language: "en",
    tags: ["doctor", "patient", "humor"],
    createdAt: "2026-01-01",
  },
  {
    id: 3,
    title: "Interview Logic",
    content:
      "Interviewer: 'What is your biggest weakness?' Candidate: 'Honesty.' Interviewer: 'I don't think honesty is a weakness.' Candidate: 'I don't care what you think.'",
    category: "Career",
    language: "en",
    tags: ["interview", "job", "career"],
    createdAt: "2026-01-01",
  },
  {
    id: 4,
    title: "The Smart Student",
    content:
      "Teacher: 'Why didn't you complete your homework?' Student: 'Because I wanted to give your teaching a chance to impress me again tomorrow.'",
    category: "School",
    language: "en",
    tags: ["teacher", "student", "school"],
    createdAt: "2026-01-01",
  },
  {
    id: 5,
    title: "The Smart Reply",
    content:
      "Boss: 'I need someone who never makes mistakes.' Employee: 'Then you might want to hire a calculator.'",
    category: "Workplace",
    language: "en",
    tags: ["boss", "employee", "logic"],
    createdAt: "2026-01-01",
  },
  {
    id: 6,
    title: "The Honest Husband",
    content:
      "Wife: 'Do you even listen to me?' Husband: 'Of course, I just enjoy silent comprehension.'",
    category: "Relationship",
    language: "en",
    tags: ["wife", "husband", "marriage"],
    createdAt: "2026-01-01",
  },
  {
    id: 7,
    title: "The Smart Police Case",
    content:
      "Officer: 'Why did you rob the bank?' Thief: 'Because it said 'keep your balance'—I was just following instructions.'",
    category: "Crime Humor",
    language: "en",
    tags: ["police", "thief", "bank"],
    createdAt: "2026-01-01",
  },
  {
    id: 8,
    title: "The Tech Support Call",
    content:
      "User: 'My computer is slow.' Support: 'Have you tried turning it off and on again?' User: 'I turned it off… now I feel peaceful.'",
    category: "Technology",
    language: "en",
    tags: ["tech", "support", "computer"],
    createdAt: "2026-01-01",
  },
  {
    id: 9,
    title: "The Optimistic Engineer",
    content:
      "Two engineers walked into a bar. One said: 'This place is poorly designed.' The other said: 'Yes, but it scales well.'",
    category: "Engineering",
    language: "en",
    tags: ["engineer", "logic", "tech"],
    createdAt: "2026-01-01",
  },
  {
    id: 10,
    title: "The Calendar Bug",
    content:
      "Developer: 'It works on my machine.' QA: 'Your machine is not the production server.' Developer: 'Exactly, that's why it works.'",
    category: "Programming",
    language: "en",
    tags: ["developer", "bug", "testing"],
    createdAt: "2026-01-01",
  },
];
    res.send(jokes);
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is http://localhost:${port}`)
})