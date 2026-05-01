const coursesDB = {
    'web-dev': {
        id: 'web-dev',
        title: 'Complete Full-Stack Web Development Bootcamp',
        shortTitle: 'Web Development',
        instructor: 'Dr. Angela Yu',
        description: 'Master HTML5, CSS3, and Modern JavaScript from scratch.',
        
        modules: [
            // --- MODULE 1: HTML ---
            {
                id: 'mod-html',
                title: 'Module 1: HTML5 Foundation',
                lessons: [
                    { 
                        id: 'h-v1', 
                        type: 'video', 
                        title: '1.1 Introduction to Semantic HTML', 
                        videoUrl: 'https://www.youtube.com/embed/qz0aGYrrlhU'
                    },
                    { 
                        id: 'h-n1', 
                        type: 'notes', 
                        title: '1.2 HTML Tags & Web Structure', 
                        notes: `
                            <div class="prose max-w-none">
                                <h2 class="text-blue-700 font-bold text-xl mb-3">HTML5 Study Guide</h2>
                                <p>HTML5 provides the structure for the web. Semantic tags improve accessibility and SEO.</p>
                                <ul class="list-disc ml-6 space-y-2 mt-3">
                                    <li><b>&lt;header&gt;:</b> For introductory content.</li>
                                    <li><b>&lt;nav&gt;:</b> For navigation links.</li>
                                    <li><b>&lt;section&gt;:</b> For grouping related content.</li>
                                </ul>
                            </div>` 
                    },
                    { 
                        id: 'h-q1', 
                        type: 'quiz', 
                        title: '1.3 HTML5 Knowledge Check', 
                        quiz: [
                            { question: "HTML stands for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink Text", "None"], correct: 0 },
                            { question: "Largest heading tag?", options: ["<head>", "<h6>", "<h1>", "<heading>"], correct: 2 },
                            { question: "Document title tag?", options: ["<head>", "<meta>", "<title>", "<header>"], correct: 2 },
                            { question: "Line break tag?", options: ["<break>", "<lb>", "<br>", "<hr>"], correct: 2 },
                            { question: "Alt text attribute for images?", options: ["src", "title", "alt", "longdesc"], correct: 2 },
                            { question: "How to make numbered list?", options: ["<list>", "<ul>", "<ol>", "<dl>"], correct: 2 },
                            { question: "Tag for table row?", options: ["<td>", "<th>", "<tr>", "<table>"], correct: 2 },
                            { question: "Tag for hyperlink?", options: ["<a>", "<link>", "<img>", "<href>"], correct: 0 },
                            { question: "Tag for footer?", options: ["<bottom>", "<footer>", "<section>", "<aside>"], correct: 1 },
                            { question: "Input type for checkboxes?", options: ["type='check'", "type='checkbox'", "type='box'", "type='radio'"], correct: 1 }
                        ] 
                    }
                ]
            },

            // --- MODULE 2: CSS ---
            {
                id: 'mod-css',
                title: 'Module 2: CSS3 Styling & Layouts',
                lessons: [
                    { 
                        id: 'c-v1', 
                        type: 'video', 
                        title: '2.1 CSS Box Model Deep Dive', 
                        videoUrl: 'https://www.youtube.com/embed/n4R2E7O-N_E'
                    },
                    { 
                        id: 'c-n1', 
                        type: 'notes', 
                        title: '2.2 CSS Selectors & Flexbox Notes', 
                        notes: `
                            <div class="prose max-w-none">
                                <h2 class="text-blue-700 font-bold text-xl mb-3">CSS3 Master Notes</h2>
                                <p>CSS controls the presentation of the HTML document.</p>
                                <ul class="list-disc ml-6 space-y-2 mt-3">
                                    <li><b>Box Model:</b> Content, Padding, Border, Margin.</li>
                                    <li><b>Flexbox:</b> <code>display: flex;</code> makes layouts easy.</li>
                                    <li><b>Selectors:</b> Class (.), ID (#), and Element selectors.</li>
                                </ul>
                            </div>`
                    },
                    { 
                        id: 'c-q1', 
                        type: 'quiz', 
                        title: '2.3 CSS3 Styling Quiz', 
                        quiz: [
                            { question: "CSS stands for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Sheets"], correct: 1 },
                            { question: "Which property is used to change background color?", options: ["color", "bgcolor", "background-color", "fill"], correct: 2 },
                            { question: "How do you add a background color for all <h1> elements?", options: ["h1.all {color:blue;}", "all.h1 {color:blue;}", "h1 {background-color:blue;}", "h1 {bg:blue;}"], correct: 2 },
                            { question: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], correct: 2 },
                            { question: "How do you display a border like this: top 10px, bottom 5px, left 20px, right 1px?", options: ["border-width:10px 1px 5px 20px;", "border-width:10px 20px 5px 1px;", "border-width:5px 20px 10px 1px;", "border-width:10px 5px 20px 1px;"], correct: 0 },
                            { question: "Which property is used to change the left margin?", options: ["padding-left", "margin-left", "indent", "spacing"], correct: 1 },
                            { question: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "*demo", "demo"], correct: 1 },
                            { question: "How do you select all p elements inside a div?", options: ["div p", "div.p", "div + p", "div(p)"], correct: 0 },
                            { question: "Default value of position property?", options: ["relative", "fixed", "absolute", "static"], correct: 3 },
                            { question: "Which property is used to change the font of an element?", options: ["font-style", "font-weight", "font-family", "text-font"], correct: 2 }
                        ]
                    }
                ]
            },

            // --- MODULE 3: JAVASCRIPT ---
            {
                id: 'mod-js',
                title: 'Module 3: JavaScript Programming',
                lessons: [
                    { 
                        id: 'j-v1', 
                        type: 'video', 
                        title: '3.1 Modern JavaScript Logic', 
                        videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk'
                    },
                    { 
                        id: 'j-n1', 
                        type: 'notes', 
                        title: '3.2 DOM & ES6 Summary', 
                        notes: `
                            <div class="prose max-w-none">
                                <h2 class="text-blue-700 font-bold text-xl mb-3">JavaScript Essentials</h2>
                                <p>JavaScript adds interactivity to web pages.</p>
                                <ul class="list-disc ml-6 space-y-2 mt-3">
                                    <li><b>Variables:</b> Use <code>let</code> and <code>const</code> instead of <code>var</code>.</li>
                                    <li><b>DOM:</b> Access elements via <code>document.querySelector()</code>.</li>
                                    <li><b>Events:</b> Use <code>addEventListener()</code> to catch clicks.</li>
                                </ul>
                            </div>`
                    },
                    { 
                        id: 'j-q1', 
                        type: 'quiz', 
                        title: '3.3 JS Logic Challenge Quiz', 
                        quiz: [
                            { question: "Inside which HTML element do we put the JavaScript?", options: ["<js>", "<script>", "<javascript>", "<scripting>"], correct: 1 },
                            { question: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World');", "alertBox('Hello World');", "alert('Hello World');", "console.log('Hello World');"], correct: 2 },
                            { question: "How do you create a function in JS?", options: ["function = myFunction()", "function myFunction()", "create myFunction()", "def myFunction()"], correct: 1 },
                            { question: "How to call a function 'myFunction'?", options: ["call myFunction()", "myFunction()", "start myFunction()", "run.myFunction"], correct: 1 },
                            { question: "How to write an IF statement in JS?", options: ["if i = 5 then", "if (i == 5)", "if i == 5", "if i = 5"], correct: 1 },
                            { question: "How does a FOR loop start?", options: ["for (i <= 5; i++)", "for i = 1 to 5", "for (i = 0; i <= 5; i++)", "for (i = 0; i <= 5)"], correct: 2 },
                            { question: "Which operator is used to assign a value?", options: ["*", "-", "=", "=="], correct: 2 },
                            { question: "What will 'typeof []' return?", options: ["array", "object", "null", "undefined"], correct: 1 },
                            { question: "Which event occurs when a user clicks on an element?", options: ["onmouseclick", "onmouseover", "onclick", "onchange"], correct: 2 },
                            { question: "How do you declare a JS variable?", options: ["v carName;", "variable carName;", "let carName;", "dim carName;"], correct: 2 }
                        ]
                    }
                ]
            }
        ]
    }
};

// Global exports agar browser support kare
if (typeof module !== 'undefined') {
    module.exports = { coursesDB };
}
// --- STYLING OBJECT FOR COURSERA LOOK ---
const courseStyles = {
    sidebarItem: {
        padding: '12px 15px',
        borderBottom: '1px solid #f0f0f0',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '14px',
        color: '#3c3c3c',
        transition: 'all 0.3s ease'
    },
    moduleTitle: {
        backgroundColor: '#f8f9fa',
        padding: '10px 15px',
        fontWeight: 'bold',
        fontSize: '15px',
        borderLeft: '4px solid #0056d2'
    },
    activeLesson: {
        backgroundColor: '#eef3ff',
        color: '#0056d2',
        fontWeight: 'bold'
    }
};
