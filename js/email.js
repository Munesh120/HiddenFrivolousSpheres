// ============================================
// EMAIL NOTIFICATIONS USING EMAILJS
// ============================================

// Step 1: Add EmailJS script to your HTML
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>

// Step 2: Initialize EmailJS
(function() {
    emailjs.init("ULSx5lfkyuz3Um5WC"); // Get from EmailJS dashboard
})();

class EmailService {
    // Send enrollment confirmation email
    static sendEnrollmentEmail(userEmail, userName, courseTitle) {
        const templateParams = {
            to_email: "muneshkumarr089@gmail.com",
            to_name: "Munesh Kumar",
            course_name: courseTitle,
            enrollment_date: new Date().toLocaleDateString(),
            message: `Thank you for enrolling in ${courseTitle}! You can now access the course from your dashboard.`
        };
        
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_ENROLLMENT_TEMPLATE_ID', templateParams)
            .then(function(response) {
                console.log('Email sent successfully!', response.status, response.text);
            }, function(error) {
                console.log('Failed to send email:', error);
            });
    }
    
    // Send payment confirmation email
    static sendPaymentConfirmation(userEmail, userName, courseTitle, amount, paymentId) {
        const templateParams = {
            to_email: userEmail,
            to_name: userName,
            course_name: courseTitle,
            amount: amount,
            payment_id: paymentId,
            date: new Date().toLocaleDateString(),
            message: `Your payment of PKR ${amount} for ${courseTitle} has been successful. Payment ID: ${paymentId}`
        };
        
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_PAYMENT_TEMPLATE_ID', templateParams)
            .then(function(response) {
                console.log('Payment confirmation email sent!');
            }, function(error) {
                console.log('Failed to send email:', error);
            });
    }
    
    // Send certificate email
    static sendCertificateEmail(userEmail, userName, courseTitle, certificateUrl) {
        const templateParams = {
            to_email: userEmail,
            to_name: userName,
            course_name: courseTitle,
            certificate_link: certificateUrl,
            message: `Congratulations on completing ${courseTitle}! Your certificate is ready.`
        };
        
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_CERTIFICATE_TEMPLATE_ID', templateParams)
            .then(function(response) {
                console.log('Certificate email sent!');
            }, function(error) {
                console.log('Failed to send email:', error);
            });
    }
    
    // Send welcome email on registration
    static sendWelcomeEmail(userEmail, userName) {
        const templateParams = {
            to_email: userEmail,
            to_name: userName,
            message: `Welcome to Pak eduToll! Start your learning journey today.`
        };
        
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_WELCOME_TEMPLATE_ID', templateParams)
            .then(function(response) {
                console.log('Welcome email sent!');
            }, function(error) {
                console.log('Failed to send email:', error);
            });
    }
    
    // Send reply notification (when someone replies to your question)
    static sendReplyNotification(userEmail, userName, questionTitle, replyContent) {
        const templateParams = {
            to_email: userEmail,
            to_name: userName,
            question_title: questionTitle,
            reply_content: replyContent,
            message: `Someone replied to your question in the forum.`
        };
        
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_REPLY_TEMPLATE_ID', templateParams)
            .then(function(response) {
                console.log('Reply notification sent!');
            }, function(error) {
                console.log('Failed to send email:', error);
            });
    }
}