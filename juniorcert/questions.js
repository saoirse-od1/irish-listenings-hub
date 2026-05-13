



///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////CREATE QUIZ////////////////////////////////////////////////////////////////////////////




function createQuiz() {
  const container = document.getElementById('quizContainer');
  quizData.forEach((questionData, index) => {
      const questionDiv = document.createElement('div');
      questionDiv.className = 'question';

      // Add question title if it exists
      if (questionData.title) {
          const questionTitle = document.createElement('h2');
          questionTitle.textContent = questionData.title;
          questionDiv.appendChild(questionTitle);
      }

      // Add subtitle if it exists
      if (questionData.subtitle) {
          const questionSubTitle = document.createElement('h3');
          questionSubTitle.textContent = questionData.subtitle;
          questionDiv.appendChild(questionSubTitle);
      }

      // Add question text
      const questionText = document.createElement('h4');
      questionText.textContent = questionData.question;
      questionDiv.appendChild(questionText);

      // Create different types of inputs based on question type
      if (questionData.type === 'text') {
          const input = document.createElement('input');
          input.type = 'text';
          input.id = `question-${index}`;
          // Optionally, you can add a class to the input for styling
          // input.className = 'text-input';
          questionDiv.appendChild(input);
      } else if (questionData.type === 'radio') {
          const answersDiv = document.createElement('div');
          answersDiv.className = 'answers'; // Class for the answers container
          questionData.answers.forEach((answer, answerIndex) => {
              const label = document.createElement('label');
              label.className = 'answer-option'; // Class for each answer option

              const input = document.createElement('input');
              input.type = 'radio';
              input.name = `question-${index}`;
              input.value = answerIndex;

              const answerText = document.createTextNode(answer.answer);
              label.appendChild(input);
              label.appendChild(answerText);
              answersDiv.appendChild(label);
          });
          questionDiv.appendChild(answersDiv);
      }

      container.appendChild(questionDiv);
  });
}




//--------------------------------------------------------------------------------------------------------//


function submitQuiz() {
  let totalPoints = 0;
  let totalSpellingMistakes = 0;

  quizData.forEach((questionData, index) => {
    let userAnswer = '';
    let result;

    if (questionData.type === 'text') {
      const input = document.getElementById(`question-${index}`);
      userAnswer = input.value.trim().toLowerCase();
      result = checkAnswer(userAnswer, questionData);
    } else if (questionData.type === 'radio') {
      const selectedOption = document.querySelector(`input[name="question-${index}"]:checked`);
      if (selectedOption) {
        const answerIndex = parseInt(selectedOption.value, 10);
        const selectedAnswer = questionData.answers[answerIndex];
        userAnswer = selectedAnswer.answer;
        result = { 
          points: selectedAnswer.points, 
          maxPoints: questionData.maxPoints, 
          correctAnswer: selectedAnswer.points > 0, 
          spellingMistake: false 
        };
      } else {
        result = { 
          points: 0, 
          maxPoints: questionData.maxPoints, 
          correctAnswer: false, 
          spellingMistake: false 
        };
      }
    }

    totalPoints += result.points;
    if (result.spellingMistake) {
      totalSpellingMistakes++;
    }

    displayResult(questionData.question, { ...result, userAnswer }, index);
  });

  // Logic for deducting points for spelling mistakes
  let deducto = 0;
  if (totalSpellingMistakes >= 2 && totalSpellingMistakes <= 6) {
    totalPoints -= 1;
    deducto = 1;
  } else if (totalSpellingMistakes >= 7 && totalSpellingMistakes <= 10) {
    totalPoints -= 2;
    deducto = 2;
  } else if (totalSpellingMistakes > 10) {
    totalPoints -= 3;
    deducto = 3;
  }

  // Display final score and deductions
  document.getElementById('results').innerHTML += `<p class="final-score">Your final score is: ${totalPoints}/45</p>`;
  document.getElementById('results').innerHTML += `<p class="final-score">Points deducted for gaeilge: ${deducto}</p>`;

  // Hide the quiz after submission
  document.getElementById('quizContainer').style.display = 'none';
}








//=================================================================================================================
    function resetQuiz() {
      document.getElementById('quizContainer').innerHTML = '';
      document.getElementById('results').innerHTML = '';
      createQuiz();
      document.getElementById('quizContainer').style.display = 'block';
      document.querySelectorAll('button').forEach(button => button.style.display = 'inline-block');
    }
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function checkAnswer(userAnswer, questionData) {
  let result = { points: 0, maxPoints: questionData.maxPoints, correctAnswer: false, spellingMistake: false };


  if (questionData.multiAnswer) {
    const userAnswers = userAnswer.split(' ').map((answer) => answer.trim().toLowerCase());
    const matchedAnswers = questionData.answers.filter(answer => userAnswers.includes(answer.answer.toLowerCase()));
    const points = matchedAnswers.reduce((sum, answer) => sum + answer.points, 0);
    result.points = Math.min(points, result.maxPoints);
  } else {
    questionData.answers.forEach((answerData) => {
      const correctAnswer = answerData.answer.toLowerCase();
      const answerDistance = levenshteinDistance(userAnswer.toLowerCase(), correctAnswer);
      const spellingMistake = answerDistance <= correctAnswer.length * 0.2;
      if (spellingMistake && answerData.points > result.points) {
        result.points = answerData.points;
        result.correctAnswer = correctAnswer;
        result.spellingMistake = answerDistance > 0;
      } else if (userAnswer.toLowerCase() === correctAnswer) {
        result.points = answerData.points;
        result.correctAnswer = correctAnswer;
      }
    });
  }


  return result;
}








////////////////////////////////////////////////////////////////////////////////////////////////////////////








    function levenshteinDistance(a, b) {
  const matrix = [];


  for (let i = 0; i <= a.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 1; j <= b.length; j++) {
    matrix[0][j] = j;
  }


  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) { // add this line
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + cost);
    }
  }


  return matrix[a.length][b.length];
}
/////////////////////////////////////////////////////////////////////////////////////////////////////////////

function displayResult(question, result, index) {
  const resultDiv = document.createElement('div');
  resultDiv.className = 'resultDiv';
  resultDiv.id = `result-${index}`

  if (quizData[index].title) {
    const titleText = document.createElement('h2');
    titleText.className = 'titleText';
    titleText.textContent = quizData[index].title;
    resultDiv.appendChild(titleText);
  }

  // Create and append subtitle
  if (quizData[index].subtitle) {
    const subtitleText = document.createElement('h3');
    subtitleText.className = 'subtitleText';
    subtitleText.textContent = quizData[index].subtitle;
    resultDiv.appendChild(subtitleText);
  }

  const questionText = document.createElement('h4');
  questionText.className = 'questionText';
  questionText.textContent = question;

  const resultText = document.createElement('span');
  if (result.points === 0) {
    resultText.className = 'result incorrect';
    resultText.textContent = 'Incorrect';
  } else if (result.points === result.maxPoints) {
    resultText.className = 'result correct';
    if (result.spellingMistake) {
      resultText.textContent = 'Correct (spelling mistake)';
    } else {
      resultText.textContent = 'Correct';
    }
  } else {
    resultText.className = 'result partial';
    resultText.textContent = 'Partially correct';
  }
  resultText.textContent += ` (${result.points} points)`;

  const yourAnswerLabel = document.createElement('p');
  yourAnswerLabel.className = 'your-answer-label';
  yourAnswerLabel.textContent = 'Your answer:';

  const yourAnswer = document.createElement('p');
  yourAnswer.className = 'your-answer';
  yourAnswer.textContent = result.userAnswer;

  const otherAnswersLabel = document.createElement('p');
  otherAnswersLabel.className = 'other-answers-label';
  otherAnswersLabel.textContent = 'Other correct answers:';

  const answersList = document.createElement('ul');
  answersList.className = 'answersList';

  // Check if there are hidden answers for this question
  const hiddenAnswers = quizData[index].hiddenAnswers || [];

  // Filter out hidden answers from the list of all answers
  const allAnswers = quizData[index].answers.map(answer => answer.answer);
  const correctAnswers = allAnswers.filter(answer => !hiddenAnswers.includes(answer));

  correctAnswers.forEach(answer => {
    const listItem = document.createElement('li');
    listItem.textContent = answer;
    answersList.appendChild(listItem);
  });

  resultDiv.appendChild(questionText);
  resultDiv.appendChild(resultText);
  resultDiv.appendChild(yourAnswerLabel);
  resultDiv.appendChild(yourAnswer);
  resultDiv.appendChild(otherAnswersLabel);
  resultDiv.appendChild(answersList);
  document.getElementById('results').appendChild(resultDiv);
}
















//////////////////////////////////////////////////////////////////////////////////////////////////////////








  createQuiz();