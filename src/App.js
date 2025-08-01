import logo from './logo.svg';
import './App.css';
import pdfToText from 'react-pdftotext';
import { useState } from 'react';
import OpenAI from "openai";
import { Link } from "react-router-dom";
import scribe from "scribe.js-ocr";

let pdfTextExtract = "";
const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: "[insert api-key]",
  dangerouslyAllowBrowser: true
})

async function aiPower(messageAI) {
  const completion = await openai.chat.completions.create({
    messages: [{ role: "system", content: messageAI }],
    model: "deepseek-chat",
    response_format: {
      'type' : 'json_object'
    }
  });

  console.log(completion.choices[0].message.content)

  return JSON.parse(completion.choices[0].message.content);
}

let numQuestions = 15

/*
function Option(props) {
  return (
    <div>
      <input type="radio" onClick={handleOptionClick(this)} id={props.optionNo} name="option" value={props.optionNo}></input>
      <label for={props.optionNo}>{props.option}</label><br></br>
    </div>
  )
}
*/

function App() {
  const [heading, setHeading] = useState(Array(numQuestions).fill("TEST"))
  const [optionA, setOptionA] = useState(Array(numQuestions).fill("TESTA"))
  const [optionB, setOptionB] = useState(Array(numQuestions).fill("TESTB"))
  const [optionC, setOptionC] = useState(Array(numQuestions).fill("TESTC"))
  const [optionD, setOptionD] = useState(Array(numQuestions).fill("TESTD"))
  const [answers, setAnswer] = useState(Array(numQuestions).fill(0))
  const [pdfText, setPdfText] = useState("")

  const [userSelections, setUserSelection] = useState(Array(numQuestions).fill("0"))

  const [qIndex, setQIndex] = useState(0)

  function handleOptionClick(value) {
    let newUserSelections = userSelections
    newUserSelections[qIndex] = value
    setUserSelection(newUserSelections)
    console.log(userSelections)
  }

  function Option(props) {
    return (
      <div>
        <input type="radio" onChange={e => handleOptionClick(e.target.value)} id={props.optionNo} name="option" value={props.optionNo} defaultChecked={userSelections[qIndex] === props.optionNo}></input>
        <label htmlFor={props.optionNo}>{props.option}</label><br></br>
      </div>
    )
  }

  function getText(event) {
    const file = event.target.files[0];
    scribe.extractText([file])
	    .then((res) => console.log(res))

    setPdfText(pdfTextExtract)
    // replace with pdfTextExtract later
    // let newHeading = aiPower("29 a)   The blood vessels in the human circulatory system transport blood  throughout the body, delivering oxygen and nutrients to cells and removing  waste products like carbon   dioxide.  29b)   The two substances that are more at point Y compared to point X are carbon  dioxide and digested food (nutrients).  29c)   After eating, the volume of blood flow to the head decreases. While the  volume of blood flow to the small   intestine increases. This occurs because  the body prioritizes digestion after a meal, diverting more blood to the small  intestine to aid in the absorption of nutrients, which reduces the amount of  blood flowing to the head.  30a)   The advantage of the dispersal method of Fruit A is that it can scatter its  seeds over a wider area when the pod bursts open, reducing competition  among seedlings for resources in close proximity.  30b)   Seed C: The seeds of fruit C are dispersed by sticking to animals’ fur with  their hooks.  Seed D: The seeds of fruit D are dispersed when animals eat the fruit and  later excrete   the seeds in a different location.", "Please make a suitable MCQ question for a Pramary Six Leaving Examination based on this old paper. Only include the new question title in your response WITHOUT quotes, question number and markdown.");
    // setHeading(newHeading)
    questionMCQSetter(pdfTextExtract) 
  }

  
  async function questionMCQSetter(pdfTextExtract) {
    let newHeadings = []
    let newOptionAs = []
    let newOptionBs = []
    let newOptionCs = []
    let newOptionDs = []
    let newAnswers = []

    let samplePDFText = "29 a)   The blood vessels in the human circulatory system transport blood  throughout the body, delivering oxygen and nutrients to cells and removing  waste products like carbon   dioxide.  29b)   The two substances that are more at point Y compared to point X are carbon  dioxide and digested food (nutrients).  29c)   After eating, the volume of blood flow to the head decreases. While the  volume of blood flow to the small   intestine increases. This occurs because  the body prioritizes digestion after a meal, diverting more blood to the small  intestine to aid in the absorption of nutrients, which reduces the amount of  blood flowing to the head.  30a)   The advantage of the dispersal method of Fruit A is that it can scatter its  seeds over a wider area when the pod bursts open, reducing competition  among seedlings for resources in close proximity.  30b)   Seed C: The seeds of fruit C are dispersed by sticking to animals’ fur with  their hooks.  Seed D: The seeds of fruit D are dispersed when animals eat the fruit and  later excrete   the seeds in a different location.";
    
    

    var newListedHeadings = await aiPower(`Here is an extract of text from a practice paper: ${pdfText} END OF TEXT. Please keep this paper in mind." + "Please make ${15} suitable MCQ questions for a Primary Six Leaving Examination based on the practice paper, and also write their answers + write four incorrect options. Make the answers short + concise. Do not make references to things featured in the paper that are specific to it. (Object X, Substance Y) Write general questions that still fall into the topics covered. Format your response in a list. Only include the list in your response WITHOUT quotes, options and markdown. EXAMPLE JSON OUTPUT: {"questions" : ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8", "Q9", "Q10", "Q11", "Q12", "Q13", "Q14", "Q15"], "answers" : ["A1", "A2", "A3", "A4", "A5", "A6", "A7", "A8", "A9", "A10", "A11", "A12", "A13", "A14", "A15"], "wrongOptions" : [["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"], ["O1, O2, O3, O4"]]}`)
    
    
    console.log(newListedHeadings)

    for (let i = 0; i < numQuestions; i++) {

      newAnswers.push(Math.floor(Math.random() * 4 + 1))

      // var newHeading = aiPower("Please make a suitable MCQ question for a Primary Six Leaving Examination based on the practice paper. Only include the new question title in your response WITHOUT quotes, question number, options and markdown.");
      // newHeadings.push(newHeading)

      console.log(newAnswers[i])
    }

    
    for (let i = 0; i < numQuestions; i++) {

      let newOptionA = newAnswers[i] === 0 ? newListedHeadings.answers[i] : newListedHeadings.wrongOptions[i][0]
      newOptionAs.push(newOptionA)
      let newOptionB = newAnswers[i] === 1 ? newListedHeadings.answers[i] : newListedHeadings.wrongOptions[i][1]
      newOptionBs.push(newOptionB)
      let newOptionC = newAnswers[i] === 2 ? newListedHeadings.answers[i] : newListedHeadings.wrongOptions[i][2]
      newOptionCs.push(newOptionC)
      let newOptionD = newAnswers[i] === 3 ? newListedHeadings.answers[i] : newListedHeadings.wrongOptions[i][3]
      newOptionDs.push(newOptionD)

      newHeadings.push(newListedHeadings.questions[i])

      console.log(newOptionA, newOptionB, newOptionC, newOptionD)
    }
    

    setHeading(newHeadings)
    setOptionA(newOptionAs)
    setOptionB(newOptionBs)
    setOptionC(newOptionCs)
    setOptionD(newOptionDs)
    setAnswer(newAnswers)
  }
  

  function handleChangeQ(manner) {
    let newQIndex = qIndex + manner
    if (newQIndex < 0) {
      newQIndex = 0
    } else if (newQIndex > numQuestions - 1) {
      newQIndex = numQuestions - 1
    }
    setQIndex(newQIndex)
    console.log(qIndex)
  }

  function onSubmitMarks() {
    window.open("/")
  }

  return (
    <div className="App">
      <input type='file' accept='application/pdf' name='pdfthing' onChange={getText}></input>
      <h1>{heading[qIndex]}</h1>
      <form id="optionForm">
        <Option option={optionA[qIndex]} optionNo="1"></Option>
        <Option option={optionB[qIndex]} optionNo="2"></Option>
        <Option option={optionC[qIndex]} optionNo="3"></Option>
        <Option option={optionD[qIndex]} optionNo="4"></Option>

        <button type='button' onClick={onSubmitMarks}>Submit</button>
      </form>

      <button type='button' onClick={() => handleChangeQ(-1)}>PREVIOUS</button>
      <button type='button' onClick={() => handleChangeQ(1)}>NEXT</button>
      
    </div>
  );
}

export default App;
