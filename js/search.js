// ============================================
// PAK EDUTOOL - SEARCH LOGIC
// Yeh file index.html aur dashboard dono mein kaam karegi
// ============================================

// Global search state
let currentSearchTerm = '';
let allCourses = [];

// ============================================
// LOAD COURSES DATA (from localStorage or default)
// ============================================
function loadCoursesData() {
    // Pehle localStorage se check karein
    const storedCourses = localStorage.getItem('pakEdutollCourses');
    
    if (storedCourses) {
        allCourses = JSON.parse(storedCourses);
    } else {
        // Default courses data
        allCourses = [
            {
                id: 'python-basics',
                title: 'Python Programming Bootcamp',
                shortTitle: 'Python Programming',
                instructor: 'Dr. Sarah Ahmed',
                description: 'Master Python from basics to advanced with real-world projects.',
                category: 'programming',
                level: 'Beginner',
                rating: 4.8,
                reviews: 15234,
                duration: '40 hours',
                price: 0,
                isFree: true,
                thumbnail: '🐍',
                tags: ['python', 'programming', 'coding', 'beginner']
            },
            {
                id: 'web-dev',
                title: 'Complete Web Development Bootcamp',
                shortTitle: 'Web Development',
                instructor: 'Dr. Angela Yu',
                description: 'Become a full-stack web developer. Learn HTML, CSS, JavaScript, React, Node.js.',
                category: 'webdev',
                level: 'Beginner to Advanced',
                rating: 4.9,
                reviews: 21323,
                duration: '60 hours',
                price: 4999,
                isFree: false,
                thumbnail: '🌐',
                tags: ['web', 'html', 'css', 'javascript', 'react', 'node']
            },
            {
                id: 'ai-ml',
                title: 'AI & Machine Learning Bootcamp',
                shortTitle: 'AI & ML',
                instructor: 'Dr. Fatima Ali',
                description: 'Master artificial intelligence, neural networks, and deep learning.',
                category: 'ai',
                level: 'Advanced',
                rating: 4.9,
                reviews: 8934,
                duration: '50 hours',
                price: 7999,
                isFree: false,
                thumbnail: '🤖',
                tags: ['ai', 'ml', 'machine learning', 'artificial intelligence', 'tensorflow']
            },
            {
                id: 'digital-marketing',
                title: 'Digital Marketing Mastery',
                shortTitle: 'Digital Marketing',
                instructor: 'Ahmed Raza',
                description: 'Learn SEO, Social Media Marketing, Google Ads, Email Marketing.',
                category: 'marketing',
                level: 'Beginner',
                rating: 4.7,
                reviews: 5678,
                duration: '30 hours',
                price: 3999,
                isFree: false,
                thumbnail: '📢',
                tags: ['marketing', 'seo', 'social media', 'google ads', 'digital']
            },
            {
                id: 'data-science',
                title: 'Data Science & Analytics',
                shortTitle: 'Data Science',
                instructor: 'Dr. Umar Farooq',
                description: 'Learn pandas, numpy, matplotlib, SQL, and data visualization.',
                category: 'data',
                level: 'Intermediate',
                rating: 4.8,
                reviews: 4567,
                duration: '45 hours',
                price: 5999,
                isFree: false,
                thumbnail: '📊',
                tags: ['data science', 'analytics', 'pandas', 'python', 'sql']
            },
            {
                id: 'graphic-design',
                title: 'Graphic Design with Adobe',
                shortTitle: 'Graphic Design',
                instructor: 'Zainab Malik',
                description: 'Master Photoshop, Illustrator, and InDesign.',
                category: 'design',
                level: 'Beginner',
                rating: 4.6,
                reviews: 3456,
                duration: '35 hours',
                price: 3999,
                isFree: false,
                thumbnail: '🎨',
                tags: ['design', 'graphic', 'photoshop', 'illustrator', 'adobe']
            },
            {
                id: 'mobile-dev',
                title: 'Mobile App Development',
                shortTitle: 'Mobile Development',
                instructor: 'Hassan Ahmed',
                description: 'Build Android and iOS apps with Flutter and React Native.',
                category: 'mobile',
                level: 'Intermediate',
                rating: 4.7,
                reviews: 2345,
                duration: '40 hours',
                price: 0,
                isFree: true,
                thumbnail: '📱',
                tags: ['mobile', 'flutter', 'react native', 'android', 'ios']
            },
            {
                id: 'cybersecurity',
                title: 'Cybersecurity Fundamentals',
                shortTitle: 'Cybersecurity',
                instructor: 'Col. Raza Malik',
                description: 'Learn network security, ethical hacking, and cryptography.',
                category: 'security',
                level: 'Advanced',
                rating: 4.9,
                reviews: 1234,
                duration: '50 hours',
                price: 6999,
                isFree: false,
                thumbnail: '🔒',
                tags: ['security', 'cybersecurity', 'hacking', 'network', 'ethical']
            }
        ];
        
        // Store in localStorage for persistence
        localStorage.setItem('pakEdutollCourses', JSON.stringify(allCourses));
    }
    
    return allCourses;
}

// ============================================
// SEARCH FUNCTION - Case Insensitive
// ============================================
function searchCourses(searchTerm, courses = null) {
    const coursesToSearch = courses || allCourses;
    
    // Agar search term empty hai to saare courses return karein
    if (!searchTerm || searchTerm.trim() === '') {
        return coursesToSearch;
    }
    
    // Search ko lowercase mein convert karein (case-insensitive)
    const lowerSearchTerm = searchTerm.toLowerCase().trim();
    
    // Filter courses
    const filtered = coursesToSearch.filter(course => {
        return (
            course.title.toLowerCase().includes(lowerSearchTerm) ||
            course.shortTitle.toLowerCase().includes(lowerSearchTerm) ||
            course.instructor.toLowerCase().includes(lowerSearchTerm) ||
            course.description.toLowerCase().includes(lowerSearchTerm) ||
            course.category.toLowerCase().includes(lowerSearchTerm) ||
            course.level.toLowerCase().includes(lowerSearchTerm) ||
            (course.tags && course.tags.some(tag => tag.toLowerCase().includes(lowerSearchTerm)))
        );
    });
    
    return filtered;
}

// ============================================
// RENDER COURSES FUNCTION (Generic)
// ============================================
function renderCourses(courses, containerId = 'coursesContainer') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (!courses || courses.length === 0) {
        container.innerHTML = `
            <div class="col-span-full text-center py-12">
                <div class="text-6xl mb-4">🔍</div>
                <h3 class="text-xl font-bold text-gray-700 mb-2">No courses found</h3>
                <p class="text-gray-500">Try searching with different keywords or browse our collection</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = courses.map(course => `
        <div class="course-card bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer" onclick="viewCourse('${course.id}')">
            <div class="h-32 gradient-bg flex items-center justify-center text-5xl">${course.thumbnail}</div>
            <div class="p-4">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg">${course.shortTitle}</h3>
                    ${course.isFree ? 
                        '<span class="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">Free</span>' : 
                        '<span class="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded">Paid</span>'
                    }
                </div>
                <p class="text-gray-600 text-sm mb-2">${course.instructor}</p>
                <div class="flex items-center mb-2">
                    <div class="flex text-yellow-400 text-sm">${'★'.repeat(Math.floor(course.rating))}${course.rating % 1 ? '½' : ''}</div>
                    <span class="text-xs text-gray-500 ml-1">(${(course.reviews/1000).toFixed(1)}k reviews)</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-xs text-gray-400">${course.duration}</span>
                    ${course.isFree ? 
                        '<span class="text-green-600 font-bold">Free</span>' : 
                        `<span class="text-blue-600 font-bold">PKR ${course.price.toLocaleString()}</span>`
                    }
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// UPDATE SEARCH RESULTS INFO
// ============================================
function updateSearchInfo(searchTerm, resultCount) {
    const searchInfo = document.getElementById('searchResultsInfo');
    if (!searchInfo) return;
    
    if (searchTerm && searchTerm.trim() !== '') {
        searchInfo.classList.remove('hidden');
        searchInfo.innerHTML = `🔍 Found ${resultCount} result(s) for "<strong>${searchTerm}</strong>"`;
    } else {
        searchInfo.classList.add('hidden');
    }
}

// ============================================
// PERFORM SEARCH (Main function - call this from anywhere)
// ============================================
function performSearch(searchTerm, sourceElement = null) {
    currentSearchTerm = searchTerm || '';
    
    // Sync all search inputs
    syncSearchInputs(currentSearchTerm);
    
    // Filter courses
    const filteredCourses = searchCourses(currentSearchTerm);
    
    // Render results
    renderCourses(filteredCourses);
    
    // Update search info
    updateSearchInfo(currentSearchTerm, filteredCourses.length);
    
    return filteredCourses;
}

// ============================================
// SYNC ALL SEARCH INPUTS
// ============================================
function syncSearchInputs(value) {
    const searchInputs = document.querySelectorAll('.search-input, #searchInput, #searchInputTop, #searchInputBottom, .dashboard-search');
    searchInputs.forEach(input => {
        if (input && input.value !== value) {
            input.value = value;
        }
    });
}

// ============================================
// SETUP SEARCH LISTENERS
// ============================================
function setupSearchListeners() {
    // Find all search inputs on the page
    const searchInputs = document.querySelectorAll('.search-input, #searchInput, #searchInputTop, #searchInputBottom, .dashboard-search');
    
    searchInputs.forEach(input => {
        // Remove existing listeners to avoid duplicates
        input.removeEventListener('input', handleSearchInput);
        input.removeEventListener('keypress', handleSearchKeypress);
        
        // Add new listeners
        input.addEventListener('input', handleSearchInput);
        input.addEventListener('keypress', handleSearchKeypress);
    });
    
    // Search buttons
    const searchButtons = document.querySelectorAll('.search-button, #searchButton, #searchButtonTop, #searchButtonBottom, .dashboard-search-btn');
    searchButtons.forEach(btn => {
        btn.removeEventListener('click', handleSearchClick);
        btn.addEventListener('click', handleSearchClick);
    });
}

function handleSearchInput(event) {
    const searchTerm = event.target.value;
    performSearch(searchTerm, event.target);
}

function handleSearchKeypress(event) {
    if (event.key === 'Enter') {
        const searchTerm = event.target.value;
        performSearch(searchTerm, event.target);
    }
}

function handleSearchClick() {
    // Find the associated search input
    const parent = this.parentElement;
    const input = parent.querySelector('input');
    if (input) {
        performSearch(input.value, input);
    }
}

// ============================================
// SETUP POPULAR SEARCH TAGS
// ============================================
function setupPopularSearchTags() {
    const popularTags = document.querySelectorAll('.popular-search, .search-tag');
    popularTags.forEach(tag => {
        tag.removeEventListener('click', handleTagClick);
        tag.addEventListener('click', handleTagClick);
    });
}

function handleTagClick() {
    const searchTerm = this.getAttribute('data-term') || this.textContent.trim();
    performSearch(searchTerm);
    
    // Also update the search input value
    const searchInputs = document.querySelectorAll('.search-input, #searchInput, #searchInputTop, #searchInputBottom');
    searchInputs.forEach(input => {
        if (input) input.value = searchTerm;
    });
}

// ============================================
// VIEW COURSE FUNCTION
// ============================================
function viewCourse(courseId) {
    window.location.href = `course-detail.html?id=${courseId}`;
}

// ============================================
// INITIALIZE SEARCH ON PAGE LOAD
// ============================================
function initializeSearch() {
    // Load courses data
    loadCoursesData();
    
    // Initial render (show all courses)
    renderCourses(allCourses);
    
    // Setup search listeners
    setupSearchListeners();
    
    // Setup popular search tags
    setupPopularSearchTags();
    
    // Update search info
    updateSearchInfo('', allCourses.length);
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSearch);
} else {
    initializeSearch();
}