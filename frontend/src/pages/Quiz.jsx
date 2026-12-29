import { useState } from 'react'
import './Quiz.css'

const quizQuestions = {

  Python: [
    {
      question: 'Which keyword is used to define a function in Python?',
      options: ['function', 'def', 'fun', 'define'],
      answer: 'def'
    },

    {
      question: 'Which of these is a mutable data type?',
      options: ['Tuple', 'String', 'List', 'Integer'],
      answer: 'List'
    },

    {
      question: 'What is the output of print(2 ** 3)?',
      options: ['6', '8', '9', '5'],
      answer: '8'
    },

    {
      question: 'Which symbol is used for comments in Python?',
      options: ['//', '/*', '#', '--'],
      answer: '#'
    },

    {
      question: 'Which function is used to get input from the user?',
      options: ['print()', 'input()', 'scan()', 'get()'],
      answer: 'input()'
    }
  ],

  HTML: [
    {
      question: 'What does HTML stand for?',
      options: [
        'Hyper Text Markup Language',
        'High Text Machine Language',
        'Hyper Transfer Markup Language',
        'Home Tool Markup Language'
      ],
      answer: 'Hyper Text Markup Language'
    },

    {
      question: 'Which tag creates a hyperlink?',
      options: ['<p>', '<a>', '<h1>', '<br>'],
      answer: '<a>'
    },

    {
      question: 'Which tag is used to insert an image?',
      options: ['<image>', '<pic>', '<img>', '<src>'],
      answer: '<img>'
    },

    {
      question: 'Which tag creates the largest heading?',
      options: ['<h6>', '<head>', '<h1>', '<heading>'],
      answer: '<h1>'
    },

    {
      question: 'Which tag is used for a line break?',
      options: ['<break>', '<br>', '<lb>', '<hr>'],
      answer: '<br>'
    }
  ],

  CSS: [
    {
      question: 'What does CSS stand for?',
      options: [
        'Computer Style Sheets',
        'Cascading Style Sheets',
        'Creative Style System',
        'Colorful Style Sheets'
      ],
      answer: 'Cascading Style Sheets'
    },

    {
      question: 'Which property changes text colour?',
      options: ['background', 'font-size', 'color', 'text-style'],
      answer: 'color'
    },

    {
      question: 'Which property controls the space outside an element?',
      options: ['padding', 'margin', 'border', 'spacing'],
      answer: 'margin'
    },

    {
      question: 'Which symbol selects an ID in CSS?',
      options: ['.', '#', '*', '@'],
      answer: '#'
    },

    {
      question: 'Which property changes the background colour?',
      options: ['color', 'background-color', 'font-color', 'bg'],
      answer: 'background-color'
    }
  ]

}

function Quiz() {

  const [subject, setSubject] = useState('Python')

  const [answers, setAnswers] = useState({})

  const [submitted, setSubmitted] = useState(false)

  const questions = quizQuestions[subject]

  const score = questions.filter(
    (question, index) =>
      answers[index] === question.answer
  ).length

  function changeSubject(newSubject) {

    setSubject(newSubject)

    setAnswers({})

    setSubmitted(false)

  }

  function selectAnswer(index, option) {

    if (submitted) return

    setAnswers({
      ...answers,
      [index]: option
    })

  }

  function submitQuiz() {

    if (Object.keys(answers).length !== questions.length) {

      alert('Please answer all questions before submitting!')

      return

    }

    setSubmitted(true)

  }

  function restartQuiz() {

    setAnswers({})

    setSubmitted(false)

  }

  return (

    <div className="quiz-page">

      <div className="quiz-header">

        <p>TEST YOUR KNOWLEDGE</p>

        <h1>Interactive Quizzes</h1>

        <span>
          Practice your skills and check your understanding.
        </span>

      </div>


      {/* Subject Selection */}

      <div className="quiz-subjects">

        {Object.keys(quizQuestions).map(item => (

          <button
            key={item}
            className={subject === item ? 'active-subject' : ''}
            onClick={() => changeSubject(item)}
          >

            {item}

          </button>

        ))}

      </div>


      {/* Quiz Questions */}

      <div className="quiz-container">

        <h2>{subject} Quiz</h2>

        <p className="quiz-info">
          Total Questions: {questions.length} |
          Total Marks: {questions.length}
        </p>


        {questions.map((question, index) => (

          <div className="question-card" key={index}>

            <h3>
              Q{index + 1}. {question.question}
            </h3>

            <div className="options">

              {question.options.map((option, optionIndex) => (

                <button
                  key={optionIndex}

                  className={

                    submitted && option === question.answer
                      ? 'correct-option'

                      : submitted &&
                        answers[index] === option &&
                        option !== question.answer
                        ? 'wrong-option'

                        : answers[index] === option
                          ? 'selected-option'

                          : ''

                  }

                  onClick={() => selectAnswer(index, option)}

                  disabled={submitted}

                >

                  {option}

                </button>

              ))}

            </div>

            {submitted && (

              <p className="answer-feedback">

                Correct answer: {question.answer}

              </p>

            )}

          </div>

        ))}


        {/* Submit Button */}

        {!submitted ? (

          <button
            className="submit-quiz-btn"
            onClick={submitQuiz}
          >

            Submit Quiz

          </button>

        ) : (

          <div className="result-box">

            <h2>Quiz Completed! 🎉</h2>

            <h1>
              {score} / {questions.length}
            </h1>

            <p>
              Your Score: {(score / questions.length) * 100}%
            </p>

            <button
              className="restart-btn"
              onClick={restartQuiz}
            >

              Retake Quiz

            </button>

          </div>

        )}

      </div>

    </div>

  )

}

export default Quiz