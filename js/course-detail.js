// ===============================
// MAIN INIT
// ===============================
document.addEventListener('DOMContentLoaded', () => {

    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('id') || 'web-dev';

    // Load course data
    if (typeof coursesDB !== 'undefined' && coursesDB[courseId]) {
        const currentCourse = coursesDB[courseId];
        renderDetailModules(currentCourse, courseId);
    }

    // ===============================
    // TAB SWITCHER (FIXED)
    // ===============================
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-tab');

            // Hide all tab contents
            document.querySelectorAll('.tab-content').forEach(pane => {
                pane.classList.add('hidden');
            });

            // Show selected tab
            const activePane = document.getElementById(`${target}Tab`);
            if (activePane) activePane.classList.remove('hidden');

            // Active style
            document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

});


// ===============================
// MODULE RENDER FUNCTION
// ===============================
function renderDetailModules(course, courseId) {

    const container = document.getElementById('detailModulesContainer');
    if (!container) return;

    if (!course.modules || course.modules.length === 0) {
        container.innerHTML = `<p class="text-gray-500">No modules available</p>`;
        return;
    }

    container.innerHTML = course.modules.map((mod, index) => `
        
        <div class="border border-gray-200 rounded-xl overflow-hidden bg-white mb-4">
            
            <!-- HEADER -->
            <div class="p-4 bg-gray-50 flex justify-between items-center cursor-pointer hover:bg-gray-100"
                 onclick="toggleDetailModule('${mod.id}')">
                
                <span class="font-bold text-gray-700">
                    Module ${index + 1}: ${mod.title}
                </span>

                <i class="fas fa-chevron-down text-xs text-gray-400" id="icon-${mod.id}"></i>
            </div>

            <!-- LESSONS -->
            <div id="detail-mod-${mod.id}" class="hidden divide-y">
                
                ${mod.lessons.map(l => `
                    
                    <div class="p-3 pl-10 flex justify-between items-center hover:bg-indigo-50 cursor-pointer"
                         onclick="window.location.href='course-player.html?course=${courseId}&mod=${mod.id}&lesson=${l.id}'">
                        
                        <span class="text-sm text-gray-600">
                            <i class="fas fa-play-circle mr-2 text-indigo-500"></i>
                            ${l.title}
                        </span>

                        <span class="text-xs text-indigo-600 font-bold">
                            Start Learning →
                        </span>

                    </div>

                `).join('')}

            </div>

        </div>

    `).join('');
}


// ===============================
// TOGGLE MODULE
// ===============================
window.toggleDetailModule = function(id) {

    const el = document.getElementById(`detail-mod-${id}`);
    const icon = document.getElementById(`icon-${id}`);

    if (!el) return;

    el.classList.toggle('hidden');

    if (icon) {
        icon.classList.toggle('fa-chevron-down');
        icon.classList.toggle('fa-chevron-up');
    }
};


// ===============================
// OPTIONAL (SAFE)
// ===============================
function getCourseById(id) {
    return coursesDB[id] || null;
}