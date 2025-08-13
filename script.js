        // ===== ANALOG CLOCK =====
        function updateAnalogClock() {
            const now = new Date();
            const options = { 
                timeZone: 'Asia/Kolkata',
                hour12: true,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            };
            
            // Get Indian time
            const indianTime = now.toLocaleTimeString('en-IN', options);
            document.getElementById('digitalTime').textContent = indianTime.replace('AM', 'am').replace('PM', 'pm');
            
            // Calculate angles
            const seconds = now.getSeconds();
            const minutes = now.getMinutes();
            const hours = now.getHours() % 12;
            
            const secondAngle = seconds * 6; // 360/60 = 6° per second
            const minuteAngle = minutes * 6 + seconds * 0.1; // 6° per minute + 0.1° per second
            const hourAngle = hours * 30 + minutes * 0.5; // 30° per hour + 0.5° per minute
            
            // Apply rotations
            document.getElementById('secondHand').style.transform = `translateX(-50%) rotate(${secondAngle}deg)`;
            document.getElementById('minuteHand').style.transform = `translateX(-50%) rotate(${minuteAngle}deg)`;
            document.getElementById('hourHand').style.transform = `translateX(-50%) rotate(${hourAngle}deg)`;
        }

        // Create clock marks
        function createClockMarks() {
            const marksContainer = document.getElementById('clockMarks');
            for (let i = 0; i < 12; i++) {
                const mark = document.createElement('div');
                mark.className = 'mark';
                mark.style.transform = `translateX(-50%) rotate(${i * 30}deg)`;
                mark.style.top = i % 3 === 0 ? '10%' : '8%';
                mark.style.height = i % 3 === 0 ? '10px' : '8px';
                mark.style.background = i % 3 === 0 ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.5)';
                marksContainer.appendChild(mark);
            }
        }

        // Initialize clock
        createClockMarks();
        setInterval(updateAnalogClock, 1000);
        updateAnalogClock();

        // ===== COUNTDOWN TIMER =====
        document.addEventListener('DOMContentLoaded', () => {
            const timerDisplay = document.getElementById('timer');
            const secondsInput = document.getElementById('secondsInput');
            const startBtn = document.getElementById('startBtn');
            const pauseBtn = document.getElementById('pauseBtn');
            const resumeBtn = document.getElementById('resumeBtn');
            const resetBtn = document.getElementById('resetBtn');
            const message = document.getElementById('message');
            const analogClock = document.getElementById('analogClock');
            
            let countdown;
            let totalSeconds = 0;
            let isPaused = false;
            let remainingSeconds = 0;
            
            function formatTime(seconds) {
                const mins = Math.floor(seconds / 60);
                const secs = seconds % 60;
                return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            }
            
            function updateDisplay(seconds) {
                timerDisplay.textContent = formatTime(seconds);
                
                // Reset classes first
                timerDisplay.className = 'timer';
                
                if (seconds > 10) {
                    timerDisplay.classList.add('gradient-text');
                } else if (seconds > 0) {
                    timerDisplay.classList.add('warning', 'pulse');
                } else {
                    timerDisplay.classList.add('gradient-text');
                }
            }
            
            function startCountdown() {
                const seconds = parseInt(secondsInput.value);
                
                if (isNaN(seconds) || seconds <= 0) {
                    showMessage("Please enter a valid time", "error");
                    gsap.to(secondsInput, {
                        x: [-5, 5, -5, 5, 0],
                        duration: 0.4,
                        ease: "power1.out"
                    });
                    return;
                }
                
                totalSeconds = seconds;
                remainingSeconds = seconds;
                updateDisplay(remainingSeconds);
                
                startBtn.disabled = true;
                pauseBtn.disabled = false;
                resetBtn.disabled = false;
                secondsInput.disabled = true;
                
                clearInterval(countdown);
                
                // Button animation
                gsap.to(startBtn, {
                    scale: 0.95,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    ease: "power1.out"
                });
                
                countdown = setInterval(() => {
                    if (!isPaused) {
                        remainingSeconds--;
                        updateDisplay(remainingSeconds);
                        
                        if (remainingSeconds <= 0) {
                            clearInterval(countdown);
                            timerDisplay.classList.add('shake');
                            showMessage("Time's up!", "success");
                            startBtn.disabled = false;
                            pauseBtn.disabled = true;
                            resumeBtn.disabled = true;
                            resetBtn.disabled = true;
                            secondsInput.disabled = false;
                            
                            // Celebration animation
                            gsap.to(timerDisplay, {
                                scale: 1.2,
                                duration: 0.2,
                                yoyo: true,
                                repeat: 5,
                                ease: "power1.inOut"
                            });
                        }
                    }
                }, 1000);
                
                showMessage("Timer started", "info");
            }
            
            function pauseCountdown() {
                isPaused = true;
                pauseBtn.disabled = true;
                resumeBtn.disabled = false;
                showMessage("Timer paused", "warning");
                
                // Button animation
                gsap.to(pauseBtn, {
                    scale: 0.95,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    ease: "power1.out"
                });
            }
            
            function resumeCountdown() {
                isPaused = false;
                pauseBtn.disabled = false;
                resumeBtn.disabled = true;
                showMessage("Timer resumed", "info");
                
                // Button animation
                gsap.to(resumeBtn, {
                    scale: 0.95,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    ease: "power1.out"
                });
            }
            
            function resetCountdown() {
                clearInterval(countdown);
                isPaused = false;
                remainingSeconds = totalSeconds;
                updateDisplay(remainingSeconds);
                
                startBtn.disabled = false;
                pauseBtn.disabled = true;
                resumeBtn.disabled = true;
                resetBtn.disabled = true;
                secondsInput.disabled = false;
                
                timerDisplay.className = 'timer gradient-text';
                timerDisplay.classList.remove('pulse', 'shake');
                
                showMessage("Timer reset", "info");
                
                // Button animation
                gsap.to(resetBtn, {
                    scale: 0.95,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    ease: "power1.out"
                });
            }
            
            function showMessage(text, type) {
                message.textContent = text;
                
                switch(type) {
                    case "error":
                        message.style.color = "#ff4d4d";
                        break;
                    case "success":
                        message.style.color = "#4ade80";
                        break;
                    case "warning":
                        message.style.color = "#fbbf24";
                        break;
                    default:
                        message.style.color = "rgba(255, 255, 255, 0.6)";
                }
                
                // Message animation
                gsap.fromTo(message, 
                    {opacity: 0, y: 10},
                    {opacity: 1, y: 0, duration: 0.3, ease: "back.out"}
                );
            }
            
            // Event listeners
            startBtn.addEventListener('click', startCountdown);
            pauseBtn.addEventListener('click', pauseCountdown);
            resumeBtn.addEventListener('click', resumeCountdown);
            resetBtn.addEventListener('click', resetCountdown);
            
            secondsInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    startCountdown();
                }
            });

            // ===== QUOTE GENERATOR =====
            const quotes = [
                {
                    text: "The only way to do great work is to love what you do.",
                    author: "Steve Jobs"
                },
                {
                    text: "Life is what happens when you're busy making other plans.",
                    author: "John Lennon"
                },
                {
                    text: "The future belongs to those who believe in the beauty of their dreams.",
                    author: "Eleanor Roosevelt"
                },
                {
                    text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
                    author: "Winston Churchill"
                },
                {
                    text: "In the middle of every difficulty lies opportunity.",
                    author: "Albert Einstein"
                },
                {
                    text: "The only limit to our realization of tomorrow will be our doubts of today.",
                    author: "Franklin D. Roosevelt"
                },
                {
                    text: "Do not watch the clock. Do what it does. Keep going.",
                    author: "Sam Levenson"
                },
                {
                    text: "You miss 100% of the shots you don't take.",
                    author: "Wayne Gretzky"
                },
                {
                    text: "The best way to predict the future is to invent it.",
                    author: "Alan Kay"
                },
                {
                    text: "Believe you can and you're halfway there.",
                    author: "Theodore Roosevelt"
                },
                {
                    text: "It always seems impossible until it's done.",
                    author: "Nelson Mandela"
                },
                {
                    text: "Don't count the days, make the days count.",
                    author: "Muhammad Ali"
                },
                {
                    text: "The secret of getting ahead is getting started.",
                    author: "Mark Twain"
                },
                {
                    text: "You are never too old to set another goal or to dream a new dream.",
                    author: "C.S. Lewis"
                },
                {
                    text: "Act as if what you do makes a difference. It does.",
                    author: "William James"
                }
            ];

            const quoteText = document.getElementById('quoteText');
            const quoteAuthor = document.getElementById('quoteAuthor');
            const newQuoteBtn = document.getElementById('newQuoteBtn');
            const toggleBtn = document.getElementById('toggleBtn');
            const timerSection = document.getElementById('timerSection');
            const quoteSection = document.getElementById('quoteSection');

            function getRandomQuote() {
                const randomIndex = Math.floor(Math.random() * quotes.length);
                return quotes[randomIndex];
            }

            function displayNewQuote() {
                // Fade out current quote
                gsap.to([quoteText, quoteAuthor], {
                    opacity: 0,
                    y: -20,
                    duration: 0.3,
                    ease: "power1.in",
                    onComplete: () => {
                        const quote = getRandomQuote();
                        quoteText.textContent = quote.text;
                        quoteAuthor.textContent = `— ${quote.author}`;
                        
                        // Fade in new quote with animation
                        gsap.fromTo([quoteText, quoteAuthor], 
                            {opacity: 0, y: 30},
                            {
                                opacity: 1, 
                                y: 0, 
                                duration: 0.6, 
                                ease: "back.out",
                                stagger: 0.1
                            }
                        );
                    }
                });
                
                // Button animation
                gsap.to(newQuoteBtn, {
                    scale: 0.95,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    ease: "power1.out"
                });
            }

            function toggleSections() {
                if (toggleBtn.textContent === 'Show Timer') {
                    // Show timer section
                    quoteSection.classList.remove('active');
                    setTimeout(() => {
                        timerSection.classList.add('active');
                        analogClock.classList.remove('hidden');
                    }, 300);
                    
                    toggleBtn.textContent = 'Show Quotes';
                    
                    // Animate timer elements
                    gsap.from("#timerSection h1", {y: -30, opacity: 0, duration: 0.4, ease: "back.out"});
                    gsap.from("#timerSection .subtitle", {y: -20, opacity: 0, duration: 0.3, ease: "back.out", delay: 0.1});
                    gsap.from("#timerSection .input-group", {y: 20, opacity: 0, duration: 0.3, ease: "back.out", delay: 0.2});
                    gsap.from("#timer", {scale: 0.8, opacity: 0, duration: 0.4, ease: "elastic.out(1, 0.5)", delay: 0.3});
                    gsap.from("#timerSection .controls", {y: 20, opacity: 0, duration: 0.3, ease: "back.out", delay: 0.4});
                } else {
                    // Show quote section
                    timerSection.classList.remove('active');
                    analogClock.classList.add('hidden');
                    setTimeout(() => {
                        quoteSection.classList.add('active');
                    }, 300);
                    
                    toggleBtn.textContent = 'Show Timer';
                    
                    // Animate quote elements
                    gsap.from("#quoteText", {y: -30, opacity: 0, duration: 0.5, ease: "back.out"});
                    gsap.from("#quoteAuthor", {y: -20, opacity: 0, duration: 0.4, ease: "elastic.out(1, 0.5)", delay: 0.1});
                    gsap.from("#newQuoteBtn", {y: 20, opacity: 0, duration: 0.3, ease: "back.out", delay: 0.2});
                }
                
                // Button animation
                gsap.to(toggleBtn, {
                    scale: 0.95,
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    ease: "power1.out"
                });
            }

            // Initialize with first quote
            displayNewQuote();
            
            // Set initial state
            quoteSection.classList.add('active');
            timerSection.classList.remove('active');
            analogClock.classList.add('hidden');
            toggleBtn.textContent = 'Show Timer';
            
            // Add hover effects to all buttons
            document.querySelectorAll('button').forEach(btn => {
                btn.addEventListener('mouseenter', () => {
                    gsap.to(btn, {
                        scale: 1.05,
                        duration: 0.2,
                        ease: "power1.out"
                    });
                });
                
                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, {
                        scale: 1,
                        duration: 0.2,
                        ease: "power1.out"
                    });
                });
            });

            // Toggle button event listener
            toggleBtn.addEventListener('click', toggleSections);
            newQuoteBtn.addEventListener('click', displayNewQuote);
        });