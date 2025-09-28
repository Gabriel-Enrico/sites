document.addEventListener('DOMContentLoaded', () => {
    const bannerBg = document.querySelector('.banner-bg');
    const apresentationSection = document.querySelector('#apresentation');
    const backToTopButton = document.querySelector('.back-to-top');
    const navLinks = document.querySelectorAll('.banner ul li a');
    const sections = document.querySelectorAll('section[id]');

    // Observador para o banner (header) ficar transparente sobre o vídeo
    const bannerObserver = new IntersectionObserver(
        ([entry]) => {
            if (!entry.isIntersecting) {
                bannerBg.classList.add('scrolled');
            } else {
                bannerBg.classList.remove('scrolled');
            }
        },
        { root: null, threshold: 0.1 }
    );
    bannerObserver.observe(apresentationSection);

    // Lazy load para o vídeo do YouTube
    const lazyVideo = document.querySelector('.lazy-video');
    if (lazyVideo) {
        const videoObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    lazyVideo.src = lazyVideo.dataset.src;
                    videoObserver.unobserve(lazyVideo);
                }
            },
            { root: null, rootMargin: '0px 0px 200px 0px', threshold: 0 }
        );
        videoObserver.observe(lazyVideo);
    }

    // Botão Voltar ao Topo
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Validação e envio do formulário de contato (exemplo simples)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Mensagem enviada com sucesso! (Funcionalidade de envio real precisa de backend)');
            contactForm.reset();
        });
    }

    // Destaque do link de navegação ativo
    const highlightNavLink = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) { // Ajuste para ativar antes de chegar no topo
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNavLink);
    highlightNavLink(); // Chamar ao carregar a página para definir o estado inicial

    // Scroll suave para links de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - (bannerBg.offsetHeight), // Ajusta para a altura do header fixo
                    behavior: 'smooth'
                });
            }
        });
    });
});


    // Indicador de progresso de scroll
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    document.body.appendChild(scrollProgress);

    const updateScrollProgress = () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    };

    window.addEventListener('scroll', updateScrollProgress);

    // Efeito parallax simples
    const parallaxElements = document.querySelectorAll('.parallax-element');
    
    const handleParallax = () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    };

    window.addEventListener('scroll', handleParallax);

    // Animação de entrada para cards quando entram na viewport
    const observeCards = () => {
        const cards = document.querySelectorAll('.card');
        const cardObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animationPlayState = 'running';
                    }
                });
            },
            { threshold: 0.1 }
        );

        cards.forEach(card => {
            card.style.animationPlayState = 'paused';
            cardObserver.observe(card);
        });
    };

    // Executar após o DOM estar carregado
    setTimeout(observeCards, 100);

    // Efeito de typing para o título principal
    const mainTitle = document.querySelector('.logo-content h2');
    if (mainTitle) {
        const originalText = mainTitle.textContent;
        mainTitle.textContent = '';
        mainTitle.classList.add('typing-effect');
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                mainTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                mainTitle.classList.remove('typing-effect');
            }
        };
        
        // Iniciar o efeito após um pequeno delay
        setTimeout(typeWriter, 1000);
    }
