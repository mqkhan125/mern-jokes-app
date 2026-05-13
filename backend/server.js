import express from 'express'

const app = express()

app.get('/', (req, res) => {
    res.send("server is ready")
})

app.get('/api/jokes', (req, res) => {
    const jokes = [
      {
        id: 1,
        title: "Software Engineer Ki Shadi",
        description:
          "Dulhan ne poocha: 'Kya mujhse pyar karte ho?' Engineer bola: 'Yes... but code mein bugs hain, kal debug karke bataunga.'",
      },
      {
        id: 2,
        title: "Doctor aur Mareez",
        description:
          "Mareez: 'Doctor sahib, log mujhe nazar-andaz kar dete hain.' Doctor: 'Next please!'",
      },
      {
        id: 3,
        title: "Santa ki English",
        description:
          "Interview mein poocha gaya 'Give me the opposite of Hello.' Santa ne kaha: 'Hell-No!'",
      },
      {
        id: 4,
        title: "Student Ka Logic",
        description:
          "Teacher: 'Homework kyun nahi kiya?' Student: 'Sir, bijli nahi thi.' Teacher: 'To mombatti jala lete.' Student: 'Sir, machis nahi thi.'",
      },
      {
        id: 5,
        title: "Pappu ka Result",
        description:
          "Baap: 'Beta, result ka kya hua?' Pappu: 'Headmaster ka beta fail ho gaya.' Baap: 'Aur tum?' Pappu: 'Main konsa headmaster ka beta hoon, main bhi fail!'",
      },
      {
        id: 6,
        title: "Begum ka Sawal",
        description:
          "Begum: 'Agar main kho gayi to aap kya karoge?' Mian: 'Main akhbar mein ishtihar dunga: Jise mile, usi ki!'",
      },
      {
        id: 7,
        title: "Job Interview",
        description:
          "Boss: 'Humein aesa banda chahiye jo kabhi ghalti na kare.' Candidate: 'To phir sir kisi robot ko hire kar lein, insaan to main hoon!'",
      },
      {
        id: 8,
        title: "Pathan aur Mobile",
        description:
          "Pathan ne naya phone liya. Dost: 'Isme memory kitni hai?' Pathan: 'Yaara, memory ka pata nahi par isme thappar khane ki capacity bohot hai!'",
      },
      {
        id: 9,
        title: "Kanjoos Dost",
        description:
          "Ek kanjoos ne marte waqt kaha: 'Sab yahan hain? To phir bahar wale kamre ka pankha kyun chal raha hai?'",
      },
      {
        id: 10,
        title: "Teacher aur History",
        description:
          "Teacher: 'Mughal badshah Akbar kab paida huye?' Student: 'Sir, mere paida hone se pehle, isliye yaad nahi!'",
      },
      {
        id: 11,
        title: "Police aur Chor",
        description:
          "Police: 'Tumne bank kyun loota?' Chor: 'Sir, bahar likha tha: Keep your balance, isliye maine balance check kiya!'",
      },
      {
        id: 12,
        title: "Wife logic",
        description:
          "Wife: 'Aap mujhe bilkul waqt nahi dete.' Husband: 'Acha baba, lo 5 minute mere upar hans lo!'",
      },
    ];
    res.send(jokes);
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is http://localhost:${port}`)
})