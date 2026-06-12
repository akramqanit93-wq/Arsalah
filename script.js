(function() {
    'use strict';

    let currentLang = 'ps';
    let siteData = null;

    const DATA_KEY = 'dryfruits_data_utf8_v2';

    const REQUIRED_KEYS = [
        'shopName','navHome','navProducts','navAbout','navContact',
        'heroBadge','heroTitle','heroSubtitle','heroDesc','heroBtn1','heroBtn2',
        'scrollDown','productsBadge','productsTitle','productsDesc',
        'aboutBadge','aboutTitle','aboutText1','aboutText2',
        'aboutF1','aboutF2','aboutF3','aboutF4','expYears',
        'contactBadge','contactTitle','contactDesc',
        'phoneLabel','whatsappLabel','addressLabel','addressText',
        'socialLabel','whatsappChat',
        'formTitle','formNamePlace','formPhonePlace','formMsgPlace','formSend',
        'footerTagline','quickLinks','contactInfo','rights',
        'orderNow','natural','formSuccess','formError'
    ];

    // Validate that a translation object has all required keys
    function isValidTranslations(obj) {
        if (!obj || typeof obj !== 'object') return false;
        for (let i = 0; i < REQUIRED_KEYS.length; i++) {
            if (!(REQUIRED_KEYS[i] in obj)) return false;
        }
        return true;
    }

    // Default data (embedded so it works via file:// protocol)
    var DEFAULT_DATA = {
    "contact": {
        "phone": "0777807942",
        "whatsapp": "93764516549",
        "whatsappDisplay": "0764516549",
        "whatsappLink": "https://wa.me/93764516549",
        "developer": { "name": "Ikramullah Qanit", "phone": "0765883016" }
    },
    "translations": {
        "ps": {
        "shopName": "ارصلاح زوی د وچې میوې پلورنځی",
        "navHome": "کور", "navProducts": "محصولات", "navAbout": "زموږ په اړه", "navContact": "اړیکه",
        "heroBadge": "۱۰۰٪ طبیعي محصولات",
        "heroTitle": "ارصلاح زوی د وچې میوې پلورنځی",
        "heroSubtitle": "ښه راغلاست زموږ د وچې میوې پلورنځي ته",
        "heroDesc": "موږ د لوړ کیفیت، تازه او طبیعي وچې میوې وړاندې کوو. له موږ سره د صحت او خوند تجربه وکړئ.",
        "heroBtn1": "محصولات وګورئ", "heroBtn2": "موږ سره اړیکه",
        "scrollDown": "لاندې لاړ شئ",
        "productsBadge": "زموږ محصولات",
        "productsTitle": "زموږ غوره وچې میوې",
        "productsDesc": "لوړ کیفیت، تازه او طبیعي محصولات - له مستقیم پلورنځي څخه",
        "aboutBadge": "زموږ په اړه",
        "aboutTitle": "ولې موږ غوره یوو؟",
        "aboutText1": "موږ د لوړ کیفیت وچې میوې عرضه کوو. زموږ محصولات له غوره باغونو څخه راټولیږي او په حفظ الصحه شرایطو کې بسته بندي کیږي.",
        "aboutText2": "موږ هڅه کوو چې خپلو پیرودونکو ته تازه، طبیعي او خوندور محصولات وړاندې کړو. باور او رضایت د پیرودونکو زموږ لومړیتوب دی.",
        "aboutF1": "تازه محصولات", "aboutF2": "باوري پلورنځی", "aboutF3": "غوره قیمت", "aboutF4": "طبیعي او صحت مند",
        "expYears": "کلونه تجربه",
        "contactBadge": "اړیکه",
        "contactTitle": "موږ سره اړیکه ونیسئ",
        "contactDesc": "تاسو کولی شئ د لاندې لارو له لارې موږ سره اړیکه ونیسئ",
        "phoneLabel": "ټیلیفون", "whatsappLabel": "WhatsApp", "addressLabel": "پته",
        "addressText": "مندوی مارکیت، تجارتی فیصل شریف، مقابل مارکیت خان ګل",
        "socialLabel": "ټولنیزې رسنۍ",
        "whatsappChat": "په WhatsApp موږ سره خبرې وکړئ",
        "formTitle": "موږ ته پیغام راولېږئ",
        "formNamePlace": "ستاسو نوم",
        "formPhonePlace": "ستاسو د ټیلیفون شمېره",
        "formMsgPlace": "ستاسو پیغام",
        "formSend": "پیغام راولېږئ",
        "footerTagline": "لوړ کیفیت، تازه او طبیعي وچې میوې",
        "quickLinks": "چټکې لینکونه",
        "contactInfo": "اړیکه",
        "rights": "ټول حقونه خوندي دي",
        "orderNow": "اوس یې واخلئ",
        "natural": "طبیعي",
        "formSuccess": "ستاسو پیغام په بریالیتوب سره واستول شو!",
        "formError": "مهرباني وکړئ ټول اړین معلومات ډک کړئ."
        },
        "dr": {
        "shopName": "فروشگاه میوه خشک پسر ارصلاح",
        "navHome": "خانه", "navProducts": "محصولات", "navAbout": "درباره ما", "navContact": "تماس",
        "heroBadge": "محصولات ۱۰۰٪ طبیعی",
        "heroTitle": "فروشگاه میوه خشک پسر ارصلاح",
        "heroSubtitle": "به فروشگاه میوه خشک ما خوش آمدید",
        "heroDesc": "ما میوه خشک با کیفیت عالی، تازه و طبیعی ارائه می‌دهیم. تجربه سلامتی و طعم را با ما تجربه کنید.",
        "heroBtn1": "مشاهده محصولات", "heroBtn2": "تماس با ما",
        "scrollDown": "به پایین بروید",
        "productsBadge": "محصولات ما",
        "productsTitle": "میوه خشک برتر ما",
        "productsDesc": "محصولات با کیفیت بالا، تازه و طبیعی - مستقیماً از فروشگاه",
        "aboutBadge": "درباره ما",
        "aboutTitle": "چرا ما بهترین هستیم؟",
        "aboutText1": "ما میوه خشک با کیفیت عالی ارائه می‌دهیم. محصولات ما از بهترین باغ‌ها جمع‌آوری شده و در شرایط بهداشتی بسته‌بندی می‌شوند.",
        "aboutText2": "ما سعی می‌کنیم به مشتریان خود محصولات تازه، طبیعی و خوشمزه ارائه دهیم. اعتماد و رضایت مشتریان اولویت ما است.",
        "aboutF1": "محصولات تازه", "aboutF2": "فروشگاه معتبر", "aboutF3": "بهترین قیمت", "aboutF4": "طبیعی و سالم",
        "expYears": "سال تجربه",
        "contactBadge": "تماس",
        "contactTitle": "با ما تماس بگیرید",
        "contactDesc": "شما می‌توانید از طریق راه‌های زیر با ما تماس بگیرید",
        "phoneLabel": "تلفن", "whatsappLabel": "واتساپ", "addressLabel": "آدرس",
        "addressText": "مندوی مارکیت، تجارتی فیصل شریف، مقابل مارکیت خان ګل",
        "socialLabel": "شبکه‌های اجتماعی",
        "whatsappChat": "در واتساپ با ما صحبت کنید",
        "formTitle": "برای ما پیام بفرستید",
        "formNamePlace": "نام شما",
        "formPhonePlace": "شماره تلفن شما",
        "formMsgPlace": "پیام شما",
        "formSend": "ارسال پیام",
        "footerTagline": "میوه خشک با کیفیت عالی، تازه و طبیعی",
        "quickLinks": "لینک‌های سریع",
        "contactInfo": "اطلاعات تماس",
        "rights": "تمام حقوق محفوظ است",
        "orderNow": "سفارش دهید",
        "natural": "طبیعی",
        "formSuccess": "پیام شما با موفقیت ارسال شد!",
        "formError": "لطفاً تمام اطلاعات لازم را پر کنید."
        },
        "en": {
        "shopName": "Arsalah's Son Dry Fruits Shop",
        "navHome": "Home", "navProducts": "Products", "navAbout": "About", "navContact": "Contact",
        "heroBadge": "100% Natural Products",
        "heroTitle": "Arsalah's Son Dry Fruits Shop",
        "heroSubtitle": "Welcome to our Dry Fruits Shop",
        "heroDesc": "We offer high quality, fresh and natural dry fruits. Experience health and taste with us.",
        "heroBtn1": "View Products", "heroBtn2": "Contact Us",
        "scrollDown": "Scroll Down",
        "productsBadge": "Our Products",
        "productsTitle": "Our Premium Dry Fruits",
        "productsDesc": "High quality, fresh and natural products - directly from our shop",
        "aboutBadge": "About Us",
        "aboutTitle": "Why Choose Us?",
        "aboutText1": "We provide high quality dry fruits. Our products are collected from the best gardens and packaged in hygienic conditions.",
        "aboutText2": "We strive to offer our customers fresh, natural and delicious products. Trust and customer satisfaction are our priorities.",
        "aboutF1": "Fresh Products", "aboutF2": "Trusted Shop", "aboutF3": "Best Price", "aboutF4": "Natural & Healthy",
        "expYears": "Years Experience",
        "contactBadge": "Contact",
        "contactTitle": "Get In Touch",
        "contactDesc": "You can contact us through the following ways",
        "phoneLabel": "Phone", "whatsappLabel": "WhatsApp", "addressLabel": "Address",
        "addressText": "Mandawi Market, Tijarati Faisal Sharif, Opposite Khan Gul",
        "socialLabel": "Social Media",
        "whatsappChat": "Chat with us on WhatsApp",
        "formTitle": "Send us a Message",
        "formNamePlace": "Your Name",
        "formPhonePlace": "Your Phone Number",
        "formMsgPlace": "Your Message",
        "formSend": "Send Message",
        "footerTagline": "High quality, fresh and natural dry fruits",
        "quickLinks": "Quick Links",
        "contactInfo": "Contact Info",
        "rights": "All Rights Reserved",
        "orderNow": "Order Now",
        "natural": "Natural",
        "formSuccess": "Your message has been sent successfully!",
        "formError": "Please fill in all required fields."
        }
    },
    "products": [
        {
        "id": 1, "img": "بادام.jpg", "price": "۵۰۰ AFN",
        "names": { "ps": "بادام", "dr": "بادام", "en": "Almonds" },
        "descs": { "ps": "تازه او خوندور بادام، د صحت لپاره ډېر ګټور", "dr": "بادام تازه و خوشمزه، بسیار مفید برای سلامتی", "en": "Fresh and delicious almonds, very beneficial for health" }
        },
        {
        "id": 2, "img": "انجیر.jpg", "price": "۶۰۰ AFN",
        "names": { "ps": "انجیر", "dr": "انجیر", "en": "Figs" },
        "descs": { "ps": "طبیعي انجیر، ډېر خوندور او مغذي", "dr": "انجیر طبیعی، بسیار خوشمزه و مغذی", "en": "Natural figs, very tasty and nutritious" }
        },
        {
        "id": 3, "img": "چهارمغز.jpg", "price": "۷۰۰ AFN",
        "names": { "ps": "چهارمغز", "dr": "چهارمغز", "en": "Walnuts" },
        "descs": { "ps": "لوړ کیفیت چهارمغز، د دماغ او زړه د صحت لپاره ګټور", "dr": "چهارمغز با کیفیت بالا، مفید برای سلامت مغز و قلب", "en": "High quality walnuts, beneficial for brain and heart health" }
        },
        {
        "id": 4, "img": "ممیز۱.jpg", "price": "۴۰۰ AFN",
        "names": { "ps": "ممیز", "dr": "کشمش", "en": "Raisins" },
        "descs": { "ps": "خوږ او تازه ممیز، د انرژۍ ښه سرچینه", "dr": "کشمش شیرین و تازه، منبع خوب انرژی", "en": "Sweet and fresh raisins, great source of energy" }
        }
    ]
    };

    // Deep-merge: adminData overrides DEFAULT_DATA, missing keys filled from defaults
    function mergeData(adminData) {
        var merged = JSON.parse(JSON.stringify(DEFAULT_DATA));
        if (!adminData || !adminData.translations || !adminData.products) return merged;

        // Merge contact
        if (adminData.contact) {
            for (var k in adminData.contact) {
                if (adminData.contact.hasOwnProperty(k)) {
                    merged.contact[k] = adminData.contact[k];
                }
            }
        }

        // Merge translations (each lang, each key)
        var langs = ['ps', 'dr', 'en'];
        for (var li = 0; li < langs.length; li++) {
            var l = langs[li];
            if (adminData.translations[l]) {
                for (var ki = 0; ki < REQUIRED_KEYS.length; ki++) {
                    var key = REQUIRED_KEYS[ki];
                    if (key in adminData.translations[l]) {
                        merged.translations[l][key] = adminData.translations[l][key];
                    }
                }
            }
        }

        // Merge products (preserve admin values, fill missing fields from defaults)
        if (adminData.products && adminData.products.length > 0) {
            for (var pi = 0; pi < adminData.products.length && pi < merged.products.length; pi++) {
                var ap = adminData.products[pi];
                var mp = merged.products[pi];
                for (var pk in mp) {
                    if (mp.hasOwnProperty(pk) && pk !== 'names' && pk !== 'descs') {
                        if (ap[pk] !== undefined) mp[pk] = ap[pk];
                    }
                }
                // Merge names
                if (ap.names) {
                    for (var nl in ap.names) {
                        if (ap.names.hasOwnProperty(nl)) mp.names[nl] = ap.names[nl];
                    }
                }
                // Merge descs
                if (ap.descs) {
                    for (var dl in ap.descs) {
                        if (ap.descs.hasOwnProperty(dl)) mp.descs[dl] = ap.descs[dl];
                    }
                }
            }
        }

        return merged;
    }

    // Load data - merge localStorage admin data with embedded defaults
    function loadData() {
        try {
            var saved = localStorage.getItem(DATA_KEY);
            if (saved) {
                var parsed = JSON.parse(saved);
                var merged = mergeData(parsed);
                siteData = merged;
                return Promise.resolve(merged);
            }
        } catch (e) {
            console.warn('loadData: error reading localStorage:', e);
        }

        siteData = JSON.parse(JSON.stringify(DEFAULT_DATA));
        return Promise.resolve(siteData);
    }

    // ========== RENDER PRODUCTS ==========
    function renderProducts() {
        const grid = document.getElementById('productsGrid');
        if (!grid || !siteData) return;
        const prods = siteData.products || [];
        const t = siteData.translations[currentLang] || {};
        const waLink = (siteData.contact && siteData.contact.whatsappLink) || 'https://wa.me/93764516549';

        grid.innerHTML = prods.map(p => {
            const name = (p.names && p.names[currentLang]) || '';
            const desc = (p.descs && p.descs[currentLang]) || '';
            const img = p.img || '';
            const en = (p.names && p.names.en) || '';
            return `<div class="product-card fade-in">
                <div class="product-image">
                    <img src="${img}" alt="${name}" loading="lazy" onerror="this.outerHTML='<div class=\\'img-placeholder\\'><i class=\\'fas fa-image\\'></i></div>'">
                    <span class="product-badge">${t.natural || ''}</span>
                </div>
                <div class="product-body">
                    <h3>${name}</h3>
                    <div class="product-name-en">${en}</div>
                    <div class="product-price">${p.price || ''}</div>
                    <p>${desc}</p>
                    <a href="${waLink}?text=${encodeURIComponent('I want to order ' + name)}" target="_blank" class="product-order">
                        <i class="fab fa-whatsapp"></i> ${t.orderNow || 'Order Now'}
                    </a>
                </div>
            </div>`;
        }).join('');
    }

    // ========== LANGUAGE SWITCH ==========
    window.switchLanguage = function(lang) {
        try {
            if (!siteData) { console.warn('switchLanguage: siteData is null'); return; }
            const t = siteData.translations[lang];
            if (!t) { console.warn('switchLanguage: no translations for', lang); return; }

            console.log('switchLanguage: switching to', lang, '→ found', Object.keys(t).length, 'keys');

            currentLang = lang;
            document.documentElement.lang = lang;
            document.documentElement.dir = (lang === 'ps' || lang === 'dr') ? 'rtl' : 'ltr';

            // Update all [data-i18n] text
            const i18nEls = document.querySelectorAll('[data-i18n]');
            console.log('switchLanguage: updating', i18nEls.length, 'data-i18n elements');
            i18nEls.forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (t[key] !== undefined) {
                    el.textContent = t[key];
                } else {
                    console.warn('switchLanguage: missing key', key, 'for lang', lang);
                }
            });

            // Update placeholders
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (t[key] !== undefined) {
                    el.placeholder = t[key];
                } else {
                    console.warn('switchLanguage: missing placeholder key', key, 'for lang', lang);
                }
            });

            // Rebuild product cards
            renderProducts();

            // Re-observe fade-in
            setTimeout(() => {
                document.querySelectorAll('.products-grid .fade-in:not(.visible)').forEach(el => {
                    if (window.fadeObserver) window.fadeObserver.observe(el);
                });
            }, 100);

            // Toggle active button
            document.querySelectorAll('.lang-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.lang === lang);
            });

            // RTL support
            document.body.style.direction = document.documentElement.dir;
            document.body.style.textAlign = document.documentElement.dir === 'rtl' ? 'right' : 'left';

            // Update address from data
            const addrEls = document.querySelectorAll('[data-contact="address"]');
            if (t.addressText) addrEls.forEach(el => el.textContent = t.addressText);

            console.log('switchLanguage: done →', lang);
        } catch (e) {
            console.error('switchLanguage error:', e);
        }
    };

    // ========== SET CONTACT ==========
    function setContact() {
        if (!siteData || !siteData.contact) return;
        const c = siteData.contact;
        document.querySelectorAll('[data-contact="phone"]').forEach(el => {
            if (el.tagName === 'A') el.href = 'tel:' + c.phone;
            el.textContent = c.phone;
        });
        document.querySelectorAll('[data-contact="whatsapp"]').forEach(el => {
            if (el.tagName === 'A') el.href = 'https://wa.me/' + c.whatsapp;
            el.textContent = c.whatsappDisplay || c.whatsapp;
        });
        document.querySelectorAll('[data-contact="wa-link"]').forEach(el => {
            el.href = c.whatsappLink;
        });
        document.querySelectorAll('[data-contact="tel-icon"]').forEach(el => {
            el.href = 'tel:' + c.phone;
        });
    }

    // ========== VISITOR ==========
    function trackVisitor() {
        const k = 'dryfruits_visits';
        localStorage.setItem(k, (parseInt(localStorage.getItem(k) || '0', 10) + 1));
        fetch('https://api.countapi.xyz/hit/arsalah-dry-fruits/visits').catch(() => {});
    }

    // ========== NAV ==========
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    document.querySelectorAll('.nav-link').forEach(l => {
        l.addEventListener('click', () => {
            if (navToggle) navToggle.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });

    // Scroll navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Active link
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let cur = '';
        sections.forEach(s => { if (window.scrollY >= s.offsetTop - 150) cur = s.getAttribute('id'); });
        document.querySelectorAll('.nav-link').forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + cur);
        });
    });

    // ========== BACK TO TOP ==========
    const btt = document.getElementById('backToTop');
    if (btt) {
        window.addEventListener('scroll', () => btt.classList.toggle('visible', window.scrollY > 500));
        btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // ========== FADE OBSERVER ==========
    window.fadeObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in').forEach(el => window.fadeObserver.observe(el));

    // ========== CONTACT FORM ==========
    const cf = document.getElementById('contactForm');
    const fs = document.getElementById('formStatus');
    if (cf && fs) {
        cf.addEventListener('submit', function(e) {
            e.preventDefault();
            const t = siteData ? siteData.translations[currentLang] : {};
            const name = document.getElementById('formName').value.trim();
            const phone = document.getElementById('formPhone').value.trim();
            const msg = document.getElementById('formMessage').value.trim();
            if (!name || !phone || !msg) {
                fs.textContent = t.formError || 'Please fill all fields';
                fs.className = 'form-status error'; fs.style.display = 'block';
                return;
            }
            const btn = this.querySelector('button[type="submit"]');
            const orig = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + (t.formSend || 'Sending');
            btn.disabled = true;
            const wa = (siteData && siteData.contact) ? siteData.contact.whatsappLink : 'https://wa.me/93764516549';
            setTimeout(() => {
                fs.textContent = t.formSuccess || 'Sent!';
                fs.className = 'form-status success'; fs.style.display = 'block';
                this.reset(); btn.innerHTML = orig; btn.disabled = false;
                window.open(wa + '?text=Name:%20' + encodeURIComponent(name) + '%0APhone:%20' + encodeURIComponent(phone) + '%0AMessage:%20' + encodeURIComponent(msg), '_blank');
                setTimeout(() => fs.style.display = 'none', 5000);
            }, 1000);
        });
    }

    // ========== LANGUAGE BUTTONS ==========
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (siteData) window.switchLanguage(this.dataset.lang);
        });
    });

    // ========== SCROLL PROGRESS BAR ==========
    const bar = document.createElement('div');
    bar.id = 'scrollProgress';
    bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,var(--gold),var(--gold-light));z-index:1001;transition:width 0.1s;width:0';
    document.body.appendChild(bar);
    window.addEventListener('scroll', () => {
        const h = document.documentElement;
        bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    });

    // ========== DEBUG ==========
    window.debugLanguage = function() {
        console.log('currentLang:', currentLang);
        console.log('siteData:', siteData);
        if (siteData) {
            console.log('translations keys:', Object.keys(siteData.translations));
            for (const l of ['ps', 'dr', 'en']) {
                const t = siteData.translations[l];
                console.log(l + ':', t ? Object.keys(t).length + ' keys' : 'MISSING');
            }
        }
        document.querySelectorAll('[data-i18n]').forEach(el => {
            console.log('i18n:', el.getAttribute('data-i18n'), '→', el.textContent.slice(0, 40));
        });
    };
    window.forceReloadData = function() {
        localStorage.removeItem(DATA_KEY);
        location.reload();
    };

    // ========== INIT ==========
    loadData().then(d => {
        siteData = d;
        window.switchLanguage('ps');
        setContact();
        trackVisitor();
        console.log('init complete. Use window.debugLanguage() to inspect.');
    });

})();
