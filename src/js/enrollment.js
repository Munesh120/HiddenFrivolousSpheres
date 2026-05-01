// Enrollment & Payment Logic
let currentCourse = null;
let selectedPlan = 'individual';
let selectedMethod = null;
let currentPrices = {};

// Load course details
function loadCourseDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('id');
    currentCourse = getCourseById(courseId);
    
    if (!currentCourse) {
        document.getElementById('courseContent').innerHTML = `
            <div class="container mx-auto px-6 text-center py-20">
                <div class="text-6xl mb-4">😕</div>
                <h2 class="text-2xl font-bold mb-2">Course Not Found</h2>
                <p class="text-gray-500 mb-6">The course you're looking for doesn't exist.</p>
                <a href="index.html" class="btn-primary text-white px-6 py-2 rounded-lg inline-block">Back to Home</a>
            </div>
        `;
        return;
    }
    
    const isEnrolled = auth.isEnrolled(currentCourse.id);
    
    // Calculate subscription prices
    if (currentCourse.type === 'paid') {
        const basePrice = currentCourse.price;
        currentPrices = {
            individual: basePrice,
            weekly: Math.round(basePrice * 0.15),
            monthly: Math.round(basePrice * 0.4),
            yearly: Math.round(basePrice * 3)
        };
    }
    
    // Render syllabus
    renderSyllabus();
    
    document.getElementById('courseContent').innerHTML = `
        <div class="container mx-auto px-6">
            <!-- Breadcrumb -->
            <div class="text-sm text-gray-500 mb-4">
                <a href="index.html" class="hover:text-blue-600">Home</a> > 
                <span class="text-gray-700">${currentCourse.title}</span>
            </div>
            
            <!-- Hero Section -->
            <div class="gradient-bg rounded-2xl p-8 text-white mb-8">
                <div class="flex flex-col lg:flex-row justify-between items-start gap-6">
                    <div class="flex-1">
                        <div class="text-6xl mb-4">${currentCourse.thumbnail}</div>
                        <h1 class="text-3xl lg:text-4xl font-bold mb-4">${currentCourse.title}</h1>
                        <p class="text-lg opacity-90 mb-4">${currentCourse.description}</p>
                        <div class="flex flex-wrap gap-3">
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">${currentCourse.level}</span>
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">⏱️ ${currentCourse.duration}</span>
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">📹 ${currentCourse.lectures} lectures</span>
                            <span class="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">⭐ 4.8 (2.5k ratings)</span>
                        </div>
                    </div>
                    <div class="lg:text-right w-full lg:w-auto">
                        ${currentCourse.type === 'paid' ? 
                            `<div class="text-3xl font-bold mb-2">PKR ${currentCourse.price.toLocaleString()}</div>
                             <div class="text-sm line-through text-white opacity-60">PKR ${Math.round(currentCourse.price * 1.2).toLocaleString()}</div>
                             <div class="text-sm text-green-300 mb-3">Save 20%</div>` :
                            `<div class="text-4xl font-bold mb-3">Free</div>`
                        }
                        ${isEnrolled ? 
                            `<button onclick="startCourse('${currentCourse.id}')" class="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 w-full lg:w-auto">
                                ▶️ Continue Learning
                            </button>
                            <p class="text-xs opacity-75 mt-2">You already have access to this course</p>` :
                            `<button onclick="handleEnrollment()" class="btn-primary text-white px-8 py-3 rounded-lg font-semibold w-full lg:w-auto hover:opacity-90 transition">
                                ${currentCourse.type === 'paid' ? 'Buy Now →' : 'Get Started →'}
                            </button>
                            ${currentCourse.type === 'paid' ? '<p class="text-xs opacity-75 mt-2">30-day money-back guarantee</p>' : ''}`
                        }
                    </div>
                </div>
            </div>
            
            <div class="grid lg:grid-cols-3 gap-8">
                <!-- Main Content -->
                <div class="lg:col-span-2 space-y-6">
                    <!-- What You'll Learn -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <h2 class="text-2xl font-bold mb-4">📖 What You'll Learn</h2>
                        <div class="grid md:grid-cols-2 gap-3">
                            ${generateLearningPoints()}
                        </div>
                    </div>
                    
                    <!-- Course Curriculum -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <h2 class="text-2xl font-bold mb-4">📚 Course Curriculum</h2>
                        <div class="space-y-3" id="syllabusContainer"></div>
                        <div class="mt-4 pt-4 border-t">
                            <div class="flex justify-between text-sm text-gray-600">
                                <span>Total Lectures: ${currentCourse.lectures}</span>
                                <span>Total Duration: ${currentCourse.duration}</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Sidebar -->
                <div class="space-y-6">
                    <!-- Instructor Info -->
                    <div class="bg-white rounded-xl shadow-md p-6 sticky top-24">
                        <h2 class="text-xl font-bold mb-4">👨‍🏫 Your Instructor</h2>
                        <div class="flex items-center space-x-4 mb-4">
                            <div class="w-16 h-16 gradient-bg rounded-full flex items-center justify-center text-2xl text-white">
                                ${currentCourse.instructorAvatar || '👨‍🏫'}
                            </div>
                            <div>
                                <p class="font-semibold text-lg">${currentCourse.instructor}</p>
                                <p class="text-sm text-gray-500">${currentCourse.instructorBio.substring(0, 60)}...</p>
                            </div>
                        </div>
                        <div class="border-t pt-4">
                            <div class="flex justify-between text-sm mb-2">
                                <span>📊 Course Level</span>
                                <span class="font-semibold">${currentCourse.level}</span>
                            </div>
                            <div class="flex justify-between text-sm mb-2">
                                <span>🌐 Language</span>
                                <span class="font-semibold">Urdu / English</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span>🎓 Certificate</span>
                                <span class="font-semibold text-green-600">Yes</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Includes -->
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <h3 class="font-bold mb-3">✨ This Course Includes:</h3>
                        <ul class="space-y-2 text-sm">
                            <li class="flex items-center"><span class="text-green-500 mr-2">✓</span> ${currentCourse.lectures}+ video lectures</li>
                            <li class="flex items-center"><span class="text-green-500 mr-2">✓</span> Downloadable resources</li>
                            <li class="flex items-center"><span class="text-green-500 mr-2">✓</span> Certificate of completion</li>
                            <li class="flex items-center"><span class="text-green-500 mr-2">✓</span> Lifetime access</li>
                            <li class="flex items-center"><span class="text-green-500 mr-2">✓</span> Mobile & TV access</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Render syllabus after DOM is ready
    setTimeout(renderSyllabus, 100);
}

// Generate learning points
function generateLearningPoints() {
    const points = [
        'Master core concepts from industry experts',
        'Hands-on projects and real-world applications',
        'Downloadable resources and code examples',
        'Lifetime access to course materials',
        'Certificate upon completion',
        'Support from instructor and community'
    ];
    return points.map(point => `
        <div class="flex items-start space-x-2">
            <span class="text-green-500 mt-1">✓</span>
            <span class="text-gray-700">${point}</span>
        </div>
    `).join('');
}

// Render syllabus
function renderSyllabus() {
    const container = document.getElementById('syllabusContainer');
    if (!container || !currentCourse) return;
    
    const isEnrolled = auth.isEnrolled(currentCourse.id);
    
    container.innerHTML = currentCourse.syllabus.map((module, idx) => `
        <div class="syllabus-item border rounded-lg overflow-hidden">
            <div class="bg-gray-50 p-4 cursor-pointer flex justify-between items-center" onclick="toggleModule(${idx})">
                <div class="flex items-center space-x-3">
                    <span class="text-xl">📘</span>
                    <div>
                        <h3 class="font-semibold">Module ${idx + 1}: ${module.module}</h3>
                        <p class="text-sm text-gray-500">${module.lessons.length} lessons</p>
                    </div>
                </div>
                <span class="text-gray-400 toggle-icon" id="toggleIcon${idx}">▼</span>
            </div>
            <div id="module${idx}" class="hidden border-t">
                ${module.lessons.map((lesson, lIdx) => `
                    <div class="p-3 border-b last:border-b-0 flex items-center justify-between hover:bg-gray-50">
                        <div class="flex items-center space-x-3">
                            <span class="text-gray-400">📹</span>
                            <span class="text-sm">Lesson ${lIdx + 1}: ${lesson}</span>
                        </div>
                        <span class="text-xs text-gray-400">${isEnrolled ? '🔓 Available' : '🔒 Locked'}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Toggle module visibility
function toggleModule(index) {
    const moduleDiv = document.getElementById(`module${index}`);
    const icon = document.getElementById(`toggleIcon${index}`);
    if (moduleDiv.classList.contains('hidden')) {
        moduleDiv.classList.remove('hidden');
        icon.innerHTML = '▲';
        icon.style.transform = 'rotate(180deg)';
    } else {
        moduleDiv.classList.add('hidden');
        icon.innerHTML = '▼';
        icon.style.transform = 'rotate(0deg)';
    }
}

// Handle enrollment
function handleEnrollment() {
    if (!auth.isLoggedIn()) {
        if (confirm('Please login to enroll in this course. Go to Login page?')) {
            window.location.href = 'pages/login.html';
        }
        return;
    }
    
    if (currentCourse.type === 'free') {
        // Free course - direct enrollment
        const result = auth.enrollCourse(currentCourse.id);
        if (result.success) {
            alert('✅ Successfully enrolled! Redirecting to course...');
            startCourse(currentCourse.id);
        } else {
            alert(result.error);
        }
    } else {
        // Paid course - show payment modal
        showPaymentModal();
    }
}

// Show payment modal
function showPaymentModal() {
    const modal = document.getElementById('paymentModal');
    const summaryDiv = document.getElementById('paymentCourseSummary');
    
    // Set pricing
    document.getElementById('individualPrice').innerHTML = `PKR ${currentPrices.individual.toLocaleString()}`;
    document.getElementById('weeklyPrice').innerHTML = `PKR ${currentPrices.weekly.toLocaleString()}`;
    document.getElementById('monthlyPrice').innerHTML = `PKR ${currentPrices.monthly.toLocaleString()}`;
    document.getElementById('yearlyPrice').innerHTML = `PKR ${currentPrices.yearly.toLocaleString()}`;
    
    summaryDiv.innerHTML = `
        <div class="flex items-center space-x-4">
            <div class="text-4xl">${currentCourse.thumbnail}</div>
            <div>
                <h3 class="font-bold">${currentCourse.title}</h3>
                <p class="text-sm text-gray-600">By ${currentCourse.instructor}</p>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    selectedPlan = 'individual';
    selectedMethod = null;
    updatePlanSelection();
    updatePaymentMethodSelection();
}

// Update plan selection UI
function updatePlanSelection() {
    document.querySelectorAll('.payment-plan').forEach(el => {
        el.classList.remove('selected-plan');
        if (el.dataset.plan === selectedPlan) {
            el.classList.add('selected-plan');
        }
    });
}

// Update payment method selection UI
function updatePaymentMethodSelection() {
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected-payment');
        const radioCircle = el.querySelector('.radio-circle');
        if (el.dataset.method === selectedMethod) {
            el.classList.add('selected-payment');
            radioCircle.classList.add('bg-blue-600', 'border-blue-600');
            radioCircle.classList.remove('border-gray-300');
        } else {
            radioCircle.classList.remove('bg-blue-600', 'border-blue-600');
            radioCircle.classList.add('border-gray-300');
        }
    });
}

// Close payment modal
function closePaymentModal() {
    document.getElementById('paymentModal').classList.add('hidden');
}

// Process payment
function processPayment() {
    if (!selectedMethod) {
        alert('Please select a payment method');
        return;
    }
    
    const processingMsg = document.getElementById('processingMessage');
    const payBtn = document.getElementById('processPaymentBtn');
    
    processingMsg.classList.remove('hidden');
    payBtn.disabled = true;
    payBtn.innerHTML = '⏳ Processing...';
    
    // Simulate payment processing
    setTimeout(() => {
        let amount = currentPrices[selectedPlan];
        if (selectedPlan === 'individual') amount = currentCourse.price;
        
        // Store payment record
        const paymentRecord = {
            courseId: currentCourse.id,
            courseTitle: currentCourse.title,
            amount: amount,
            plan: selectedPlan,
            method: selectedMethod,
            date: new Date().toISOString(),
            userId: auth.currentUser?.id
        };
        
        let payments = JSON.parse(localStorage.getItem('paymentHistory') || '[]');
        payments.push(paymentRecord);
        localStorage.setItem('paymentHistory', JSON.stringify(payments));
        
        // Enroll user
        const result = auth.enrollCourse(currentCourse.id, selectedMethod);
        
        processingMsg.classList.add('hidden');
        
        if (result.success) {
            closePaymentModal();
            showSuccessModal();
        } else {
            alert(result.error || 'Payment failed. Please try again.');
            payBtn.disabled = false;
            payBtn.innerHTML = 'Pay Now →';
        }
    }, 2000);
}

// Show success modal
function showSuccessModal() {
    document.getElementById('successModal').classList.remove('hidden');
}

// Redirect to course player
function redirectToCourse() {
    document.getElementById('successModal').classList.add('hidden');
    startCourse(currentCourse.id);
}

// Start course
function startCourse(courseId) {
    window.location.href = `module.html?course=${courseId}`;
}

// Event listeners when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    loadCourseDetail();
    
    // Payment plan selection
    document.querySelectorAll('.payment-plan').forEach(el => {
        el.addEventListener('click', function() {
            selectedPlan = this.dataset.plan;
            updatePlanSelection();
        });
    });
    
    // Payment method selection
    document.querySelectorAll('.payment-method').forEach(el => {
        el.addEventListener('click', function() {
            selectedMethod = this.dataset.method;
            updatePaymentMethodSelection();
        });
    });
    
    // Process payment button
    const processBtn = document.getElementById('processPaymentBtn');
    if (processBtn) {
        processBtn.addEventListener('click', processPayment);
    }
});
// Updated enrollment function with email notification
function enrollCourse(courseId, paymentMethod = null) {
    const user = JSON.parse(localStorage.getItem('pakEdutollUser') || '{}');
    const course = getCourseById(courseId);
    
    if (!user.isLoggedIn) {
        window.location.href = 'pages/login.html';
        return;
    }
    
    // Enroll user
    let enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');
    if (!enrolledCourses.includes(courseId)) {
        enrolledCourses.push(courseId);
        localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
        
        // Send email notification
        EmailService.sendEnrollmentEmail(user.email, user.name, course.title);
        
        alert(`✅ Successfully enrolled in ${course.title}! Check your email for confirmation.`);
        window.location.href = `course-player.html?course=${courseId}`;
    }
}
const mongoose = require('mongoose');

const EnrollmentSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  progress: { type: Number, default: 0 },
  completedLessons: [{ type: String }],
  quizScores: [{ moduleIndex: Number, score: Number }],
  finalExamScore: Number,
  certificateUrl: String,
  enrolledAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Enrollment', EnrollmentSchema);

// Export functions for global use
window.toggleModule = toggleModule;
window.startCourse = startCourse;
window.handleEnrollment = handleEnrollment;
window.closePaymentModal = closePaymentModal;
window.redirectToCourse = redirectToCourse;