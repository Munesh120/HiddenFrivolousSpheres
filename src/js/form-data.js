// ============================================
// DISCUSSION FORUM DATA
// ============================================

let discussions = JSON.parse(localStorage.getItem('forumDiscussions') || '[]');

// Sample data if empty
if (discussions.length === 0) {
    discussions = [
        {
            id: '1',
            title: 'How do I start learning Python?',
            content: 'I am a beginner. Can someone guide me on how to start learning Python?',
            author: 'Ali Raza',
            authorId: 'user1',
            date: '2024-01-20',
            category: 'Python',
            replies: [
                { author: 'Dr. Sarah', content: 'Start with basics, then practice daily!', date: '2024-01-21' }
            ],
            isResolved: false
        },
        {
            id: '2',
            title: 'Best resources for Web Development?',
            content: 'What are the best free resources to learn web development?',
            author: 'Fatima Khan',
            authorId: 'user2',
            date: '2024-01-18',
            category: 'Web Development',
            replies: [],
            isResolved: false
        }
    ];
    localStorage.setItem('forumDiscussions', JSON.stringify(discussions));
}

function getAllDiscussions() { return discussions; }
function getDiscussionById(id) { return discussions.find(d => d.id === id); }
function addDiscussion(discussion) { discussions.push(discussion); localStorage.setItem('forumDiscussions', JSON.stringify(discussions)); }
function addReply(discussionId, reply) {
    const discussion = discussions.find(d => d.id === discussionId);
    if (discussion) {
        discussion.replies.push(reply);
        localStorage.setItem('forumDiscussions', JSON.stringify(discussions));
    }
}