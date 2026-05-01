class AuthManager {
    // Add this method to AuthManager class
    isEnrolled(courseId) {
        return this.currentUser && this.currentUser.enrolledCourses && 
               this.currentUser.enrolledCourses.includes(courseId);
    }

    // Update enrollCourse method to store properly
    enrollCourse(courseId, paymentMethod = null) {
        if (!this.isLoggedIn()) {
            return { success: false, error: 'Please login first' };
        }
        
        const course = getCourseById(courseId);
        if (!course) {
            return { success: false, error: 'Course not found' };
        }
        
        // Check if already enrolled
        if (this.currentUser.enrolledCourses && this.currentUser.enrolledCourses.includes(courseId)) {
            return { success: false, error: 'Already enrolled in this course' };
        }
        
        // Initialize enrolledCourses array if not exists
        if (!this.currentUser.enrolledCourses) {
            this.currentUser.enrolledCourses = [];
        }
        
        // Enroll user
        this.currentUser.enrolledCourses.push(courseId);
        
        // Update in storage
        const users = JSON.parse(localStorage.getItem('pakEdutollUsers') || '[]');
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);
        if (userIndex !== -1) {
            users[userIndex].enrolledCourses = this.currentUser.enrolledCourses;
            localStorage.setItem('pakEdutollUsers', JSON.stringify(users));
        }
        
        localStorage.setItem('pakEdutollUser', JSON.stringify(this.currentUser));
        
        // Store enrollment record
        const enrollments = JSON.parse(localStorage.getItem('courseEnrollments') || '[]');
        enrollments.push({
            userId: this.currentUser.id,
            courseId: courseId,
            enrolledAt: new Date().toISOString(),
            paymentMethod: paymentMethod,
            amount: course.type === 'paid' ? course.price : 0
        });
        localStorage.setItem('courseEnrollments', JSON.stringify(enrollments));
        
        return { success: true, message: 'Enrolled successfully!' };
    }
}