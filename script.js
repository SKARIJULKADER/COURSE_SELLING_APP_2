document.addEventListener('DOMContentLoaded', () => {

    const mainContent = document.getElementById('main-content');
    const sidebarNavItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const logo = document.querySelector('.logo');
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const mouseLight = document.querySelector('.mouse-light');

    document.addEventListener('mousemove', e => {
        mouseLight.style.left = `${e.clientX}px`;
        mouseLight.style.top = `${e.clientY}px`;
    });

    const database = {
        categories: {
            "university": {
                name: "University Courses",
                courses: {
                    "makaut": { 
                        name: "MAKAUT (WBUT)", 
                        thumb: "https://upload.wikimedia.org/wikipedia/en/thumb/3/37/Maulana_Abul_Kalam_Azad_University_of_Technology_Logo.svg/1200px-Maulana_Abul_Kalam_Azad_University_of_Technology_Logo.svg.png", 
                        semesters: {
                            "sem1": { name: "1st Semester", subjects: { "physics": { name: "Physics 1", price: 149, chapters: ["Mechanics", "Optics", "Electromagnetism"] }, "maths1": { name: "Mathematics 1", price: 149, chapters: ["Calculus", "Algebra", "Trigonometry"] } } },
                            "sem2": { name: "2nd Semester", subjects: { "chemistry": { name: "Chemistry", price: 149, chapters: ["Atomic Structure", "Chemical Bonding"] }, "maths2": { name: "Mathematics 2", price: 149, chapters: ["Differential Equations", "Vector Calculus"] } } },
                            "sem3": { 
                                name: "3rd Semester", 
                                subjects: { 
                                    "dsa": { name: "Data Structures & Algo", price: 199, thumb: "https://i.ytimg.com/vi/5_5oE5lgrhw/maxresdefault.jpg", chapters: ["Arrays", "Linked Lists", "Stacks & Queues", "Trees"], notes: "AI notes on DSA covering asymptotic analysis, sorting algorithms, and tree traversal methods." }, 
                                    "oop": { name: "Object Oriented Prog.", price: 199, thumb: "https://i.ytimg.com/vi/yOTU8hcVmmk/maxresdefault.jpg", chapters: ["Classes & Objects", "Inheritance", "Polymorphism"], notes: "AI notes on OOP principles including encapsulation, abstraction, and design patterns." },
                                    "coa": { name: "Computer Organization", price: 199, thumb: "https://i.ytimg.com/vi/DsK35f8wyUw/maxresdefault.jpg", chapters: ["Instruction Sets", "Memory Hierarchy", "Pipelining"], notes: "AI notes on COA detailing processor design, memory management, and I/O systems." },
                                    "la": { 
                                        name: "Linear Algebra", 
                                        price: 0, 
                                        thumb: "https://i.ytimg.com/vi/W4ZlMfTbGrQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD0vFynoIqif6gp_i6eUhMcbfEpqw", 
                                        videoId: 'UL1ItURhK-k',
                                        playlist: [
                                            { id: 'UL1ItURhK-k', title: 'MATRIX - I | Fundamentals of A Matrix | MAKAUT | 3rd Semester' },
                                            { id: 'another_video_id_1', title: 'Lecture 2: Vector Spaces (Sample)' },
                                            { id: 'another_video_id_2', title: 'Lecture 3: Eigenvalues and Eigenvectors (Sample)' },
                                            { id: 'another_video_id_3', title: 'Lecture 4: Determinants (Sample)' }
                                        ],
                                        notes: "AI notes on Linear Algebra explaining vector spaces, matrix operations, and their applications in machine learning." 
                                    }
                                } 
                            },
                            "sem4": { name: "4th Semester", subjects: { "dbms": { name: "Database Management", price: 199, chapters: ["SQL Basics", "Normalization", "Transactions"] }, "os": { name: "Operating Systems", price: 199, chapters: ["Processes & Threads", "Memory Management"] } } },
                            "sem5": { name: "5th Semester", subjects: { "cn": { name: "Computer Networks", price: 199, chapters: ["OSI Model", "TCP/IP", "Routing Algorithms"] }, "se": { name: "Software Engineering", price: 199, chapters: ["SDLC", "Agile Methodologies"] } } },
                            "sem6": { name: "6th Semester", subjects: { "ai": { name: "Artificial Intelligence", price: 249, chapters: ["Search Algorithms", "Knowledge Representation"] }, "cd": { name: "Compiler Design", price: 249, chapters: ["Lexical Analysis", "Syntax Analysis"] } } },
                            "sem7": { name: "7th Semester", subjects: { "ml": { name: "Machine Learning", price: 249, chapters: ["Supervised Learning", "Unsupervised Learning"] }, "iot": { name: "Internet of Things", price: 249, chapters: ["Intro to IoT", "IoT Architecture"] } } },
                            "sem8": { name: "8th Semester", subjects: { "bigdata": { name: "Big Data Analytics", price: 249, chapters: ["Hadoop", "Spark"] }, "cyber": { name: "Cyber Security", price: 249, chapters: ["Cryptography", "Network Security"] } } }
                        } 
                    },
                    "mumbai": { name: "Mumbai University", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsKBqsqoJk8J6vZD6VaW25o24BjTY6u4pV-g&s", semesters: { "sem1": { name: "1st Semester", subjects: { "chemistry": { name: "Eng. Chemistry", price: 199, chapters: ["Polymers", "Thermodynamics"] }, "evs": { name: "Environmental Sci.", price: 0, chapters: ["Ecosystems", "Pollution"] } } } } },
                    "ipu": { name: "IP University (GGSIPU)", thumb: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b8/GGSIU_logo.svg/1200px-GGSIU_logo.svg.png", semesters: { "sem1": { name: "1st Semester", subjects: { "commskills": { name: "Communication Skills", price: 0, chapters: ["Verbal", "Written"] }, "appliedmaths": { name: "Applied Mathematics", price: 189, chapters: ["Matrices", "Diff. Equations"] } } } } },
                    "aktu": { name: "AKTU", thumb: "https://upload.wikimedia.org/wikipedia/en/9/98/Dr._A.P.J._Abdul_Kalam_Technical_University_logo.png", semesters: { "sem1": { name: "1st Semester", subjects: { "cprog": { name: "C Programming", price: 149, chapters: ["Basics", "Pointers"] }, "engmech": { name: "Engineering Mechanics", price: 199, chapters: ["Statics", "Dynamics"] } } } } },
                }
            },
            "skills": {
                name: "Skill Development",
                courses: { "aiml": { name: "AI & Machine Learning",thumb:"https://nietm.in/wp-content/uploads/2022/12/AI3.png", price: 199, chapters: ["Intro to ML", "Regression", "Neural Networks"] }, "datascience": { name: "Data Science",thumb:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdYmoGba7NbOJCPZuW1nCSREfnpXmm9YWk6A&s", price: 199, chapters: ["Data Wrangling", "Visualization", "Statistics"] }, "python": { name: "Python for Beginners",thumb:"https://prod.socialgoodplatform.com/p/ff9e491c-49be-4734-803e-a79e6e83dab1/407c875e-1b8b-11ec-9621-0242ac130003/image.png", price: 0, chapters: ["Basics", "Data Structures", "Functions"] }, "js": { name: "JavaScript Essentials",thumb:"https://i.ytimg.com/vi/o1IaduQICO0/maxresdefault.jpg",price: 0, chapters: ["DOM Manipulation", "ES6 Features", "Async JS"] }, "cloud": { name: "Cloud Computing (AWS)",thumb:"https://res.cloudinary.com/www-awdiz-in/image/upload/v1654681726/aws-training-in-mumbai.webp",price: 189, chapters: ["Intro to Cloud", "EC2", "S3"] }, "webdev": { name: "Full Stack Web Dev",thumb:"https://jaro-website.s3.ap-south-1.amazonaws.com/2024/04/0-cl7fc6pt1MHjIF4K.png",price: 199, chapters: ["HTML & CSS", "JavaScript", "React & Node.js"] },
                }
            }
        },
    };

    function navigateTo(page) {
        sidebarNavItems.forEach(item => item.classList.toggle('active', item.dataset.page === page));
        if (sidebar.classList.contains('open')) sidebar.classList.remove('open');
        
        switch (page) {
            case 'home': renderHomePage(); break;
            case 'certifications': renderCertificationsPage(); break;
            case 'forums': renderForumsPage(); break;
            case 'webinars': renderWebinarsPage(); break;
            case 'success': renderSuccessStoriesPage(); break;
            case 'library': renderLibraryPage(); break;
            case 'blog': renderBlogPage(); break;
            case 'career': renderCareerPage(); break;
            default: renderHomePage();
        }
    }

    function renderHomePage() {
        mainContent.innerHTML = `
            <section class="hero-section">
                <video autoplay loop muted playsinline class="hero-video">
                    <source src="https://cdn.pixabay.com/video/2016/09/21/5364-183788428_tiny.mp4" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
                <div class="hero-content">
                    <h1>Unlock Your Potential. Learn Without Limits.</h1>
                    <p>High-quality education, accessible even on low bandwidth. Join thousands of learners on DigiSpark.</p>
                    <a href="#" class="hero-cta" data-category="skills">Explore Skill Courses</a>
                </div>
            </section>
            <section class="home-section"><h2 class="section-title">Live Classes</h2><div class="grid-container">
                <div class="live-class-card"><span class="live-badge">LIVE</span><h3>Advanced DSA with Python</h3><p>Join Prof. Sharma as he covers graph algorithms.</p><button class="action-btn" style="margin-top: 1rem;">Join Now</button></div>
                <div class="live-class-card"><span class="live-badge">LIVE</span><h3>React Hooks Masterclass</h3><p>A deep dive into useEffect and custom hooks.</p><button class="action-btn" style="margin-top: 1rem;">Join Now</button></div>
                <div class="live-class-card"><h3>Intro to AI (Starts in 2 hours)</h3><p>Get started with the fundamentals of AI.</p></div>
            </div></section>
            <section class="home-section"><h2 class="section-title">University Courses</h2><div class="grid-container" id="uni-courses-container"></div></section>
            <section class="home-section"><h2 class="section-title">Skill Development</h2><div class="grid-container" id="skill-courses-container"></div></section>
            <section class="home-section"><h2 class="section-title">Become an Instructor</h2><div class="instructor-card"><h3>Share Your Knowledge</h3><p>Reach thousands of students across the country. We provide the tools for you to create and sell your courses.</p><button class="action-btn">Start Teaching Today</button></div></section>
            <section class="home-section"><h2 class="section-title">Success Stories</h2><div class="grid-container">
                <div class="testimonial-card"><p>"DigiSpark's low-bandwidth videos were a game-changer. I could finally study from my village."</p><div class="author-info"><img src="https://i.pravatar.cc/150?img=1" alt="Priya"><div class="author-details"><div class="name">Priya S.</div><div class="course">Mumbai University</div></div></div></div>
                <div class="testimonial-card"><p>"The free Python course helped me land my first internship. Incredibly grateful!"</p><div class="author-info"><img src="https://i.pravatar.cc/150?img=2" alt="Rohan"><div class="author-details"><div class="name">Rohan M.</div><div class="course">Software Eng. Intern</div></div></div></div>
            </div></section>
            <section class="home-section">
                <h2 class="section-title">Our Team</h2>
                <div class="team-grid-container">
                    <div class="team-member-card"> <img src="Shivam.jpg" alt="Shivam Chowbey" class="team-member-img"> <h3 class="team-member-name">Shivam Chowbey</h3> <p class="team-member-position">Leader</p> <p class="team-member-role">Role-Business Model</p> </div>
                    <div class="team-member-card"> <img src="Arij.jpg" alt="Arij Kader" class="team-member-img"> <h3 class="team-member-name">Arij Kader</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">Web Developer</p> </div>
                    <div class="team-member-card"> <img src="Taniya.jpg" alt="Taniya Singh" class="team-member-img"> <h3 class="team-member-name">Taniya Singh</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">Web Developer</p> </div>
                    <div class="team-member-card"> <img src="Yazdan.jpg" alt="Yazdan Ahmed" class="team-member-img"> <h3 class="team-member-name">Yazdan Ahmed</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">PPT-pitch</p> </div>
                    <div class="team-member-card"> <img src="Aayush.jpg" alt="Aayush Malviya" class="team-member-img"> <h3 class="team-member-name">Aayush Malviya</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">Business Model</p> </div>
                    <div class="team-member-card"> <img src="Jyoti.jpg" alt="Jyoti Kumari" class="team-member-img"> <h3 class="team-member-name">Jyoti Kumari</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">PPT Business Model</p> </div>
                </div>
            </section>
        `;
        populateCourses('university', 'uni-courses-container', 4);
        populateCourses('skills', 'skill-courses-container', 4);
        mainContent.querySelector('.hero-cta').addEventListener('click', e => { e.preventDefault(); renderCourseListPage('skills'); });
        mainContent.querySelectorAll('.grid-item').forEach(item => item.addEventListener('click', () => handleCourseClick(item.dataset)));
    }

    function populateCourses(categoryKey, containerId, limit = -1) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const courses = database.categories[categoryKey].courses;
        let courseKeys = Object.keys(courses);
        if(limit > 0) courseKeys = courseKeys.slice(0, limit);
        
        container.innerHTML = courseKeys.map(key => {
            const course = courses[key];
            const isFree = course.price === 0 || (course.semesters && Object.values(course.semesters)[0].subjects[Object.keys(Object.values(course.semesters)[0].subjects)[0]].price === 0);
            return `<div class="grid-item" data-category="${categoryKey}" data-course="${key}"><img src="${course.thumb || `https://via.placeholder.com/300x160.png/1e1e1e/ffffff?text=${course.name}`}" alt="${course.name}" class="item-thumbnail"><div class="item-content"><h3>${course.name}</h3><div class="item-footer"><span class="price ${isFree ? 'free' : ''}">${isFree ? 'Free' : `Starts at ₹149`}</span><button class="action-btn ${isFree ? 'free' : ''}">View</button></div></div></div>`;
        }).join('');
    }

    function handleCourseClick(dataset) {
        const { category, course } = dataset;
        const courseData = database.categories[category].courses[course];

        if (category === 'university' && courseData.semesters) {
            renderSemesters(courseData);
        } else {
            renderCourseListPage(category);
        }
    }
    
    function renderCourseListPage(categoryKey){
        const category = database.categories[categoryKey];
        mainContent.innerHTML = `<h1 class="page-title">${category.name}</h1><div class="grid-container" id="full-course-list"></div>`;
        populateCourses(categoryKey, 'full-course-list');
        mainContent.querySelectorAll('.grid-item').forEach(item => item.addEventListener('click', e => alert(`Navigating to ${e.currentTarget.querySelector('h3').textContent}. \n(Further pages are not built in this demo to keep it concise).`)));
    }

    function renderSemesters(courseData) {
        mainContent.innerHTML = `
            <h1 class="page-title">${courseData.name}</h1>
            <h2 class="section-title">Select Semester</h2>
            <div class="grid-container">
                ${Object.keys(courseData.semesters).map(semKey => `
                    <div class="grid-item" data-semester-key="${semKey}">
                        <div class="item-content" style="text-align: center; justify-content: center;">
                            <h3>${courseData.semesters[semKey].name}</h3>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        mainContent.querySelectorAll('.grid-item[data-semester-key]').forEach(item => {
            item.addEventListener('click', () => {
                const semesterKey = item.dataset.semesterKey;
                renderSubjects(courseData, semesterKey);
            });
        });
    }

    function renderSubjects(courseData, semesterKey) {
        const semester = courseData.semesters[semesterKey];
        mainContent.innerHTML = `
            <h1 class="page-title">${semester.name}</h1>
            <h2 class="section-title">Select Subject</h2>
            <div class="grid-container">
                ${Object.keys(semester.subjects).map(subKey => {
                    const subject = semester.subjects[subKey];
                    const isFree = subject.price === 0;
                    return `
                        <div class="grid-item" data-subject-key="${subKey}">
                            ${subject.thumb ? `<img src="${subject.thumb}" alt="${subject.name}" class="item-thumbnail">` : ''}
                            <div class="item-content">
                                <h3>${subject.name}</h3>
                                <div class="item-footer">
                                    <span class="price ${isFree ? 'free' : ''}">${isFree ? 'Free' : `₹${subject.price}`}</span>
                                    <button class="action-btn">View Playlist</button>
                                </div>
                            </div>
                        </div>`;
                }).join('')}
            </div>
        `;

        mainContent.querySelectorAll('.grid-item[data-subject-key]').forEach(item => {
            item.addEventListener('click', () => {
                const subjectKey = item.dataset.subjectKey;
                renderPlaylist(semester.subjects[subjectKey]);
            });
        });
    }

    function renderPlaylist(subject) {
        const videoPlayerHTML = subject.videoId ? `
            <div class="video-player-container">
                 <iframe id="youtube-player" width="100%" height="450" src="https://www.youtube.com/embed/${subject.videoId}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
            </div>
        ` : '';
    
        const playlistHTML = subject.playlist ? `
            <div class="playlist-container">
                <h2 class="section-title">Course Playlist</h2>
                <ul class="playlist">
                    ${subject.playlist.map((video, index) => `
                        <li class="playlist-item ${index === 0 ? 'active' : ''}" data-video-id="${video.id}">
                            <i class="fas fa-play-circle"></i>
                            <span>${video.title}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        ` : `
            <div class="playlist-container">
                <h2 class="section-title">Course Playlist</h2>
                <p>No videos available for this subject yet.</p>
            </div>
        `;
    
        mainContent.innerHTML = `
            <h1 class="page-title">${subject.name}</h1>
            ${videoPlayerHTML}
            ${playlistHTML}
            
            <div class="ai-notes-container">
                 <div class="notes-lock-overlay">
                    <h4>Access AI Generated Summary</h4>
                    <button class="unlock-notes-btn" id="unlock-btn">
                        <i class="fas fa-coins"></i>
                        <span>Unlock for 10 Tokens</span>
                    </button>
                </div>
                <div class="ai-notes-content locked">
                    <h3><i class="fas fa-robot"></i> AI Generated Notes</h3>
                    <p>${subject.notes || "No AI notes available for this subject."}</p>
                    <p><strong>Disclaimer:</strong> These notes are generated by an AI and should be used for reference purposes only. Always consult your primary course material.</p>
                </div>
            </div>
        `;
        
        document.getElementById('unlock-btn').addEventListener('click', (e) => {
            alert("10 tokens have been deducted from your account!"); 
            document.querySelector('.notes-lock-overlay').classList.add('hidden');
            document.querySelector('.ai-notes-content').classList.remove('locked');
        });
    
        const playlistItems = document.querySelectorAll('.playlist-item');
        const player = document.getElementById('youtube-player');
        
        playlistItems.forEach(item => {
            item.addEventListener('click', () => {
                playlistItems.forEach(pi => pi.classList.remove('active'));
                item.classList.add('active');
                const videoId = item.dataset.videoId;
                if (player) {
                    player.src = `https://www.youtube.com/embed/${videoId}`;
                }
            });
        });
    }

    function renderCertificationsPage() { mainContent.innerHTML = `<h1 class="page-title">DigiSpark Certifications</h1><div class="grid-container"> <div class="certification-card"><div class="cert-provider">DigiSpark Certified</div><div class="cert-content"><h3>Full Stack Developer</h3><p>Master front-end and back-end technologies including React, Node.js, and databases.</p><button class="action-btn">View Details</button></div></div> <div class="certification-card"><div class="cert-provider">DigiSpark Certified</div><div class="cert-content"><h3>Data Science Professional</h3><p>Learn Python, data analysis, machine learning, and visualization to solve complex problems.</p><button class="action-btn">View Details</button></div></div> <div class="certification-card"><div class="cert-provider">DigiSpark Certified</div><div class="cert-content"><h3>Cloud Practitioner (AWS)</h3><p>Gain foundational knowledge of AWS cloud services, architecture, and security best practices.</p><button class="action-btn">View Details</button></div></div> </div>`; }
    function renderForumsPage() { mainContent.innerHTML = `<h1 class="page-title">Discussion Forums</h1> <div class="forum-topic"><div class="forum-topic-icon"><i class="fas fa-code"></i></div><div class="forum-topic-info"><h3>[Python] Doubts on recursion</h3><p>Started by Anjali, 2 hours ago</p></div><div class="forum-topic-meta"><strong>12</strong><p>Replies</p></div></div> <div class="forum-topic"><div class="forum-topic-icon"><i class="fas fa-database"></i></div><div class="forum-topic-info"><h3>Placement Preparation - DSA Sheet</h3><p>Started by Vikram, 1 day ago</p></div><div class="forum-topic-meta"><strong>45</strong><p>Replies</p></div></div> <div class="forum-topic"><div class="forum-topic-icon"><i class="fas fa-cloud"></i></div><div class="forum-topic-info"><h3>Which AWS service is best for hosting a small project?</h3><p>Started by Priya, 5 days ago</p></div><div class="forum-topic-meta"><strong>8</strong><p>Replies</p></div></div> `; }
    function renderWebinarsPage() { mainContent.innerHTML = `<h1 class="page-title">Expert Sessions & Webinars</h1><div class="grid-container"> <div class="webinar-card"><h3>Live Session: Cracking FAANG Interviews</h3><p>with Mr. Rajan Verma, SDE @ Google</p><p style="color: #aaa; margin: 1rem 0;">Upcoming: 25th Sept, 7 PM</p><button class="action-btn">Register Free</button></div> <div class="webinar-card"><h3>AMA on a Career in AI/ML</h3><p>with Dr. S. Chatterjee, AI Researcher</p><p style="color: #aaa; margin: 1rem 0;">Upcoming: 2nd Oct, 6 PM</p><button class="action-btn">Register Free</button></div> <div class="webinar-card"><h3>Past Session: Intro to Blockchain</h3><p>with Ms. Aisha Khan, Web3 Developer</p><p style="color: #aaa; margin: 1rem 0;">Recorded</p><button class="action-btn">Watch Now</button></div> </div>`; }
    function renderSuccessStoriesPage() { mainContent.innerHTML = `<h1 class="page-title">Learner Success Stories</h1><div class="grid-container"> <div class="story-card"><img src="https://i.pravatar.cc/150?img=3" alt="Avatar"><h3>Aman Gupta</h3><p style="color:var(--secondary-color); font-weight:600;">Placed at TCS</p><p style="font-style:italic; color:#aaa;">"The structured university curriculum on DigiSpark helped me stay ahead of my peers and clear the technical rounds with confidence."</p></div> <div class="story-card"><img src="https://i.pravatar.cc/150?img=4" alt="Avatar"><h3>Sneha Reddy</h3><p style="color:var(--secondary-color); font-weight:600;">Intern at a Startup</p><p style="font-style:italic; color:#aaa;">"I learned JavaScript from scratch using the free course. The projects were very practical and helped me build a strong portfolio."</p></div> <div class="story-card"><img src="https://i.pravatar.cc/150?img=5" alt="Avatar"><h3>Karan Desai</h3><p style="color:var(--secondary-color); font-weight:600;">Freelance Developer</p><p style="font-style:italic; color:#aaa;">"The Full Stack course gave me the skills to start my own freelance journey. The low-bandwidth feature was a lifesaver!"</p></div> </div>`; }
    function renderLibraryPage() { mainContent.innerHTML = `<h1 class="page-title">Resource Library</h1> <div class="resource-item"><div class="resource-icon"><i class="fas fa-file-pdf"></i></div><div class="resource-info"><h3>Data Structures & Algorithms Notes (PDF)</h3><p>A comprehensive guide covering all major topics.</p></div><button class="action-btn">Download</button></div> <div class="resource-item"><div class="resource-icon"><i class="fas fa-video"></i></div><div class="resource-info"><h3>10-Hour Python Masterclass Recording</h3><p>Complete video lecture for beginners.</p></div><button class="action-btn">Watch</button></div> <div class="resource-item"><div class="resource-icon"><i class="fas fa-lightbulb"></i></div><div class="resource-info"><h3>50 Common Interview Questions</h3><p>A curated list of frequently asked technical questions.</p></div><button class="action-btn">Download</button></div> `; }
    function renderBlogPage() { mainContent.innerHTML = `<h1 class="page-title">Blog & Industry Updates</h1> <div class="blog-post-preview"><div class="blog-info"><h3>How Low-Bandwidth Learning is Changing Education in Rural India</h3><p>By Team DigiSpark | Published on 1st Sept 2025</p></div><button class="action-btn">Read More</button></div> <div class="blog-post-preview"><div class="blog-info"><h3>Top 5 In-Demand Tech Skills for 2026</h3><p>By Industry Experts | Published on 28th Aug 2025</p></div><button class="action-btn">Read More</button></div> `; }
    function renderCareerPage() { mainContent.innerHTML = `<h1 class="page-title">Career Guidance</h1><div class="grid-container"> <div class="career-card"><i class="fas fa-file-alt"></i><h3>Resume Builder</h3><p>Create a professional resume that stands out to recruiters.</p><button class="action-btn">Get Started</button></div> <div class="career-card"><i class="fas fa-user-tie"></i><h3>Mock Interviews</h3><p>Practice with our AI-powered interview tool and get instant feedback.</p><button class="action-btn">Start Practice</button></div> <div class="career-card"><i class="fas fa-briefcase"></i><h3>Job Board</h3><p>Find exclusive job and internship openings from our partner companies.</p><button class="action-btn">View Openings</button></div> </div>`; }

    sidebarNavItems.forEach(item => {
        if (item.id !== 'buy-tokens-nav-btn') {
            item.addEventListener('click', e => { e.preventDefault(); navigateTo(item.dataset.page); });
        }
    });
    logo.addEventListener('click', () => navigateTo('home'));
    menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    
    const tokenModal = document.getElementById('token-modal');
    const buyTokensNavBtn = document.getElementById('buy-tokens-nav-btn');
    const closeModalBtn = document.querySelector('.close-modal');
    buyTokensNavBtn.addEventListener('click', e => { e.preventDefault(); tokenModal.classList.add('open'); });
    closeModalBtn.addEventListener('click', () => tokenModal.classList.remove('open'));
    tokenModal.addEventListener('click', e => { if (e.target === tokenModal) tokenModal.classList.remove('open'); });
    
    const chatbotIcon = document.querySelector('.chatbot-icon');
    const chatbotWindow = document.querySelector('.chatbot-window');
    const closeChat = document.querySelector('.close-chat');
    chatbotIcon.addEventListener('click', () => chatbotWindow.classList.toggle('open'));
    if (closeChat) closeChat.addEventListener('click', () => chatbotWindow.classList.remove('open'));

    navigateTo('home');
});