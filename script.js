document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksList = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinksList) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksList.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinksList.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when a link is clicked
        navLinksList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinksList.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
            });
        });
    }

    // PWA Service Worker Registration
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js')
                .then(reg => console.log('Service Worker Registered!', reg))
                .catch(err => console.log('Service Worker registration failed: ', err));
        });
    }

    // Stats counter animation
    const stats = document.querySelectorAll('.stat-number');
    const speed = 200;

    const animateStats = () => {
        stats.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger animation when element is in view
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // Theme Toggle Logic
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        const themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle';
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        navLinks.appendChild(themeToggle);

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'light') {
                document.documentElement.setAttribute('data-theme', 'dark');
                themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
            }
        });
    }

    // Chatbot Logic
    const chatbotHTML = `
        <div class="chatbot-container">
            <div class="chatbot-toggle" id="chatToggle">
                <i class="fa-solid fa-comments"></i>
            </div>
            <div class="chatbot-window" id="chatWindow">
                <div class="chatbot-header">
                    <span>OMNIX Support</span>
                    <i class="fa-solid fa-xmark" style="cursor:pointer" id="closeChat"></i>
                </div>
                <div class="chatbot-messages" id="chatMsgs">
                    <div class="bot-msg">Hello! I'm OMNIX AI. How can I help you today?</div>
                </div>
                <div class="typing-indicator" id="typingIndicator">
                    <span></span><span></span><span></span> AI is thinking
                </div>
                <div class="chatbot-options">
                    <button class="chat-opt" data-q="how-to-donate">How to donate?</button>
                    <button class="chat-opt" data-q="find-blood">Find blood banks?</button>
                    <button class="chat-opt" data-q="emergency">Emergency help?</button>
                    <button class="chat-opt" data-q="verify-aadhaar">Aadhaar verify?</button>
                </div>
                <div class="chatbot-input-area">
                    <input type="text" id="chatInput" placeholder="Type your question...">
                    <button class="chatbot-send" id="sendChat"><i class="fa-solid fa-paper-plane"></i></button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const closeChat = document.getElementById('closeChat');
    const chatMsgs = document.getElementById('chatMsgs');
    const chatOpts = document.querySelectorAll('.chat-opt');
    const chatInput = document.getElementById('chatInput');
    const sendChat = document.getElementById('sendChat');
    const typingIndicator = document.getElementById('typingIndicator');

    if (chatToggle) {
        chatToggle.addEventListener('click', () => chatWindow.classList.toggle('active'));
    }
    if (closeChat) {
        closeChat.addEventListener('click', () => chatWindow.classList.remove('active'));
    }

    // Advanced Chatbot Knowledge & Memory
    let conversationHistory = [];
    const knowledgeBase = {
        'donate': 'To donate, go to the "Register as Donor" page. You must be 18+, weigh 50kg+, and be in good health. Your donation can save up to 3 lives!',
        'blood': 'We track all blood groups (A+, A-, B+, B-, O+, O-, AB+, AB-). You can find live availability in the "Blood Bank Locator".',
        'emergency': 'For immediate help, use the "Post Emergency Request" button in the footer. This alerts all local donors instantly.',
        'aadhaar': 'Aadhaar verification is mandatory for trust. You can link your ID in the "Verify Aadhaar" menu using e-KYC.',
        'login': 'Login to access your personal dashboard, view your donation history, and see how many lives you have saved.',
        'team': 'The OMNIX team consists of Vinay (Lead), Vivek (Full Stack), and Nitin (UI/UX). We are dedicated to saving lives through technology.',
        'who': 'I am OMNIX Guardian AI, a self-learning assistant designed to help you navigate this OMNIX DONATION NETWORK.',
        'hello': 'Hello! I am OMNIX Guardian AI. How can I assist you in saving lives today?',
        'thanks': 'You are welcome! Every contribution counts in our mission to save lives.',
        'features': 'Our main features include: Donor Registration, Blood Bank Locator (GPS), Emergency Alerts, and Request Management.',
        'contact': 'You can reach OMNIX via the Contact page or directly call our team leads listed in the contact section.'
    };

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = sender === 'bot' ? 'bot-msg' : 'user-msg';
        msgDiv.innerHTML = text; // Use innerHTML for better formatting
        chatMsgs.appendChild(msgDiv);
        chatMsgs.scrollTop = chatMsgs.scrollHeight;
        
        // Save to memory
        conversationHistory.push({ role: sender, text: text });
    }

    async function getAIResponse(userText) {
        const input = userText.toLowerCase();
        typingIndicator.style.display = 'block';
        typingIndicator.innerHTML = 'OMNIX AI is thinking...';
        
        // Simulate deeper processing
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        typingIndicator.style.display = 'none';
        let response = "";

        // Contextual Logic (Memory)
        if (conversationHistory.length > 2 && input.includes('more')) {
            const lastTopic = conversationHistory[conversationHistory.length - 2].text.toLowerCase();
            if (lastTopic.includes('donate')) response = "Beyond registration, you should ensure you eat a light meal and drink plenty of water before arriving at the donation center.";
            else if (lastTopic.includes('blood')) response = "Our GPS locator shows real-time availability of rare groups like O-negative and AB-negative specifically.";
        }

        // Knowledge Matching
        if (!response) {
            for (let key in knowledgeBase) {
                if (input.includes(key)) {
                    response = knowledgeBase[key];
                    break;
                }
            }
        }

        // Fallback Logic (Self-dependable simulation)
        if (!response) {
            const fallbacks = [
                "That's an interesting question. While I'm still learning, I can tell you that our goal is to connect donors like you with patients in need. Would you like to know about the registration process?",
                "I'm not sure about that specific detail, but you can find more information on our 'About' page. Shall I guide you there?",
                "To better assist you, could you please specify if you're asking about donation, emergency requests, or team OMNIX?"
            ];
            response = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        }

        addMessage(response, 'bot');
    }

    sendChat.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            chatInput.value = '';
            getAIResponse(text);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChat.click();
    });

    chatOpts.forEach(opt => {
        opt.addEventListener('click', () => {
            const text = opt.innerText;
            addMessage(text, 'user');
            getAIResponse(text);
        });
    });

    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

