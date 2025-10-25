// Portfolio Website JavaScript
// AI-inspired interactive features and animations

class PortfolioApp {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'en';
        this.translations = this.getTranslations();
        this.init();
        this.setupEventListeners();
        this.initAnimations();
        this.initNeuralNetwork();
        this.initParticlesParallax();
        this.initTypingAnimation();
        this.initScrollAnimations();
        this.initThemeToggle();
        this.initLanguageToggle();
        this.initAIChat();
        this.initScrollProgress();
        this.initDownloadCV();
        this.initLoadingScreen();
        this.initPerformanceOptimizations();
        this.initContactForm();
        this.applyLanguage(this.currentLanguage);
    }

    init() {
        // Initialize GSAP ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);
        
        // Set initial theme
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        // Update theme toggle icon
        this.updateThemeIcon();
    }

    getTranslations() {
        return {
            en: {
                nav: {
                    home: 'Home',
                    about: 'About',
                    experience: 'Experience',
                    skills: 'Skills',
                    projects: 'Projects',
                    aiShowcase: 'AI Showcase',
                    contact: 'Contact'
                },
                hero: {
                    title: 'HAFIZ HASEEB AHMED',
                    subtitle: 'AI Engineer',
                    description: 'Full-Stack Developer with 5+ years of experience building AI-powered applications at OpenAI, Apple, Mistral AI, and Amazon',
                    viewExperience: 'View Experience',
                    getInTouch: 'Get In Touch'
                },
                about: {
                    title: 'About Me',
                    aiDeveloper: 'AI-First Developer',
                    aiDescription: 'A full-stack developer with more than five years of experience developing robust applications for high-volume businesses in an agile environment. A problem-solving team player with a can-do attitude and phenomenal communication skills.',
                    globalExpert: 'Global Remote Expert',
                    globalDescription: 'I have been working as a remote independent contractor with companies all over the globe, leading teams and delivering cutting-edge AI solutions that push the boundaries of what\'s possible.',
                    innovation: 'Innovation Driver',
                    innovationDescription: 'Passionate about leveraging AI and machine learning to solve complex problems, with deep expertise in LLM training, prompt engineering, and building scalable web applications.',
                    yearsExperience: 'Years Experience',
                    projectsDeployed: 'Projects Deployed',
                    majorCompanies: 'Major Tech Companies',
                    remoteSuccess: 'Remote Success'
                },
                experience: {
                    title: 'Professional Experience',
                    extendedTitle: 'Extended Experience & Impact',
                    extendedSummary: 'Explore more roles: Skill Evokers, Boxeyi, Freelance'
                },
                skills: {
                    title: 'Technical Skills',
                    languages: 'Languages',
                    frameworks: 'Frameworks & Libraries',
                    databases: 'Databases & Cloud',
                    aiTools: 'AI & LLM Tools'
                },
                projects: {
                    title: 'Notable Projects'
                },
                aiShowcase: {
                    title: 'AI Assistant Analysis',
                    analyzing: 'Analyzing Profile...',
                    analysisComplete: 'Profile Analysis Complete:',
                    keyStrengths: 'Key Strengths Identified:',
                    recommendation: 'Recommendation:',
                    askPlaceholder: 'Ask about Haseeb\'s experience...'
                },
                contact: {
                    title: 'Get In Touch',
                    email: 'Email',
                    phone: 'Phone',
                    location: 'Location',
                    yourName: 'Your Name',
                    yourEmail: 'Your Email',
                    subject: 'Subject',
                    message: 'Your Message',
                    sendMessage: 'Send Message'
                }
            },
            ar: {
                nav: {
                    home: 'الرئيسية',
                    about: 'نبذة',
                    experience: 'الخبرة',
                    skills: 'المهارات',
                    projects: 'المشاريع',
                    aiShowcase: 'عرض الذكاء الاصطناعي',
                    contact: 'اتصل'
                },
                hero: {
                    title: 'حافظ حسيب أحمد',
                    subtitle: 'مهندس ذكاء اصطناعي',
                    description: 'مطور Full-Stack مع أكثر من 5 سنوات من الخبرة في بناء تطبيقات مدعومة بالذكاء الاصطناعي في OpenAI و Apple و Mistral AI و Amazon',
                    viewExperience: 'عرض الخبرة',
                    getInTouch: 'تواصل معي'
                },
                about: {
                    title: 'نبذة عني',
                    aiDeveloper: 'مطور متخصص في الذكاء الاصطناعي',
                    aiDescription: 'مطور Full-Stack مع أكثر من خمس سنوات من الخبرة في تطوير تطبيقات قوية للشركات عالية الحجم في بيئة Agile. لاعب فريق يحل المشاكل مع موقف إيجابي ومهارات تواصل استثنائية.',
                    globalExpert: 'خبير العمل عن بُعد عالمي',
                    globalDescription: 'أعمل كمقاول مستقل عن بُعد مع شركات من جميع أنحاء العالم، أقود الفرق وأقدم حلول الذكاء الاصطناعي المتطورة التي تدفع حدود الإمكانيات.',
                    innovation: 'محفز الابتكار',
                    innovationDescription: 'شغوف بالاستفادة من الذكاء الاصطناعي والتعلم الآلي لحل المشاكل المعقدة، مع خبرة عميقة في تدريب LLM وهندسة الـ Prompts وبناء تطبيقات ويب قابلة للتوسع.',
                    yearsExperience: 'سنوات الخبرة',
                    projectsDeployed: 'مشروع تم نشره',
                    majorCompanies: 'شركات تقنية كبرى',
                    remoteSuccess: 'نجاح عن بُعد'
                },
                experience: {
                    title: 'الخبرة المهنية',
                    extendedTitle: 'الخبرة الممتدة والتأثير',
                    extendedSummary: 'استكشف المزيد من الأدوار: Skill Evokers، Boxeyi، العمل الحر'
                },
                skills: {
                    title: 'المهارات التقنية',
                    languages: 'اللغات',
                    frameworks: 'الأطر والمكتبات',
                    databases: 'قواعد البيانات والسحابة',
                    aiTools: 'أدوات الذكاء الاصطناعي و LLM'
                },
                projects: {
                    title: 'مشاريع بارزة'
                },
                aiShowcase: {
                    title: 'تحليل المساعد الذكي',
                    analyzing: 'جاري تحليل الملف الشخصي...',
                    analysisComplete: 'اكتمل تحليل الملف الشخصي:',
                    keyStrengths: 'نقاط القوة الرئيسية:',
                    recommendation: 'التوصية:',
                    askPlaceholder: 'اسأل عن خبرة حسيب...'
                },
                contact: {
                    title: 'تواصل معي',
                    email: 'البريد الإلكتروني',
                    phone: 'الهاتف',
                    location: 'الموقع',
                    yourName: 'اسمك',
                    yourEmail: 'بريدك الإلكتروني',
                    subject: 'الموضوع',
                    message: 'رسالتك',
                    sendMessage: 'إرسال الرسالة'
                }
            },
            de: {
                nav: {
                    home: 'Start',
                    about: 'Über mich',
                    experience: 'Erfahrung',
                    skills: 'Fähigkeiten',
                    projects: 'Projekte',
                    aiShowcase: 'KI-Showcase',
                    contact: 'Kontakt'
                },
                hero: {
                    title: 'HAFIZ HASEEB AHMED',
                    subtitle: 'KI-Ingenieur',
                    description: 'Full-Stack-Entwickler mit über 5 Jahren Erfahrung im Aufbau KI-gestützter Anwendungen bei OpenAI, Apple, Mistral AI und Amazon',
                    viewExperience: 'Erfahrung anzeigen',
                    getInTouch: 'Kontakt aufnehmen'
                },
                about: {
                    title: 'Über mich',
                    aiDeveloper: 'KI-zentrierter Entwickler',
                    aiDescription: 'Ein Full-Stack-Entwickler mit über fünf Jahren Erfahrung in der Entwicklung robuster Anwendungen für hochvolumige Unternehmen in einer agilen Umgebung. Ein problemlösender Teamplayer mit einer Can-Do-Einstellung und phänomenalen Kommunikationsfähigkeiten.',
                    globalExpert: 'Globaler Remote-Experte',
                    globalDescription: 'Ich arbeite als unabhängiger Remote-Vertragspartner mit Unternehmen auf der ganzen Welt, führe Teams an und liefere KI-Lösungen der Spitzenklasse, die die Grenzen des Möglichen verschieben.',
                    innovation: 'Innovationstreiber',
                    innovationDescription: 'Leidenschaftlich daran interessiert, KI und maschinelles Lernen zu nutzen, um komplexe Probleme zu lösen, mit tiefgreifender Expertise in LLM-Training, Prompt-Engineering und dem Aufbau skalierbarer Webanwendungen.',
                    yearsExperience: 'Jahre Erfahrung',
                    projectsDeployed: 'Projekte bereitgestellt',
                    majorCompanies: 'Große Tech-Unternehmen',
                    remoteSuccess: 'Remote-Erfolg'
                },
                experience: {
                    title: 'Berufserfahrung',
                    extendedTitle: 'Erweiterte Erfahrung & Einfluss',
                    extendedSummary: 'Weitere Rollen erkunden: Skill Evokers, Boxeyi, Freelance'
                },
                skills: {
                    title: 'Technische Fähigkeiten',
                    languages: 'Sprachen',
                    frameworks: 'Frameworks & Bibliotheken',
                    databases: 'Datenbanken & Cloud',
                    aiTools: 'KI & LLM-Tools'
                },
                projects: {
                    title: 'Bemerkenswerte Projekte'
                },
                aiShowcase: {
                    title: 'KI-Assistenten-Analyse',
                    analyzing: 'Profil wird analysiert...',
                    analysisComplete: 'Profilanalyse abgeschlossen:',
                    keyStrengths: 'Identifizierte Hauptstärken:',
                    recommendation: 'Empfehlung:',
                    askPlaceholder: 'Fragen Sie nach Haseebs Erfahrung...'
                },
                contact: {
                    title: 'Kontakt aufnehmen',
                    email: 'E-Mail',
                    phone: 'Telefon',
                    location: 'Standort',
                    yourName: 'Ihr Name',
                    yourEmail: 'Ihre E-Mail',
                    subject: 'Betreff',
                    message: 'Ihre Nachricht',
                    sendMessage: 'Nachricht senden'
                }
            }
        };
    }

    setupEventListeners() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Mobile menu toggle
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }

        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger?.classList.remove('active');
                navMenu?.classList.remove('active');
            });
        });

        // Scroll arrow click -> scroll to next section
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                const next = document.getElementById('about') || document.querySelector('section:nth-of-type(2)');
                next?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }

        // Contact form submission
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleContactForm.bind(this));
        }

        // Skill bubble interactions
        document.querySelectorAll('.skill-bubble').forEach(bubble => {
            bubble.addEventListener('mouseenter', this.handleSkillHover.bind(this));
            bubble.addEventListener('mouseleave', this.handleSkillLeave.bind(this));
        });

        // Project card interactions
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mouseenter', this.handleProjectHover.bind(this));
            card.addEventListener('mouseleave', this.handleProjectLeave.bind(this));
        });

        // Timeline item interactions
        document.querySelectorAll('.timeline-item').forEach(item => {
            item.addEventListener('mouseenter', this.handleTimelineHover.bind(this));
        });
    }

    initAnimations() {
        // Hero section animations
        gsap.timeline()
            .from('.hero-title .title-line', {
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out'
            })
            .from('.hero-subtitle', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out'
            }, '-=0.5')
            .from('.hero-description', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out'
            }, '-=0.3')
            .from('.hero-buttons', {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out'
            }, '-=0.2');

        // Floating cards animation
        gsap.from('.floating-cards .card', {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power2.out',
            delay: 1
        });

        // Section reveal animations
        gsap.utils.toArray('.section-title').forEach(title => {
            gsap.fromTo(title, 
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: title,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // About cards animation
        gsap.utils.toArray('.about-card').forEach((card, index) => {
            gsap.fromTo(card,
                { x: -50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Stats counter animation
        gsap.utils.toArray('.stat-number').forEach(stat => {
            const endValue = stat.textContent;
            gsap.fromTo(stat,
                { textContent: 0 },
                {
                    textContent: endValue,
                    duration: 2,
                    ease: 'power2.out',
                    snap: { textContent: 1 },
                    scrollTrigger: {
                        trigger: stat,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Timeline animations
        gsap.utils.toArray('.timeline-item').forEach((item, index) => {
            gsap.fromTo(item,
                { x: -100, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Skills bubbles animation
        gsap.utils.toArray('.skill-bubble').forEach((bubble, index) => {
            gsap.fromTo(bubble,
                { scale: 0, opacity: 0 },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 0.5,
                    ease: 'back.out(1.7)',
                    scrollTrigger: {
                        trigger: bubble,
                        start: 'top 90%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        // Project cards animation
        gsap.utils.toArray('.project-card').forEach((card, index) => {
            gsap.fromTo(card,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }

    initNeuralNetwork() {
        const canvas = document.getElementById('neural-network');
        const hero = document.getElementById('hero') || document.querySelector('.hero');
        if (!canvas || !hero) return;

        const ctx = canvas.getContext('2d');
        let animationId;
        let canvasWidth = 0;
        let canvasHeight = 0;

        // Track mouse relative to hero for gentle attraction
        const mouse = { x: 0, y: 0, active: false };
        const updateMouse = (e) => {
            const rect = hero.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
            mouse.active = (mouse.x >= 0 && mouse.x <= rect.width && mouse.y >= 0 && mouse.y <= rect.height);
        };
        window.addEventListener('mousemove', updateMouse);
        window.addEventListener('mouseleave', () => { mouse.active = false; });

        // Set canvas size to hero size
        const resizeCanvas = () => {
            const rect = hero.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            canvasWidth = Math.max(1, Math.floor(rect.width));
            canvasHeight = Math.max(1, Math.floor(rect.height));

            // Reset transform before resizing to avoid compounding scales
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            canvas.width = canvasWidth * dpr;
            canvas.height = canvasHeight * dpr;
            canvas.style.width = canvasWidth + 'px';
            canvas.style.height = canvasHeight + 'px';
            ctx.scale(dpr, dpr);
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Neural network nodes
        const nodes = [];
        const nodeCount = 60;

        // Create nodes
        const initNodes = () => {
            nodes.length = 0;
            for (let i = 0; i < nodeCount; i++) {
                nodes.push({
                    x: Math.random() * canvasWidth,
                    y: Math.random() * canvasHeight,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    connections: []
                });
            }
        };
        initNodes();

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);

            // Update and draw nodes
            nodes.forEach((node, i) => {
                // Update position with gentle mouse attraction
                if (mouse.active) {
                    const dxm = mouse.x - node.x;
                    const dym = mouse.y - node.y;
                    const distm = Math.hypot(dxm, dym) || 1;
                    const force = Math.min(0.02, 40 / (distm * distm));
                    node.vx += dxm * force * 0.02;
                    node.vy += dym * force * 0.02;
                }

                node.x += node.vx;
                node.y += node.vy;

                // Bounce off edges
                if (node.x < 0 || node.x > canvasWidth) node.vx *= -1;
                if (node.y < 0 || node.y > canvasHeight) node.vy *= -1;

                // Keep within bounds
                node.x = Math.max(0, Math.min(canvasWidth, node.x));
                node.y = Math.max(0, Math.min(canvasHeight, node.y));

                // Draw node with theme-aware colors
                ctx.beginPath();
                ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
                // Use theme-aware colors - more visible on both dark and light backgrounds
                const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                if (isDark) {
                    ctx.fillStyle = 'rgba(0, 212, 255, 0.8)';
                } else {
                    ctx.fillStyle = 'rgba(0, 100, 200, 0.9)';
                }
                ctx.fill();

                // Draw connections to nearby nodes
                nodes.forEach((otherNode, j) => {
                    if (i !== j) {
                        const dx = node.x - otherNode.x;
                        const dy = node.y - otherNode.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < 150) {
                            const opacity = 1 - (distance / 150);
                            ctx.beginPath();
                            ctx.moveTo(node.x, node.y);
                            ctx.lineTo(otherNode.x, otherNode.y);
                            // Theme-aware connection colors
                            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                            if (isDark) {
                                ctx.strokeStyle = `rgba(0, 212, 255, ${opacity * 0.4})`;
                            } else {
                                ctx.strokeStyle = `rgba(0, 100, 200, ${opacity * 0.6})`;
                            }
                            ctx.lineWidth = 1;
                            ctx.stroke();
                        }
                    }
                });
            });

            animationId = requestAnimationFrame(animate);
        };

        animate();

        // Pause animation when not visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (!animationId) animate();
                } else {
                    if (animationId) {
                        cancelAnimationFrame(animationId);
                        animationId = null;
                    }
                }
            });
        });

        observer.observe(canvas);

        // Reinitialize nodes when resizing significantly
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                resizeCanvas();
                initNodes();
            }, 150);
        });

        // Listen for theme changes to update colors
        const themeObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
                    // Colors will be updated in the next animation frame
                }
            });
        });
        themeObserver.observe(document.documentElement, { attributes: true });
    }

    initParticlesParallax() {
        const particles = document.querySelector('#hero .particles') || document.querySelector('.particles');
        const hero = document.getElementById('hero') || document.querySelector('.hero');
        if (!particles || !hero) return;

        const maxTranslate = 20; // px, subtle parallax
        const handleMove = (e) => {
            const rect = hero.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2); // -1..1
            const dy = (e.clientY - cy) / (rect.height / 2); // -1..1
            const tx = -dx * maxTranslate;
            const ty = -dy * maxTranslate;
            particles.style.transform = `translate(${tx}px, ${ty}px)`;
        };

        window.addEventListener('mousemove', handleMove);

        // Also respond to scroll for depth effect
        // Remove global scroll parallax so it stays within hero
    }

    initTypingAnimation() {
        const typingText = document.querySelector('.typing-text');
        if (!typingText) return;

        const texts = [
            'AI Engineer',
            'Full-Stack Developer',
            'Python Trainer',
            'Tech Lead',
            'Innovator'
        ];

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const typeText = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingText.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typeSpeed = 500; // Pause before next text
            }

            setTimeout(typeText, typeSpeed);
        };

        typeText();
    }

    initScrollAnimations() {
        // Removed hero background parallax to ensure 100% height coverage

        // Navbar background on scroll
        ScrollTrigger.create({
            trigger: 'body',
            start: 'top -70px',
            end: 'bottom bottom',
            onEnter: () => document.querySelector('.navbar').classList.add('scrolled'),
            onLeave: () => document.querySelector('.navbar').classList.remove('scrolled'),
            onEnterBack: () => document.querySelector('.navbar').classList.add('scrolled'),
            onLeaveBack: () => document.querySelector('.navbar').classList.remove('scrolled')
        });

        // Active section highlighting
        this.initActiveSectionHighlighting();
    }

    initActiveSectionHighlighting() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        // Create ScrollTrigger for each section
        sections.forEach(section => {
            ScrollTrigger.create({
                trigger: section,
                start: 'top 60%',
                end: 'bottom 40%',
                onEnter: () => this.setActiveNavLink(section.id),
                onEnterBack: () => this.setActiveNavLink(section.id),
                onLeave: () => this.clearActiveNavLink(section.id),
                onLeaveBack: () => this.clearActiveNavLink(section.id)
            });
        });

        // Set initial active section
        this.setActiveNavLink('hero');
    }

    setActiveNavLink(sectionId) {
        const navLinks = document.querySelectorAll('.nav-link');
        
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Add active class to corresponding link
        const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    clearActiveNavLink(sectionId) {
        const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (activeLink) {
            activeLink.classList.remove('active');
        }
    }

    initThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        if (!themeToggle) return;

        themeToggle.addEventListener('click', () => {
            this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', this.currentTheme);
            localStorage.setItem('theme', this.currentTheme);
            this.updateThemeIcon();
        });
    }

    initLanguageToggle() {
        const languageToggle = document.getElementById('language-toggle');
        const languageDropdown = document.getElementById('language-dropdown');
        const languageOptions = document.querySelectorAll('.language-option');

        if (!languageToggle || !languageDropdown) return;

        // Toggle dropdown
        languageToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            languageDropdown.classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!languageToggle.contains(e.target) && !languageDropdown.contains(e.target)) {
                languageDropdown.classList.remove('show');
            }
        });

        // Handle language selection
        languageOptions.forEach(option => {
            option.addEventListener('click', () => {
                const lang = option.dataset.lang;
                this.switchLanguage(lang);
                languageDropdown.classList.remove('show');
            });
        });
    }

    switchLanguage(lang) {
        this.currentLanguage = lang;
        localStorage.setItem('language', lang);
        this.applyLanguage(lang);
        this.updateLanguageButton();
    }

    applyLanguage(lang) {
        const t = this.translations[lang] || this.translations.en;
        
        // Set document direction for RTL languages
        if (lang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
        }

        // Update navigation
        this.updateElementText('[href="#hero"]', t.nav.home);
        this.updateElementText('[href="#about"]', t.nav.about);
        this.updateElementText('[href="#experience"]', t.nav.experience);
        this.updateElementText('[href="#skills"]', t.nav.skills);
        this.updateElementText('[href="#projects"]', t.nav.projects);
        this.updateElementText('[href="#ai-showcase"]', t.nav.aiShowcase);
        this.updateElementText('[href="#contact"]', t.nav.contact);

        // Update hero section
        this.updateElementText('.hero-title', t.hero.title);
        this.updateElementText('.hero-subtitle .typing-text', t.hero.subtitle);
        this.updateElementText('.hero-description', t.hero.description);
        this.updateElementText('.btn-primary', t.hero.viewExperience);
        this.updateElementText('.btn-secondary', t.hero.getInTouch);

        // Update about section
        this.updateElementText('#about .section-title', t.about.title);
        this.updateElementText('.about-card:nth-child(1) h3', t.about.aiDeveloper);
        this.updateElementText('.about-card:nth-child(1) p', t.about.aiDescription);
        this.updateElementText('.about-card:nth-child(2) h3', t.about.globalExpert);
        this.updateElementText('.about-card:nth-child(2) p', t.about.globalDescription);
        this.updateElementText('.about-card:nth-child(3) h3', t.about.innovation);
        this.updateElementText('.about-card:nth-child(3) p', t.about.innovationDescription);
        this.updateElementText('.stat-item:nth-child(1) .stat-label', t.about.yearsExperience);
        this.updateElementText('.stat-item:nth-child(2) .stat-label', t.about.projectsDeployed);
        this.updateElementText('.stat-item:nth-child(3) .stat-label', t.about.majorCompanies);
        this.updateElementText('.stat-item:nth-child(4) .stat-label', t.about.remoteSuccess);

        // Update experience section
        this.updateElementText('#experience .section-title', t.experience.title);
        this.updateElementText('#other-experience .section-title', t.experience.extendedTitle);
        this.updateElementText('.other-exp-summary', t.experience.extendedSummary);

        // Update skills section
        this.updateElementText('#skills .section-title', t.skills.title);
        this.updateElementText('.skill-category:nth-child(1) .category-title', t.skills.languages);
        this.updateElementText('.skill-category:nth-child(2) .category-title', t.skills.frameworks);
        this.updateElementText('.skill-category:nth-child(3) .category-title', t.skills.databases);
        this.updateElementText('.skill-category:nth-child(4) .category-title', t.skills.aiTools);

        // Update projects section
        this.updateElementText('#projects .section-title', t.projects.title);

        // Update AI showcase section
        this.updateElementText('#ai-showcase .section-title', t.aiShowcase.title);
        this.updateElementText('.ai-status', t.aiShowcase.analyzing);
        this.updateElementText('#ai-input', t.aiShowcase.askPlaceholder);

        // Update contact section
        this.updateElementText('#contact .section-title', t.contact.title);
        this.updateElementText('.contact-item:nth-child(1) h3', t.contact.email);
        this.updateElementText('.contact-item:nth-child(2) h3', t.contact.phone);
        this.updateElementText('.contact-item:nth-child(3) h3', t.contact.location);
        this.updateElementText('#name', t.contact.yourName);
        this.updateElementText('#email', t.contact.yourEmail);
        this.updateElementText('#subject', t.contact.subject);
        this.updateElementText('#message', t.contact.message);
        this.updateElementText('#contact-form button', t.contact.sendMessage);
    }

    updateElementText(selector, text) {
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = text;
        }
    }

    updateLanguageButton() {
        const currentLangSpan = document.querySelector('.current-lang');
        const languageOptions = document.querySelectorAll('.language-option');
        
        if (currentLangSpan) {
            currentLangSpan.textContent = this.currentLanguage.toUpperCase();
        }

        // Update active state
        languageOptions.forEach(option => {
            option.classList.remove('active');
            if (option.dataset.lang === this.currentLanguage) {
                option.classList.add('active');
            }
        });
    }

    initScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        if (!progressBar) return;

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    initDownloadCV() {
        // Download the actual PDF file
        window.downloadCV = () => {
            const link = document.createElement('a');
            link.href = 'Hafiz Haseeb Ahmed CV.pdf';
            link.download = 'Hafiz_Haseeb_Ahmed_CV.pdf';
            link.target = '_blank';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        };
    }


    initLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (!loadingScreen) return;

        // Hide loading screen after page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                // Remove from DOM after animation
                setTimeout(() => {
                    loadingScreen.remove();
                }, 500);
            }, 2000); // Show loading for 2 seconds
        });
    }

    initPerformanceOptimizations() {
        // Lazy load images
        const images = document.querySelectorAll('img[data-src]');
        if (images.length > 0) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            images.forEach(img => imageObserver.observe(img));
        }

        // Preload critical resources
        const criticalResources = [
            'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap',
            'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js'
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = resource.endsWith('.css') ? 'style' : 'script';
            document.head.appendChild(link);
        });

        // Debounce scroll events
        let scrollTimeout;
        const originalScrollHandler = window.onscroll;
        window.onscroll = () => {
            if (scrollTimeout) {
                clearTimeout(scrollTimeout);
            }
            scrollTimeout = setTimeout(() => {
                if (originalScrollHandler) {
                    originalScrollHandler();
                }
            }, 16); // ~60fps
        };
    }

    initContactForm() {
        const form = document.getElementById('contact-form');
        const submitBtn = document.getElementById('submit-btn');
        const statusDiv = document.getElementById('form-status');
        
        if (!form || !submitBtn || !statusDiv) return;

        // Initialize EmailJS (you'll need to replace with your actual service ID)
        emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Show loading state
            submitBtn.classList.add('loading');
            statusDiv.classList.remove('show', 'success', 'error');
            
            try {
                // Get form data
                const formData = new FormData(form);
                const templateParams = {
                    from_name: formData.get('name'),
                    from_email: formData.get('email'),
                    subject: formData.get('subject'),
                    message: formData.get('message'),
                    to_name: 'Hafiz Haseeb Ahmed'
                };

                // Send email using EmailJS
                const response = await emailjs.send(
                    'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
                    'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
                    templateParams
                );

                if (response.status === 200) {
                    // Success
                    statusDiv.textContent = 'Message sent successfully! I\'ll get back to you soon.';
                    statusDiv.classList.add('show', 'success');
                    form.reset();
                } else {
                    throw new Error('Failed to send message');
                }
            } catch (error) {
                console.error('Error sending email:', error);
                statusDiv.textContent = 'Sorry, there was an error sending your message. Please try again or contact me directly.';
                statusDiv.classList.add('show', 'error');
            } finally {
                // Remove loading state
                submitBtn.classList.remove('loading');
            }
        });
    }

    updateThemeIcon() {
        const themeToggle = document.getElementById('theme-toggle');
        if (!themeToggle) return;

        const icon = themeToggle.querySelector('i');
        if (this.currentTheme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    initAIChat() {
        const aiInput = document.getElementById('ai-input');
        const aiSend = document.getElementById('ai-send');
        const chatMessages = document.querySelector('.ai-chat-messages');

        if (!aiInput || !aiSend || !chatMessages) return;

        const responses = {
            'python': 'Haseeb has extensive Python experience, having worked as a Python Trainer at OpenAI, Amazon, and other major tech companies. He specializes in Django, FastAPI, and AI/ML frameworks.',
            'django': 'Haseeb is a Django expert with 5+ years of experience. He has built numerous production applications including hospital management systems, school management systems, and ERP solutions.',
            'ai': 'Haseeb is deeply involved in AI and LLM development. He trained ChatGPT at OpenAI, worked on Apple Intelligence, and currently works on AI model evaluation at Amazon.',
            'experience': 'Haseeb has 5+ years of experience working with major tech companies including OpenAI, Apple, Mistral AI, and Amazon. He specializes in AI training, full-stack development, and remote team leadership.',
            'projects': 'Haseeb has built numerous projects including hospital management systems, school management systems, ERP solutions, and IoT-based advertising platforms. All projects are production-ready and scalable.',
            'skills': 'Haseeb\'s technical skills include Python, JavaScript, Django, React, PostgreSQL, AWS, and various AI/ML frameworks. He also has expertise in prompt engineering and LLM fine-tuning.',
            'contact': 'You can reach Haseeb at haseeb.ahmed1111@gmail.com or +923046472005. He is based in Bahawalpur, Pakistan and works remotely with global teams.'
        };

        const addMessage = (content, isUser = false) => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
            
            const messageContent = document.createElement('div');
            messageContent.className = 'message-content';
            messageContent.innerHTML = content;
            
            messageDiv.appendChild(messageContent);
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        };

        const getResponse = (input) => {
            const lowerInput = input.toLowerCase();
            for (const [key, response] of Object.entries(responses)) {
                if (lowerInput.includes(key)) {
                    return response;
                }
            }
            return "I can help you learn more about Haseeb's experience with Python, Django, AI, projects, skills, or contact information. What would you like to know?";
        };

        const sendMessage = () => {
            const message = aiInput.value.trim();
            if (!message) return;

            addMessage(message, true);
            aiInput.value = '';

            // Simulate typing delay
            setTimeout(() => {
                const response = getResponse(message);
                addMessage(response);
            }, 1000);
        };

        aiSend.addEventListener('click', sendMessage);
        aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Event handlers
    handleContactForm(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                e.target.reset();
            }, 2000);
        }, 2000);
    }

    handleSkillHover(e) {
        gsap.to(e.target, {
            scale: 1.1,
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    handleSkillLeave(e) {
        gsap.to(e.target, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    handleProjectHover(e) {
        gsap.to(e.target, {
            y: -10,
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    handleProjectLeave(e) {
        gsap.to(e.target, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    }

    handleTimelineHover(e) {
        gsap.to(e.target.querySelector('.timeline-marker'), {
            scale: 1.2,
            duration: 0.3,
            ease: 'power2.out'
        });
    }
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});

// Add some additional interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to company cards in hero
    const companyCards = document.querySelectorAll('.floating-cards .card');
    companyCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.1,
                rotation: 5,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                rotation: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    // Add click effects to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        .btn-primary, .btn-secondary {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Add scroll progress indicator
document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #00d4ff, #4ecdc4);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
});

// Add smooth reveal animations for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// Observe all scroll-reveal elements
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => observer.observe(el));
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Add loaded class styles
    const style = document.createElement('style');
    style.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        
        body.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
});
