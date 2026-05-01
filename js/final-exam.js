// client/src/js/final-exam.js
class FinalExamManager {
  constructor(courseId) {
    this.courseId = courseId;
    this.examData = null;
  }
  
  async checkAccessAndLoad() {
    const res = await fetch(`/api/quizzes/final-exam-access/${this.courseId}`, {
      headers: { 'Authorization': `Bearer ${localStorage.token}` }
    });
    const data = await res.json();
    
    if (!data.accessGranted) {
      this.showLockedMessage(data.failedQuizzes);
      return false;
    }
    
    this.examData = data.examData;
    this.renderExam();
    return true;
  }
  
  showLockedMessage(failedQuizzes) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl p-8 max-w-md text-center">
        <div class="text-6xl mb-4">🔒</div>
        <h2 class="text-2xl font-bold mb-4">Final Exam Locked</h2>
        <p class="text-gray-600 mb-4">You must pass all module quizzes before attempting the final exam.</p>
        <div class="bg-yellow-50 p-4 rounded-lg mb-4">
          <p class="font-semibold">Missing quizzes for:</p>
          <ul class="list-disc list-inside mt-2">
            ${failedQuizzes.map(q => `<li>${q}</li>`).join('')}
          </ul>
        </div>
        <button onclick="this.closest('.fixed').remove()" class="bg-blue-600 text-white px-6 py-2 rounded">
          Go to Modules
        </button>
      </div>
    `;
    document.body.appendChild(modal);
  }
  
  renderExam() {
    const container = document.getElementById('exam-container');
    container.innerHTML = `
      <div class="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h2 class="text-3xl font-bold mb-2">📝 Final Examination</h2>
        <p class="text-gray-600 mb-6">${this.examData.title} • ${this.examData.questions.length} Questions</p>
        
        <div class="space-y-6" id="questions-container"></div>
        
        <div class="mt-8 flex justify-between items-center">
          <div class="text-sm text-gray-500">
            ⏱️ Time Limit: ${this.examData.timeLimit ? `${this.examData.timeLimit} minutes` : 'No limit'}
          </div>
          <button id="submitExamBtn" class="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
            Submit Final Exam
          </button>
        </div>
      </div>
    `;
    
    // Render questions
    const questionsContainer = document.getElementById('questions-container');
    this.examData.questions.forEach((q, idx) => {
      const questionDiv = document.createElement('div');
      questionDiv.className = 'border rounded-lg p-4';
      questionDiv.innerHTML = `
        <p class="font-semibold mb-3">${idx + 1}. ${q.questionText} <span class="text-sm text-gray-500">(${q.points} pts)</span></p>
        <div class="space-y-2">
          ${q.options.map((opt, optIdx) => `
            <label class="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
              <input type="radio" name="q${idx}" value="${optIdx}" class="w-4 h-4">
              <span>${String.fromCharCode(65 + optIdx)}. ${opt}</span>
            </label>
          `).join('')}
        </div>
      `;
      questionsContainer.appendChild(questionDiv);
    });
    
    // Submit handler
    document.getElementById('submitExamBtn').addEventListener('click', () => this.submitExam());
  }
  
  async submitExam() {
    const answers = [];
    this.examData.questions.forEach((_, idx) => {
      const selected = document.querySelector(`input[name="q${idx}"]:checked`);
      answers.push(selected ? parseInt(selected.value) : null);
    });
    
    if (answers.includes(null)) {
      alert('Please answer all questions before submitting.');
      return;
    }
    
    const res = await fetch('/api/quizzes/submit-final', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.token}`
      },
      body: JSON.stringify({
        quizId: this.examData._id,
        answers: answers
      })
    });
    
    const result = await res.json();
    
    if (result.passed) {
      this.showSuccessAndCertificate();
    } else {
      alert(`❌ Failed! Score: ${result.percentage}%. You can retake the exam.`);
    }
  }
  
  showSuccessAndCertificate() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl p-8 max-w-md text-center transform scale-110 transition">
        <div class="text-7xl mb-4">🏆</div>
        <h2 class="text-3xl font-bold text-green-600 mb-2">CONGRATULATIONS!</h2>
        <p class="text-gray-700 mb-4">You have successfully completed the course!</p>
        <button id="downloadCertificateBtn" class="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 mb-3 w-full">
          📜 Download Your Certificate
        </button>
        <button onclick="location.reload()" class="text-gray-500 hover:text-gray-700">
          Close
        </button>
      </div>
    `;
    document.body.appendChild(modal);
    
    document.getElementById('downloadCertificateBtn').addEventListener('click', async () => {
      const response = await fetch(`/api/certificates/generate/${this.courseId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.token}` }
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Certificate_${this.courseId}.pdf`;
      a.click();
    });
  }
}

// Initialize
const examManager = new FinalExamManager(courseId);
examManager.checkAccessAndLoad();