/* Theme Logic */
function toggleTheme() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    document.getElementById('theme-toggle').innerHTML = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

/* Language Logic */
const data = {
    uz: {
        home: "Salom!",
        text: "Men Shaxrizoda — Turonbank hodimi va media sohasiga qiziquvchi brend face-man.",
        about: "Men haqimda",
        aboutText: "Men ko‘pincha brend face va media sohasiga qiziqaman. Instagram yuritishni yoqtiraman. Kreativ yondashuv va muloqot — mening kuchli tomonlarim.",
        edu: "Ta’lim",
        eduText: "Ranch universiteti, Iqtisod yo‘nalishi, 3-kurs",
        exp: "Ish tajribasi",
        expText: "Turonbankda yordamchi agentman (1.5 yil). 2 marta eng yaxshi agent deb topilganman.",
        skills: "Ko‘nikmalar",
        proj: "Loyihalar",
        projText: "Financopedia loyihasi koordinatori. Iqtisodchilar uchun startup platforma. fncp.uz",
        proj2Title: "Shaxmat Musobaqasi",
        proj2Text: "\"Yoshlar ishlari agentligi\" tomonidan tashkil etilgan iqtisodchilar va yoshlar o'rtasidagi musobaqa koordinatori.",
        proj3Title: "Media & Branding",
        proj3Text: "Media sohasidagi loyihalar va shaxsiy brending bo'yicha kreativ ishlar.",
        contact: "Bog‘lanish",

        // Extended keys for premium UI
        navHome: "Bosh sahifa",
        navAbout: "Men haqimda",
        navEdu: "Ta'lim",
        navExp: "Ish",
        navSkills: "Ko'nikmalar",
        navProj: "Loyihalar",
        navContact: "Bog'lanish",
        heroBadge: "Turonbank Jamoasi",
        btnContact: "Bog'lanish",
        btnExplore: "Loyihalar",
        eduInst: "Ranch universiteti",
        expRole: "Yordamchi agent",
        expDesc: "Agentlik sohasida mijozlarga xizmat ko'rsatish va bank mahsulotlarini targ'ib qilish."
    },
    ru: {
        home: "Привет!",
        text: "Я Шахризода — сотрудник Туронбанка и бренд-фейс, увлекающийся медиа-сферой.",
        about: "Обо мне",
        aboutText: "Интересуюсь медиа и личным брендом. Люблю вести Instagram. Креативный подход и общение — мои сильные стороны.",
        edu: "Образование",
        eduText: "Университет Ranch, экономика, 3 курс",
        exp: "Опыт работы",
        expText: "Работаю в Туронбанке 1.5 года. 2 раза признана лучшим агентом.",
        skills: "Навыки",
        proj: "Проекты",
        projText: "Координатор Financopedia. Стартап-платформа для экономистов. fncp.uz",
        proj2Title: "Шахматный Турнир",
        proj2Text: "Координатор соревнований среди экономистов и молодежи, организованных \"Агентством по делам молодежи\".",
        proj3Title: "Медиа и Брендинг",
        proj3Text: "Креативная работа по медиа-проектам и личному брендингу.",
        contact: "Контакты",
        // Extended keys
        navHome: "Главная",
        navAbout: "Обо мне",
        navEdu: "Образование",
        navExp: "Работа",
        navSkills: "Навыки",
        navProj: "Проекты",
        navContact: "Контакты",
        heroBadge: "Команда Туронбанк",
        btnContact: "Связаться",
        btnExplore: "Проекты",
        eduInst: "Университет Ranch",
        expRole: "Ассистент-агент",
        expDesc: "Обслуживание клиентов и продвижение банковских продуктов."
    },
    en: {
        home: "Hello!",
        text: "I am Shaxrizoda — a Turonbank employee and a brand face interested in the media field.",
        about: "About Me",
        aboutText: "I am interested in media and personal branding. I enjoy managing Instagram. Creative approach and communication are my strengths.",
        edu: "Education",
        eduText: "Ranch University, Economics, 3rd year",
        exp: "Experience",
        expText: "Working at Turonbank for 1.5 years. Best agent twice.",
        skills: "Skills",
        proj: "Projects",
        projText: "Financopedia coordinator. Startup platform for economists. fncp.uz",
        proj2Title: "Chess Tournament",
        proj2Text: "Coordinator of the competition among economists and youth organized by the \"Youth Affairs Agency\".",
        proj3Title: "Media & Branding",
        proj3Text: "Creative work on media projects and personal branding.",
        contact: "Contact",
        // Extended keys
        navHome: "Home",
        navAbout: "About",
        navEdu: "Education",
        navExp: "Experience",
        navSkills: "Skills",
        navProj: "Projects",
        navContact: "Contact",
        heroBadge: "Turonbank Team",
        btnContact: "Contact Me",
        btnExplore: "Projects",
        eduInst: "Ranch University",
        expRole: "Assistant Agent",
        expDesc: "Customer service and bank product promotion."
    }
};

function changeLang(lang) {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    
    // Original mappings from user's snippet
    document.getElementById("home-title").innerText = data[lang].home;
    document.getElementById("home-text").innerText = data[lang].text;
    document.getElementById("about-title").innerText = data[lang].about;
    document.getElementById("about-text").innerText = data[lang].aboutText;
    document.getElementById("edu-title").innerText = data[lang].edu;
    document.getElementById("edu-text").innerText = data[lang].eduText;
    document.getElementById("exp-title").innerText = data[lang].exp;
    document.getElementById("exp-text").innerText = data[lang].expText;
    document.getElementById("skills-title").innerText = data[lang].skills;
    document.getElementById("proj-title").innerText = data[lang].proj;
    document.getElementById("proj-text").innerText = data[lang].projText;

    // Added mappings for new projects
    setIfExist('proj2-title', data[lang].proj2Title);
    setIfExist('proj2-text', data[lang].proj2Text);
    setIfExist('proj3-title', data[lang].proj3Title);
    setIfExist('proj3-text', data[lang].proj3Text);

    document.getElementById("contact-title").innerText = data[lang].contact;

    // Premium UI extensions (handling null-checks to avoid errors)
    const setIfExist = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.innerText = val;
    };
    
    // Navigation (using data-key or ID)
    const navLinks = {
        'nav-home': data[lang].navHome,
        'nav-about': data[lang].navAbout,
        'nav-edu': data[lang].navEdu,
        'nav-exp': data[lang].navExp,
        'nav-skills': data[lang].navSkills,
        'nav-proj': data[lang].navProj,
        'nav-contact': data[lang].navContact
    };
    
    for (let [key, val] of Object.entries(navLinks)) {
        const el = document.querySelector(`[data-key="${key}"]`);
        if (el) el.innerText = val;
    }

    setIfExist('hero-badge', data[lang].heroBadge);
    setIfExist('btn-contact', data[lang].btnContact);
    setIfExist('btn-explore', data[lang].btnExplore);
    setIfExist('edu-inst', data[lang].eduInst);
    setIfExist('exp-role', data[lang].expRole);
    setIfExist('exp-desc', data[lang].expDesc);
}

/* Initialization & Scroll Reveal */
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal 
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Load saved preferences
    const savedTheme = localStorage.getItem('theme');
    const savedLang = localStorage.getItem('lang');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        const toggle = document.getElementById('theme-toggle');
        if (toggle) toggle.innerHTML = '☀️';
    }

    if (savedLang) {
        const select = document.getElementById('lang-select');
        if (select) select.value = savedLang;
        changeLang(savedLang);
    }
});

