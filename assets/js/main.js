/*=============== SHOW MENU ===============*/

document.addEventListener('DOMContentLoaded', function () {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLink = document.querySelectorAll('.nav__link');

    const linkAction = () => {
        navMenu.classList.remove('show-menu');
    };

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    navLink.forEach((n) => n.addEventListener('click', linkAction));
});

/*=============== LANGUAGE TOGGLE ===============*/

const translations = {
    pt: {
        "nav.home": "Home",
        "nav.skills": "Skills",
        "nav.qualification": "Qualificação",
        "nav.projects": "Projetos",
        "nav.about": "Sobre",
        "nav.contact": "Contate-me",
        "home.title": "Olá, eu sou o Miguel <br> Desenvolvedor Backend <br>",
        "home.about_title": "Sobre Mim",
        "home.about_description": "Olá! eu sou o Miguel, especialista na integração e desenvolvimento de APIs e aplicações web, busco sempre melhorar e aplicar minha habilidades para desenvolver soluções seguras e escaláveis.",
        "home.contact_title": "Contato",
        "home.contact_description": "Osasco, SP <br> miguew.png@gmail.com <br> 11 9361-89417 <br>",
        "home.tech_title": "Tecnologias",
        "home.tech_description": "NodeJs, NextJs, ReactJs, Vite, <br> Typescript, KoaJs, Fastify, <br> Tailwind, MongoDB e Docker <br>",
        "home.apis_title": "APIs integradas",
        "home.apis_description": "SEFAZ, Tiny, Omie, Lexos <br> Mercado Livre, Whatsapp, Qive, <br> Traken, Nuccierp, Bling e etc <br>",
        "home.erp_title": "integrações bem-sucedidas com ERPs",
        "home.experience_title": "Anos de experiência com <br> NodeJs + ReactJs",
        "home.english_title": "Nível de inglês",
        "skills.title": "Skills",
        "skills.subtitle": "Minhas habilidades favoritas",
        "skills.hard_title": "Hardskills",
        "skills.node.subtitle": "Ambiente",
        "skills.next.subtitle": "Framework",
        "skills.react.subtitle": "Biblioteca",
        "skills.vite.subtitle": "Ferramenta",
        "skills.typescript.subtitle": "Superset",
        "skills.fastify.subtitle": "Framework",
        "skills.koa.subtitle": "Framework",
        "skills.tailwind.subtitle": "Estilização",
        "skills.mongodb.subtitle": "Banco de dados",
        "skills.soft_title": "Softskills",
        "skills.english.name": "Inglês",
        "skills.english.subtitle": "Intermediário",
        "skills.selftaught.name": "Autodidata",
        "skills.selftaught.subtitle": "Aprendizado",
        "skills.ux.name": "UX & UI",
        "skills.ux.subtitle": "Interfaces",
        "skills.communication.name": "Comunicação",
        "skills.time.name": "Gestão <br> de tempo",
        "skills.emotional.name": "Controle <br> emocional",
        "qualification.title": "Qualificação",
        "qualification.subtitle": "Experiência & Formação",
        "qualification.experience_title": "Experiência",
        "qualification.lmx.role": "Backend Developer, Presencial",
        "qualification.lmx.year": "Maio 2024 - Presente",
        "qualification.assem.role": "Freelancer",
        "qualification.assem.year": "Janeiro 2023 - Dezembro 2023",
        "qualification.education_title": "Formação",
        "qualification.ifsp.school": "Instituto Federal de Ciência e Tecnologia de São Paulo - IFSP",
        "qualification.ifsp.year": "2024 - Cursando",
        "qualification.etec.school": "Etec Raposo Tavares",
        "qualification.etec.year": "2020 - 2023",
        "qualification.harvard.school": "Harvard",
        "qualification.harvard.year": "2024 - Cursando",
        "qualification.englishjourney.name": "A Jornada do Autodidata em Inglês",
        "qualification.englishjourney.school": "O Mundo é o Seu Lar - Prof. Gabriel Becker",
        "qualification.englishjourney.year": "Cursando",
        "qualification.allnet.name": "Curso de Informática Empresarial",
        "qualification.allnet.school": "Allnet",
        "qualification.allnet.year": "2018 - 2020",
        "qualification.show_more": "Ver Mais",
        "qualification.show_less": "Ver Menos",
        "projects.title": "Projetos",
        "projects.subtitle": "Coloque o mouse sobre os projetos para mais informações.",
        "projects.view": "Acessar",
        "projects.cs50.subtitle": "CS50w",
        "projects.cs50.description": "Este projeto é parte do curso CS50W. Consiste numa réplica da interface e das funcionalidades da principal página do google, a barra de pesquisa.",
        "projects.cs50.description_advanced": "Este projeto é parte do curso CS50W. Consiste numa réplica da interface e das funcionalidades da principal página do google, a barra de pesquisa.",
        "projects.cs50.tech": "HTML, CSS e JavaScript.",
        "projects.tech_label": "Tecnologias utilizadas:",
        "projects.acolit.subtitle": "O app dos acólitos",
        "projects.acolit.description": "Acolitap é um sistema que busca ajudar os cerimoniáros na atribuição das funções de acólitos em missas. <br> O sistema está passando por refarotação para melhorar a experiência do usuário.",
        "projects.acolit.description_advanced": "Acolitap é um sistema que nasceus com o objetivo de ajudar os cerimoniáros na atribuição das funções nas missas. <br> O sistema está passando por reformulação para melhorar a experiência do usuário e aumentar o alcane do software.",
        "projects.acolit.tech": "HTML, CSS e JavaScript.",
        "projects.coming.subtitle": "Em andamento",
        "projects.coming.title": "Em breve...",
        "projects.coming.description": "Projeto em desenvolvimento",
        "projects.coming.tech": "...",
        "projects.modal_button": "Acessar Projeto",
        "about.title": "Sobre Mim",
        "about.prologue.title": "Prólogo <br>",
        "about.prologue.description": "Aos 13 anos, sonhava em criar um jogo com meus amigos. Para isso, mergulhei de cabeça na programação, transformando curiosidade em paixão.",
        "about.pandemic.title": "Pandemia",
        "about.pandemic.description": "A pandemia trouxe distância, mas também tempo. Aproveitei para me aprofundar no desenvolvimento de software, descobrindo meu verdadeiro propósito.",
        "about.deploy.title": "Deploy <br>",
        "about.deploy.description": "O que era um sonho se tornou código. Hoje, como desenvolvedor back-end, construo sistemas robustos e seguros. A jornada está só começando.",
        "contact.title": "Contate-me",
        "contact.subtitle": "Entre em contato",
        "contact.chat_title": "Vamos trocar uma ideia!",
        "contact.email_title": "Email",
        "contact.whatsapp_title": "Whatsapp",
        "contact.whatsapp_button": "Mandar mensagem",
        "contact.instagram_title": "Instagram",
        "contact.instagram_button": "Me mande um direct",
        "contact.form_title": "Mande me um Email",
        "contact.form_name_label": "Nome",
        "contact.form_email_label": "Email",
        "contact.form_message_label": "Mensagem",
        "contact.form_name_placeholder": "Qual seu nome?",
        "contact.form_email_placeholder": "Qual seu e-mail?",
        "contact.form_message_placeholder": "Escreva sua mensagem!",
        "contact.form_submit": "Enviar",
        "contact.form_error": "preencha todos os campos! 👀",
        "contact.form_success": "Mensagem enviada ✔",
        "contact.form_error_alert": "Opa, alguma coisa deu errado aqui... 🛠",
        "footer.role": "Backend Developer",
        "footer.copy": "© Copyright Miguew. All rights reserved"
    },
    en: {
        "nav.home": "Home",
        "nav.skills": "Skills",
        "nav.qualification": "Qualifications",
        "nav.projects": "Projects",
        "nav.about": "About",
        "nav.contact": "Contact",
        "home.title": "Hi, I'm Miguel <br> Backend Developer <br>",
        "home.about_title": "About Me",
        "home.about_description": "Hi! I'm Miguel, specialized in API integration and web application development. I always seek to improve and apply my skills to build secure, scalable solutions.",
        "home.contact_title": "Contact",
        "home.contact_description": "Osasco, SP <br> miguew.png@gmail.com <br> 11 9361-89417 <br>",
        "home.tech_title": "Technologies",
        "home.tech_description": "NodeJs, NextJs, ReactJs, Vite, <br> Typescript, KoaJs, Fastify, <br> Tailwind, MongoDB and Docker <br>",
        "home.apis_title": "Integrated APIs",
        "home.apis_description": "SEFAZ, Tiny, Omie, Lexos <br> Mercado Livre, Whatsapp, Qive, <br> Traken, Nuccierp, Bling and more <br>",
        "home.erp_title": "Successful ERP integrations",
        "home.experience_title": "Years of experience with <br> NodeJs + ReactJs",
        "home.english_title": "English level",
        "skills.title": "Skills",
        "skills.subtitle": "My favorite skills",
        "skills.hard_title": "Hard skills",
        "skills.node.subtitle": "Environment",
        "skills.next.subtitle": "Framework",
        "skills.react.subtitle": "Library",
        "skills.vite.subtitle": "Tooling",
        "skills.typescript.subtitle": "Superset",
        "skills.fastify.subtitle": "Framework",
        "skills.koa.subtitle": "Framework",
        "skills.tailwind.subtitle": "Styling",
        "skills.mongodb.subtitle": "Database",
        "skills.soft_title": "Soft skills",
        "skills.english.name": "English",
        "skills.english.subtitle": "Intermediate",
        "skills.selftaught.name": "Self-taught",
        "skills.selftaught.subtitle": "Learning",
        "skills.ux.name": "UX & UI",
        "skills.ux.subtitle": "Interfaces",
        "skills.communication.name": "Communication",
        "skills.time.name": "Time <br> management",
        "skills.emotional.name": "Emotional <br> control",
        "qualification.title": "Qualifications",
        "qualification.subtitle": "Experience & Education",
        "qualification.experience_title": "Experience",
        "qualification.lmx.role": "Backend Developer, On-site",
        "qualification.lmx.year": "May 2024 - Present",
        "qualification.assem.role": "Freelancer",
        "qualification.assem.year": "January 2023 - December 2023",
        "qualification.education_title": "Education",
        "qualification.ifsp.school": "Federal Institute of Science and Technology of São Paulo - IFSP",
        "qualification.ifsp.year": "2024 - In progress",
        "qualification.etec.school": "Etec Raposo Tavares",
        "qualification.etec.year": "2020 - 2023",
        "qualification.harvard.school": "Harvard",
        "qualification.harvard.year": "2024 - In progress",
        "qualification.englishjourney.name": "The Self-Taught English Journey",
        "qualification.englishjourney.school": "O Mundo é o Seu Lar - Prof. Gabriel Becker",
        "qualification.englishjourney.year": "In progress",
        "qualification.allnet.name": "Business Computing Course",
        "qualification.allnet.school": "Allnet",
        "qualification.allnet.year": "2018 - 2020",
        "qualification.show_more": "Show more",
        "qualification.show_less": "Show less",
        "projects.title": "Projects",
        "projects.subtitle": "Hover over the projects for more information.",
        "projects.view": "View",
        "projects.cs50.subtitle": "CS50w",
        "projects.cs50.description": "This project is part of the CS50W course. It is a replica of the main Google page interface and functionality: the search bar.",
        "projects.cs50.description_advanced": "This project is part of the CS50W course. It is a replica of the main Google page interface and functionality: the search bar.",
        "projects.cs50.tech": "HTML, CSS and JavaScript.",
        "projects.tech_label": "Technologies used:",
        "projects.acolit.subtitle": "Acolytes app",
        "projects.acolit.description": "Acolitap is a system that helps ceremony assistants assign acolyte roles in Masses. <br> The system is being refactored to improve the user experience.",
        "projects.acolit.description_advanced": "Acolitap is a system created to help ceremony assistants assign roles in Masses. <br> The system is being redesigned to improve the user experience and increase the software's reach.",
        "projects.acolit.tech": "HTML, CSS and JavaScript.",
        "projects.coming.subtitle": "In progress",
        "projects.coming.title": "Coming soon...",
        "projects.coming.description": "Project in development",
        "projects.coming.tech": "...",
        "projects.modal_button": "View Project",
        "about.title": "About Me",
        "about.prologue.title": "Prologue <br>",
        "about.prologue.description": "At 13, I dreamed of creating a game with my friends. To do that, I dove into programming, turning curiosity into passion.",
        "about.pandemic.title": "Pandemic",
        "about.pandemic.description": "The pandemic brought distance, but also time. I used it to dive deeper into software development, discovering my true purpose.",
        "about.deploy.title": "Deploy <br>",
        "about.deploy.description": "What was once a dream became code. Today, as a back-end developer, I build robust and secure systems. The journey is just beginning.",
        "contact.title": "Contact",
        "contact.subtitle": "Get in touch",
        "contact.chat_title": "Let's chat!",
        "contact.email_title": "Email",
        "contact.whatsapp_title": "WhatsApp",
        "contact.whatsapp_button": "Send message",
        "contact.instagram_title": "Instagram",
        "contact.instagram_button": "Send me a DM",
        "contact.form_title": "Send me an Email",
        "contact.form_name_label": "Name",
        "contact.form_email_label": "Email",
        "contact.form_message_label": "Message",
        "contact.form_name_placeholder": "What's your name?",
        "contact.form_email_placeholder": "What's your email?",
        "contact.form_message_placeholder": "Write your message!",
        "contact.form_submit": "Send",
        "contact.form_error": "please fill out all fields! 👀",
        "contact.form_success": "Message sent ✔",
        "contact.form_error_alert": "Oops, something went wrong here... 🛠",
        "footer.role": "Backend Developer",
        "footer.copy": "© Copyright Miguew. All rights reserved"
    }
};

const savedLanguage = localStorage.getItem('selected-language');
let currentLanguage = translations[savedLanguage] ? savedLanguage : 'pt';

const translatePage = (language) => {
    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.dataset.i18n;
        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((element) => {
        const key = element.dataset.i18nHtml;
        if (translations[language][key]) {
            element.innerHTML = translations[language][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
        const key = element.dataset.i18nPlaceholder;
        if (translations[language][key]) {
            element.setAttribute('placeholder', translations[language][key]);
        }
    });

    const showMoreBtn = document.getElementById('showMoreBtn');
    const qualificationExtras = document.querySelectorAll('.qualification__extra');
    if (showMoreBtn) {
        const isActive = qualificationExtras.length > 0 && qualificationExtras[0].classList.contains('active');
        showMoreBtn.textContent = isActive
            ? translations[language]["qualification.show_less"]
            : translations[language]["qualification.show_more"];
    }

    document.documentElement.setAttribute('lang', language === 'pt' ? 'pt-br' : 'en');
};

const t = (key) => translations[currentLanguage][key] || '';

document.addEventListener('DOMContentLoaded', () => {
    const languageToggle = document.getElementById('language-toggle');
    const languageLabel = document.getElementById('language-label');

    const updateLanguageLabel = (language) => {
        if (languageLabel) {
            languageLabel.textContent = language === 'pt' ? 'PT' : 'EN';
        }
        if (languageToggle) {
            languageToggle.setAttribute(
                'aria-label',
                language === 'pt' ? 'Switch to English' : 'Mudar para português'
            );
        }
    };

    const setLanguage = (language) => {
        currentLanguage = language;
        localStorage.setItem('selected-language', language);
        translatePage(language);
        updateLanguageLabel(language);
    };

    setLanguage(currentLanguage);

    if (languageToggle) {
        languageToggle.addEventListener('click', () => {
            const nextLanguage = currentLanguage === 'pt' ? 'en' : 'pt';
            setLanguage(nextLanguage);
        });
    }
});


/*=============== SWIPER PROJECTS ===============*/

let swiperProjects = new Swiper(".projects__container", {
    loop: true,
    spaceBetween: 24,

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
    },
    breakpoints: {
        1200: {
            slidesPerView: 2,
            spaceBetween: -56,
        },
    }

});



/*=============== EMAIL JS ===============*/

const contactForm = document.getElementById('contact-form'),
    contactName = document.getElementById('contact-name'),
    contactEmail = document.getElementById('contact-email'),
    contactMsg = document.getElementById('contact-msg'),
    contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
    e.preventDefault()

    if (contactName.value === '' || contactEmail.value === '' || contactMsg.value === '') {

        contactMessage.classList.remove('color-blue')
        contactMessage.classList.add('color-red')

        contactMessage.textContent = t("contact.form_error")
    } else {
        //serviceID, templateID, #form, publicKey
        emailjs.sendForm('service_m8tkbwd', 'template_ex2wubb', '#contact-form', 'uBC7j858YsjR5TekU')
            .then(() => {
                contactMessage.classList.add('color-blue')
                contactMessage.textContent = t("contact.form_success")

                setTimeout(() => {
                    contactMessage.textContent = ''
                }, 5000)
            }, (error) => {
                alert(t("contact.form_error_alert"), error)
            })

        contactName.value = ''
        contactEmail.value = ''
        contactMsg.value = ''
    }
}

contactForm.addEventListener('submit', sendEmail)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/

const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scrollDown = window.scrollY

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']')

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionsClass.classList.add('active-link')
        } else {
            sectionsClass.classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)


/*=============== SHOW SCROLL UP ===============*/

const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up')
    // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
        : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)


/*=============== DARK LIGHT THEME ===============*/

const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

// We validate if the user previously chose a topic
if (selectedTheme) {
    // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
    themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

/*=============== CHANGE BACKGROUND HEADER ===============*/

const scrollHeader = () => {
    const header = document.getElementById('header')
    // When the scroll is greater than 50 viewport height, add the scroll-header class to the header tag
    this.scrollY >= 50 ? header.classList.add('bg-header')
        : header.classList.remove('bg-header')
}
window.addEventListener('scroll', scrollHeader)

/*=============== Popup  ===============*/

document.querySelectorAll('.projects__content').forEach(content => {
    content.addEventListener('click', () => {
        content.classList.toggle('active');
    });
});

/*=============== Qualification  ===============*/

const showMoreBtn = document.getElementById('showMoreBtn');
const qualificationExtras = document.querySelectorAll('.qualification__extra');

if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
        qualificationExtras.forEach(extra => extra.classList.toggle('active'));
        showMoreBtn.textContent = qualificationExtras[0].classList.contains('active')
            ? t("qualification.show_less")
            : t("qualification.show_more");
    });
}

/*=============== Popup  ===============*/

document.addEventListener('DOMContentLoaded', function() {
    const projectContents = document.querySelectorAll('.projects__content');
    const modal = document.getElementById('project-modal');
    const closeModal = modal.querySelector('.projects__modal-close');

    projectContents.forEach(project => {
        project.addEventListener('click', function(e) {
            if (!e.target.closest('.projects__button')) {
                const imgSrc = project.querySelector('.projects__img').src;
                const title = project.querySelector('.projects__title').textContent;
                const subtitle = project.querySelector('.projects__subtitle').textContent;
                const description = project.querySelector('.projects__extra').textContent;
                const advancedDescription = project.querySelector('.projects__advanced-description').textContent;
                const tech = project.querySelector('.projects__tech-list')?.textContent || '';
                const link = project.querySelector('.projects__button').href;

                modal.querySelector('.projects__modal-img').src = imgSrc;
                modal.querySelector('.projects__modal-title').textContent = title;
                modal.querySelector('.projects__modal-subtitle').textContent = subtitle;
                modal.querySelector('.projects__modal-description').textContent = advancedDescription;
                modal.querySelector('.projects__modal-tech').textContent = tech;
                modal.querySelector('.projects__modal-button').href = link;
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; 
            }
        });
    });

    function closeModalFunction() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeModal.addEventListener('click', closeModalFunction);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunction();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModalFunction();
        }
    });
});
