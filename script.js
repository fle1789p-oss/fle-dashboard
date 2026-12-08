const TRANSLATIONS = {
    fr: {
        appTitle: "Référentiel de Programmes",
        selectionPrompt: "Sélectionnez un contenu…",
        notAvailable: "Le contenu n'est pas encore disponible pour",
        contentInFrench: "Contenu affiché en français (langue source du référentiel).",
        langName: "Français",
        aptitudeNames: {
            'Compréhension orale': 'Compréhension orale',
            'Compréhension écrite': 'Compréhension écrite',
            'Expression orale': 'Expression orale',
            'Interaction orale': 'Interaction orale',
            'Expression écrite': 'Expression écrite'
        },
        contentNames: {
            'savoir-faire': 'Savoir-faire',
            'actes-de-parole': 'Actes de parole',
            'grammaire': 'Contenus grammaticaux',
            'lexique': 'Lexique',
            'socioculturel': 'Socioculturel',
            'supports': 'Type de supports'
        }
    },
    en: {
        appTitle: "Program Framework",
        selectionPrompt: "Select a content…",
        notAvailable: "Content is not yet available for",
        contentInFrench: "Content shown in French (source language of the framework).",
        langName: "English",
        aptitudeNames: {
            'Compréhension orale': 'Oral comprehension',
            'Compréhension écrite': 'Written comprehension',
            'Expression orale': 'Oral expression',
            'Interaction orale': 'Oral interaction',
            'Expression écrite': 'Written expression'
        },
        contentNames: {
            'savoir-faire': 'Know-how',
            'actes-de-parole': 'Speech acts',
            'grammaire': 'Grammar',
            'lexique': 'Vocabulary',
            'socioculturel': 'Sociocultural',
            'supports': 'Material types'
        }
    },
    fa: {
        appTitle: "چارچوب برنامه‌ها",
        selectionPrompt: "یک محتوا انتخاب کنید…",
        notAvailable: "محتوا هنوز برای این بخش موجود نیست:",
        contentInFrench: "محتوا به زبان فرانسوی نمایش داده می‌شود (زبان اصلی کتاب).",
        langName: "فارسی",
        aptitudeNames: {
            'Compréhension orale': 'درک شنیداری',
            'Compréhension écrite': 'درک نوشتاری',
            'Expression orale': 'بیان شفاهی',
            'Interaction orale': 'تعامل شفاهی',
            'Expression écrite': 'بیان نوشتاری'
        },
        contentNames: {
            'savoir-faire': 'توانایی‌ها',
            'actes-de-parole': 'کنش‌های گفتاری',
            'grammaire': 'دستور زبان',
            'lexique': 'واژگان',
            'socioculturel': 'اجتماعی-فرهنگی',
            'supports': 'انواع منابع'
        }
    },
    tr: {
        appTitle: "Program Çerçevesi",
        selectionPrompt: "Bir içerik seçin…",
        notAvailable: "İçerik henüz mevcut değil:",
        contentInFrench: "İçerik Fransızca gösterilmektedir (kitabın kaynak dili).",
        langName: "Türkçe",
        aptitudeNames: {
            'Compréhension orale': 'Sözlü anlama',
            'Compréhension écrite': 'Yazılı anlama',
            'Expression orale': 'Sözlü ifade',
            'Interaction orale': 'Sözlü etkileşim',
            'Expression écrite': 'Yazılı ifade'
        },
        contentNames: {
            'savoir-faire': 'Yapabilme',
            'actes-de-parole': 'Söz edimleri',
            'grammaire': 'Dilbilgisi',
            'lexique': 'Sözcük bilgisi',
            'socioculturel': 'Sosyokültürel',
            'supports': 'Materyal türleri'
        }
    }
};

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const APTITUDE_KEYS = [
    'Compréhension orale',
    'Compréhension écrite',
    'Expression orale',
    'Interaction orale',
    'Expression écrite'
];
const CONTENT_KEYS = [
    'savoir-faire',
    'actes-de-parole',
    'grammaire',
    'lexique',
    'socioculturel',
    'supports'
];

let currentLang = 'fr';
let currentSel = { level: null, apt: null, content: null };
const openLevels = new Set(['A1']);
const openApts = new Set();

/* ====== تم شب/روز ====== */
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    document.getElementById('theme-toggle').innerText = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}
function loadTheme() {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark');
        document.getElementById('theme-toggle').innerText = '☀️';
    }
}

/* ====== دراپ‌داون زبان ====== */
function toggleLangMenu(event) {
    event.stopPropagation();
    document.getElementById('lang-dropdown').classList.toggle('open');
}
// بستن دراپ‌داون با کلیک بیرون
document.addEventListener('click', (e) => {
    const dd = document.getElementById('lang-dropdown');
    if (dd && !dd.contains(e.target)) {
        dd.classList.remove('open');
    }
});

/* ====== تغییر زبان ====== */
function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'fa') ? 'rtl' : 'ltr';

    // برچسب دکمه زبان
    document.getElementById('current-lang-label').innerText = TRANSLATIONS[lang].langName;

    // فعال کردن آیتم در منو
    document.querySelectorAll('#lang-menu button').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === lang);
    });

    // بستن منو
    document.getElementById('lang-dropdown').classList.remove('open');

    // ترجمه‌ها
    document.getElementById('app-title').innerText = TRANSLATIONS[lang].appTitle;
    buildTree();

    if (currentSel.apt && currentSel.content) {
        showContent(currentSel.level, currentSel.apt, currentSel.content);
    } else {
        document.getElementById('page-title').innerText = TRANSLATIONS[lang].selectionPrompt;
        document.getElementById('content-area').innerHTML = '';
    }
}

function loadLang() {
    const saved = localStorage.getItem('lang');
    if (saved && TRANSLATIONS[saved]) currentLang = saved;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = (currentLang === 'fa') ? 'rtl' : 'ltr';
    document.getElementById('current-lang-label').innerText = TRANSLATIONS[currentLang].langName;
    document.querySelectorAll('#lang-menu button').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === currentLang);
    });
    document.getElementById('app-title').innerText = TRANSLATIONS[currentLang].appTitle;
}

/* ====== ساخت درخت ====== */
function buildTree() {
    const aside = document.getElementById('tree');
    aside.innerHTML = '';
    const T = TRANSLATIONS[currentLang];

    LEVELS.forEach(level => {
        const levelDiv = document.createElement('div');
        levelDiv.className = 'tree-level';
        if (openLevels.has(level)) levelDiv.classList.add('open');

        const levelBtn = document.createElement('button');
        levelBtn.innerText = level;
        levelBtn.onclick = () => {
            if (openLevels.has(level)) {
                openLevels.delete(level);
                levelDiv.classList.remove('open');
            } else {
                openLevels.add(level);
                levelDiv.classList.add('open');
            }
        };
        levelDiv.appendChild(levelBtn);

        const aptDiv = document.createElement('div');
        aptDiv.className = 'tree-aptitudes';

        APTITUDE_KEYS.forEach(aptKey => {
            const aptFullKey = `${level}::${aptKey}`;
            const item = document.createElement('div');
            item.className = 'tree-apt';
            if (openApts.has(aptFullKey)) item.classList.add('open');

            const btn = document.createElement('button');
            btn.innerText = T.aptitudeNames[aptKey];
            btn.onclick = () => {
                if (openApts.has(aptFullKey)) {
                    openApts.delete(aptFullKey);
                    item.classList.remove('open');
                } else {
                    openApts.add(aptFullKey);
                    item.classList.add('open');
                }
            };
            item.appendChild(btn);

            const contDiv = document.createElement('div');
            contDiv.className = 'tree-contents';

            CONTENT_KEYS.forEach(contentKey => {
                const cbtn = document.createElement('button');
                cbtn.innerText = T.contentNames[contentKey];
                if (currentSel.level === level && currentSel.apt === aptKey && currentSel.content === contentKey) {
                    cbtn.classList.add('active');
                }
                cbtn.onclick = () => {
                    document.querySelectorAll('.tree-contents button').forEach(b => b.classList.remove('active'));
                    cbtn.classList.add('active');
                    currentSel = { level, apt: aptKey, content: contentKey };
                    showContent(level, aptKey, contentKey);
                };
                contDiv.appendChild(cbtn);
            });

            item.appendChild(contDiv);
            aptDiv.appendChild(item);
        });

        levelDiv.appendChild(aptDiv);
        aside.appendChild(levelDiv);
    });
}

/* ====== نمایش محتوا ====== */
function showContent(level, apt, contentKey) {
    const T = TRANSLATIONS[currentLang];
    const title = document.getElementById('page-title');
    const area = document.getElementById('content-area');

    title.innerText = `${level} — ${T.aptitudeNames[apt]} — ${T.contentNames[contentKey]}`;

    let data = null;
    try { data = database[level][apt][contentKey]; } catch (e) {}

    let dataArray = null;
    let isTranslated = false;
    if (Array.isArray(data)) {
        dataArray = data;
    } else if (data && typeof data === 'object') {
        if (data[currentLang]) { dataArray = data[currentLang]; isTranslated = true; }
        else if (data.fr) { dataArray = data.fr; }
        else { dataArray = Object.values(data)[0] || null; }
    }

    if (dataArray && dataArray.length > 0) {
        let html = '';
        if (currentLang !== 'fr' && !isTranslated) {
            html += `<p class="lang-note">📖 ${T.contentInFrench}</p>`;
        }
        html += '<ul>';
        dataArray.forEach(item => { html += `<li>${item}</li>`; });
        html += '</ul>';
        area.innerHTML = html;
    } else {
        area.innerHTML = `<p class="empty-msg">${T.notAvailable} ${level} — ${T.aptitudeNames[apt]} — ${T.contentNames[contentKey]}.</p>`;
    }
}

/* ====== شروع ====== */
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    loadLang();
    buildTree();
});
