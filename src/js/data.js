// ============================================
// PAK EDUTOOL - COURSE DATABASE
// ============================================

const coursesDB = {
    // Course 1: Python Programming
    'python-basics': {
        id: 'python-basics',
        title: 'Complete Python Programming',
        shortTitle: 'Python Programming',
        language: 'English + Urdu',
        badge: 'Bestseller',
        updated: 'Updated 2024',
        description: 'Master Python from basics to advanced with real-world projects. Learn data structures, OOP, and more.',
        fullDescription: `This comprehensive Python course covers everything from fundamentals to advanced concepts.
        
What You'll Learn:
• Python syntax and variables
• Control flow and loops
• Functions and modules
• Object-oriented programming
• File handling and exceptions
• 10+ real-world projects`,
        instructor: 'Dr. Sarah Ahmed',
        instructorTitle: 'Lead Python Educator',
        instructorBio: 'PhD in Computer Science with 15+ years of teaching experience.',
        instructorIcon: '👩‍🏫',
        rating: 4.8,
        reviews: 15234,
        students: 125000,
        price: 0,
        originalPrice: 0,
        discount: 0,
        isFree: true,
        level: 'Beginner',
        duration: '40 hours',
        modules: 12,
        lessons: 120,
        completionRate: 85,
        thumbnail: '🐍',
        category: 'programming',
        syllabus: [
            'Introduction to Python',
            'Variables and Data Types',
            'Control Flow and Loops',
            'Functions and Modules',
            'Object-Oriented Programming',
            'File Handling and Exceptions'
        ]
    },

    // Course 2: Web Development
    'web-dev': {
        id: 'web-dev',
        title: 'Complete Web Development Bootcamp',
        shortTitle: 'Web Development',
        language: 'English + Urdu',
        badge: 'Bestseller',
        updated: 'Updated 2024',
        description: 'Become a full-stack web developer. Learn HTML, CSS, JavaScript, React, Node.js, MongoDB.',
        fullDescription: `Become a full-stack web developer from zero to hero.
        
What You'll Learn:
• HTML5 & CSS3
• JavaScript (ES6+)
• React.js with Hooks
• Node.js & Express
• MongoDB & Mongoose
• 20+ real-world projects`,
        instructor: 'Dr. Angela Yu',
        instructorTitle: 'Lead Full-Stack Educator',
        instructorBio: 'Developer and Lead Educator with 10+ years experience.',
        instructorIcon: '👨‍🏫',
        rating: 4.9,
        reviews: 21323,
        students: 213234,
        price: 4999,
        originalPrice: 9999,
        discount: 50,
        isFree: false,
        level: 'Beginner to Advanced',
        duration: '60 hours',
        modules: 12,
        lessons: 180,
        completionRate: 87,
        thumbnail: '🌐',
        category: 'webdev',
        syllabus: [
            'HTML & CSS Fundamentals',
            'JavaScript Essentials',
            'React.js Mastery',
            'Backend with Node.js',
            'Database & Deployment'
        ]
    },

    // Course 3: AI & Machine Learning
    'ai-ml': {
        id: 'ai-ml',
        title: 'AI & Machine Learning',
        shortTitle: 'AI & ML',
        language: 'English',
        badge: 'Trending',
        updated: 'Updated 2024',
        description: 'Learn artificial intelligence, neural networks, and deep learning with TensorFlow.',
        fullDescription: `Comprehensive AI course covering ML algorithms.
        
What You'll Learn:
• Machine Learning algorithms
• Neural networks & deep learning
• Computer Vision
• Natural Language Processing
• TensorFlow & PyTorch`,
        instructor: 'Dr. Fatima Ali',
        instructorTitle: 'AI Researcher',
        instructorBio: 'PhD in Machine Learning, published researcher.',
        instructorIcon: '👩‍🔬',
        rating: 4.9,
        reviews: 8934,
        students: 78900,
        price: 7999,
        originalPrice: 14999,
        discount: 47,
        isFree: false,
        level: 'Advanced',
        duration: '50 hours',
        modules: 10,
        lessons: 150,
        completionRate: 82,
        thumbnail: '🤖',
        category: 'ai',
        syllabus: [
            'ML Basics and Algorithms',
            'Neural Networks',
            'Deep Learning',
            'Computer Vision',
            'Natural Language Processing'
        ]
    },

    // Course 4: Digital Marketing
    'digital-marketing': {
        id: 'digital-marketing',
        title: 'Digital Marketing Mastery',
        shortTitle: 'Digital Marketing',
        language: 'English + Urdu',
        badge: 'Popular',
        updated: 'Updated 2024',
        description: 'Learn SEO, Social Media Marketing, Google Ads, and Content Marketing.',
        fullDescription: `Become a digital marketing expert.
        
What You'll Learn:
• SEO fundamentals
• Social Media Marketing
• Google Ads & Analytics
• Email marketing
• Content strategy`,
        instructor: 'Ahmed Raza',
        instructorTitle: 'Digital Marketing Expert',
        instructorBio: '8+ years experience in digital marketing.',
        instructorIcon: '👨‍💼',
        rating: 4.7,
        reviews: 5678,
        students: 45600,
        price: 3999,
        originalPrice: 7999,
        discount: 50,
        isFree: false,
        level: 'Beginner',
        duration: '30 hours',
        modules: 8,
        lessons: 90,
        completionRate: 88,
        thumbnail: '📢',
        category: 'marketing',
        syllabus: [
            'SEO Fundamentals',
            'Social Media Marketing',
            'Google Ads',
            'Email Marketing',
            'Content Strategy'
        ]
    }
};

// Helper function to get course by ID
function getCourseById(courseId) {
    return coursesDB[courseId] || null;
}

// Helper function to get all courses
function getAllCourses() {
    return Object.values(coursesDB);
}