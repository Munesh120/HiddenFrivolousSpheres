// client/src/js/course-viewer.js
let currentCourse = null;
let userProgress = null;

async function loadCourse(courseId) {
  const res = await fetch(`/api/courses/${courseId}/with-progress`);
  const data = await res.json();
  currentCourse = data.course;
  userProgress = data.progress;
  renderModules();
}

function renderModules() {
  const container = document.getElementById('modulesContainer');
  container.innerHTML = '';
  
  currentCourse.modules.forEach((module, idx) => {
    const isUnlocked = idx === 0 || userProgress.completedModules.includes(currentCourse.modules[idx-1]._id);
    
    const moduleDiv = document.createElement('div');
    moduleDiv.className = `mb-4 border rounded ${!isUnlocked ? 'opacity-60' : ''}`;
    moduleDiv.innerHTML = `
      <div class="bg-white p-3 font-semibold flex justify-between">
        <span>📘 ${module.title}</span>
        ${!isUnlocked ? '<span class="text-red-500 text-sm">🔒 Complete previous module</span>' : ''}
      </div>
      <div class="pl-4 pb-2">
        ${module.lessons.map(lesson => `
          <div class="lesson-item py-2 px-2 hover:bg-gray-200 cursor-pointer ${userProgress.completedLessons.includes(lesson._id) ? 'text-green-600' : ''}"
               data-lesson-id="${lesson._id}" data-video-url="${lesson.videoUrl}" 
               data-notes="${lesson.notes}" data-summary="${lesson.summary}">
            ▶️ ${lesson.title} ${userProgress.completedLessons.includes(lesson._id) ? '✓' : ''}
          </div>
        `).join('')}
        ${module.quizId ? `
          <div class="quiz-trigger mt-2 p-2 bg-purple-100 rounded cursor-pointer" data-quiz-id="${module.quizId}">
            📝 Module Quiz (${userProgress.completedQuizzes.includes(module.quizId) ? 'Completed' : ''})
          </div>
        ` : ''}
      </div>
    `;
    
    if (isUnlocked) {
      moduleDiv.querySelectorAll('.lesson-item').forEach(el => {
        el.addEventListener('click', () => loadLesson(el.dataset));
      });
    }
    container.appendChild(moduleDiv);
  });
}

function loadLesson({ lessonId, videoUrl, notes, summary }) {
  document.getElementById('videoPlayer').src = videoUrl;
  document.getElementById('lessonNotes').innerHTML = marked.parse(notes);
  document.getElementById('lessonSummary').innerHTML = `<strong>📌 Summary:</strong> ${summary}`;
  markLessonAsCompleted(lessonId);
}

async function markLessonAsCompleted(lessonId) {
  await fetch('/api/progress/complete-lesson', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lessonId, courseId: currentCourse._id })
  });
  // Refresh UI to show checkmark
  loadCourse(currentCourse._id);
}