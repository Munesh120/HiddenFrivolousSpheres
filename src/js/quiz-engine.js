// client/src/js/quiz-engine.js
class QuizEngine {
  constructor(quizId, moduleId, courseId) {
    this.quizId = quizId;
    this.moduleId = moduleId;
    this.courseId = courseId;
    this.quizData = null;
    this.currentQuestion = 0;
    this.answers = [];
    this.startTime = Date.now();
    this.timeLimit = null;
  }
  
  async loadQuiz() {
    try {
      // First check access
      const accessCheck = await fetch(`/api/quizzes/${this.quizId}/check-access`, {
        headers: { 'Authorization': `Bearer ${localStorage.token}` }
      });
      const accessData = await accessCheck.json();
      
      if (!accessData.canAccess) {
        this.showAccessDenied(accessData.message);
        return false;
      }
      
      // Load quiz data
      const res = await fetch(`/api/quizzes/${this.quizId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.token}` }
      });
      this.quizData = await res.json();
      this.timeLimit = this.quizData.timeLimit;
      
      this.renderQuizInterface();
      this.startTimer();
      return true;
      
    } catch (error) {
      console.error('Failed to load quiz:', error);
      return false;
    }
  }
  
  renderQuizInterface() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = `
      <div class="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <!-- Quiz Header -->
        <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <h2 class="text-2xl font-bold">${this.quizData.title}</h2>
          <p class="text-blue-100 mt-2">${this.quizData.description || 'Test your knowledge'}</p>
          <div class="flex justify-between items-center mt-4">
            <div class="text-sm">Passing Score: ${this.quizData.passingScore}%</div>
            <div class="text-sm" id="timer">⏱️ Loading...</div>
          </div>
        </div>
        
        <!-- Questions -->
        <div id="questions-area" class="p-6"></div>
        
        <!-- Navigation -->
        <div class="border-t p-4 flex justify-between bg-gray-50">
          <button id="prevBtn" class="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50" disabled>
            ← Previous
          </button>
          <div class="text-sm text-gray-500">
            Question <span id="currentQNum">1</span> of <span id="totalQ">${this.quizData.questions.length}</span>
          </div>
          <button id="nextBtn" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Next →
          </button>
        </div>
        
        <!-- Submit -->
        <div class="p-6 bg-gray-50 border-t">
          <button id="submitBtn" class="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
            Submit Quiz
          </button>
        </div>
      </div>
    `;
    
    this.renderCurrentQuestion();
    this.attachEventListeners();
  }
  
  renderCurrentQuestion() {
    const question = this.quizData.questions[this.currentQuestion];
    const questionsArea = document.getElementById('questions-area');
    
    questionsArea.innerHTML = `
      <div class="mb-6">
        <h3 class="text-lg font-semibold mb-4">
          Question ${this.currentQuestion + 1}: ${question.questionText}
        </h3>
        <div class="space-y-3">
          ${question.options.map((opt, idx) => `
            <label class="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition">
              <input type="radio" name="question" value="${idx}" 
                ${this.answers[this.currentQuestion] === idx ? 'checked' : ''}
                class="w-5 h-5 text-blue-600">
              <span class="text-gray-700">${String.fromCharCode(65 + idx)}. ${opt}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = this.currentQuestion === 0;
    document.getElementById('currentQNum').textContent = this.currentQuestion + 1;
    
    // Save answer on change
    questionsArea.querySelectorAll('input[type="radio"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.answers[this.currentQuestion] = parseInt(e.target.value);
      });
    });
  }
  
  attachEventListeners() {
    document.getElementById('nextBtn').addEventListener('click', () => {
      if (this.currentQuestion < this.quizData.questions.length - 1) {
        this.currentQuestion++;
        this.renderCurrentQuestion();
      }
    });
    
    document.getElementById('prevBtn').addEventListener('click', () => {
      if (this.currentQuestion > 0) {
        this.currentQuestion--;
        this.renderCurrentQuestion();
      }
    });
    
    document.getElementById('submitBtn').addEventListener('click', () => this.submitQuiz());
  }
  
  async submitQuiz() {
    // Check if all questions answered
    const unanswered = this.answers.filter(a => a !== undefined).length;
    if (unanswered !== this.quizData.questions.length) {
      alert(`Please answer all questions. (${unanswered}/${this.quizData.questions.length} completed)`);
      return;
    }
    
    const timeSpent = Math.floor((Date.now() - this.startTime) / 1000);
    
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '⏳ Grading...';
    
    try {
      const res = await fetch('/api/quizzes/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.token}`
        },
        body: JSON.stringify({
          quizId: this.quizId,
          answers: this.answers,
          timeSpent: timeSpent
        })
      });
      
      const result = await res.json();
      
      if (result.success) {
        this.showResults(result);
      } else {
        alert(result.error || 'Failed to submit quiz');
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Submit Quiz';
      }
      
    } catch (error) {
      console.error('Submission error:', error);
      alert('Network error. Please try again.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Submit Quiz';
    }
  }
  
  showResults(result) {
    const container = document.getElementById('quiz-container');
    
    if (result.passed) {
      container.innerHTML = `
        <div class="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 text-center">
          <div class="text-6xl mb-4">🎉</div>
          <h2 class="text-3xl font-bold text-green-600 mb-2">Congratulations!</h2>
          <p class="text-xl mb-4">You scored ${result.percentage}%</p>
          <div class="bg-green-50 p-4 rounded-lg mb-6">
            <p>✅ Passed! You needed ${result.passingScore}%</p>
          </div>
          ${result.nextModuleUnlocked ? `
            <div class="bg-blue-50 p-4 rounded-lg mb-6">
              <p class="text-blue-800">🔓 ${result.nextModule.message || 'Next module has been unlocked!'}</p>
            </div>
          ` : ''}
          <button onclick="location.reload()" class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700">
            Continue Learning →
          </button>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <div class="text-center">
            <div class="text-6xl mb-4">📚</div>
            <h2 class="text-2xl font-bold text-orange-600 mb-2">Keep Practicing!</h2>
            <p class="text-lg mb-4">You scored ${result.percentage}%</p>
            <div class="bg-orange-50 p-4 rounded-lg mb-6">
              <p>❌ Need ${result.passingScore}% to pass. ${result.attemptsRemaining > 0 ? `You have ${result.attemptsRemaining} attempts remaining.` : 'No attempts left.'}</p>
            </div>
            
            <h3 class="font-semibold text-left mb-3">Answer Review:</h3>
            <div class="space-y-3 text-left max-h-96 overflow-y-auto mb-6">
              ${result.detailedAnswers.map((ans, idx) => `
                <div class="border p-3 rounded ${ans.wasCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}">
                  <p class="font-semibold">Question ${idx + 1}: ${ans.wasCorrect ? '✓ Correct' : '✗ Incorrect'}</p>
                  ${!ans.wasCorrect && ans.explanation ? `<p class="text-sm text-gray-600 mt-1">📖 ${ans.explanation}</p>` : ''}
                </div>
              `).join('')}
            </div>
            
            <button onclick="location.reload()" class="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700">
              Try Again
            </button>
          </div>
        </div>
      `;
    }
  }
  
  startTimer() {
    if (!this.timeLimit) return;
    
    const timerElement = document.getElementById('timer');
    let timeLeft = this.timeLimit * 60;
    
    const interval = setInterval(() => {
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      timerElement.textContent = `⏱️ Time Left: ${minutes}:${seconds.toString().padStart(2, '0')}`;
      
      if (timeLeft <= 0) {
        clearInterval(interval);
        alert('Time is up! Submitting your quiz...');
        this.submitQuiz();
      }
      timeLeft--;
    }, 1000);
  }
  
  showAccessDenied(message) {
    document.getElementById('quiz-container').innerHTML = `
      <div class="max-w-md mx-auto bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
        <div class="flex items-center">
          <div class="text-3xl mr-3">🔒</div>
          <div>
            <h3 class="font-bold text-yellow-800">Quiz Locked</h3>
            <p class="text-yellow-700">${message}</p>
          </div>
        </div>
        <button onclick="window.history.back()" class="mt-4 bg-yellow-600 text-white px-4 py-2 rounded">
          Go Back
        </button>
      </div>
    `;
  }
}

// Initialize quiz when page loads
if (document.getElementById('quiz-container')) {
  const urlParams = new URLSearchParams(window.location.search);
  const quizId = urlParams.get('quizId');
  const moduleId = urlParams.get('moduleId');
  const courseId = urlParams.get('courseId');
  
  const quiz = new QuizEngine(quizId, moduleId, courseId);
  quiz.loadQuiz();
}