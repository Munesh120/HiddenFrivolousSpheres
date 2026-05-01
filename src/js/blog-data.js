// ============================================
// BLOG DATA
// ============================================

const blogPosts = [
    {
        id: 'blog1',
        title: 'Top 10 Programming Languages to Learn in 2024',
        excerpt: 'Discover the most in-demand programming languages that can boost your career...',
        content: `Full blog content here...`,
        author: 'Dr. Sarah Ahmed',
        authorImage: '👩‍🏫',
        date: '2024-01-15',
        category: 'Programming',
        readTime: '5 min read',
        image: '💻',
        tags: ['Programming', 'Career', 'Learning']
    },
    {
        id: 'blog2',
        title: 'How to Start Freelancing After Learning Web Development',
        excerpt: 'Complete guide to start your freelancing career on platforms like Upwork...',
        content: `Full blog content here...`,
        author: 'Ali Raza',
        authorImage: '👨‍💻',
        date: '2024-01-10',
        category: 'Freelancing',
        readTime: '7 min read',
        image: '🚀',
        tags: ['Freelancing', 'Web Development', 'Career']
    },
    {
        id: 'blog3',
        title: 'The Future of AI in Education',
        excerpt: 'How artificial intelligence is transforming the education sector...',
        content: `Full blog content here...`,
        author: 'Dr. Fatima Ali',
        authorImage: '👩‍🔬',
        date: '2024-01-05',
        category: 'AI',
        readTime: '6 min read',
        image: '🤖',
        tags: ['AI', 'Education', 'Technology']
    }
];

function getAllBlogs() { return blogPosts; }
function getBlogById(id) { return blogPosts.find(blog => blog.id === id); }