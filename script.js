// ══════════════════════════════════════════════════════════
//  HOMEM MÉDIO DE PORTUGAL — Quiz Engine (Normal + Cristão)
// ══════════════════════════════════════════════════════════

// ── NORMAL QUESTIONS ──
const QUESTIONS_NORMAL = [
    {
        id: "idade",
        title: "Qual é a tua idade?",
        desc: "A idade é usada para ajustar todas as expectativas.",
        type: "slider",
        min: 16, max: 65, step: 1, default: 25, unit: "anos"
    },
    {
        id: "bodycount",
        title: "Qual é o teu body count?",
        desc: "Número de pessoas com quem já fizeste o amor (inclui mulheres e homens).",
        type: "number",
        placeholder: "Ex: 5",
        suffix: "parceiros/as"
    },
    {
        id: "treino",
        title: "Treinas com que frequência?",
        desc: "Exercício físico regular (ginásio, desporto, etc).",
        type: "options",
        options: [
            { label: "Não treino", icon: "🛋️", value: 0 },
            { label: "3x por semana", icon: "💪", value: 3 },
            { label: "6x por semana", icon: "🔥", value: 6 },
            { label: "Não treino, mas vivo uma vida saudável", icon: "🥗", value: 1 }
        ]
    },
    {
        id: "proposito",
        title: "Sabes o que queres seguir na tua vida?",
        desc: "Tens um propósito, um plano ou uma direção clara?",
        type: "options",
        options: [
            { label: "Não faço ideia", icon: "😶", value: 0 },
            { label: "Tenho uma vaga ideia", icon: "🤔", value: 1 },
            { label: "Sim, tenho um plano claro", icon: "🎯", value: 2 }
        ]
    },
    {
        id: "barras",
        title: "Quantas barras fixas consegues fazer?",
        desc: "Pull-ups seguidas, sem kipping. O target muda conforme a tua idade.",
        type: "slider",
        min: 0, max: 30, step: 1, default: 0, unit: "barras"
    },
    {
        id: "salario",
        title: "Qual é o teu salário líquido mensal?",
        desc: "Comparado com a média para a tua faixa etária.",
        type: "number",
        placeholder: "Ex: 1200",
        suffix: "€ / mês"
    },
    {
        id: "ingles",
        title: "Sabes falar inglês?",
        desc: "Comunicação em inglês no dia a dia ou trabalho.",
        type: "options",
        options: [
            { label: "Não sei / muito básico", icon: "🚫", value: 0 },
            { label: "Intermédio — desenrasco-me", icon: "🗣️", value: 1 },
            { label: "Fluente / Avançado", icon: "🌍", value: 2 }
        ]
    },
    {
        id: "leitura",
        title: "Quantos livros leste no último ano?",
        desc: "Portugueses leem em média ~1 a 2 livros por ano.",
        type: "slider",
        min: 0, max: 30, step: 1, default: 0, unit: "livros"
    },
    {
        id: "poupanca",
        title: "Consegues poupar ou investir dinheiro todos os meses?",
        desc: "Poupança e investimento são sinais de disciplina financeira.",
        type: "options",
        options: [
            { label: "Não, gasto tudo", icon: "💸", value: 0 },
            { label: "Às vezes, depende do mês", icon: "🤷", value: 1 },
            { label: "Sim, poupo sempre", icon: "🏦", value: 2 },
            { label: "Poupo e invisto ativamente", icon: "📈", value: 3 }
        ]
    },
    {
        id: "social",
        title: "Quanto tempo passas no telemóvel por dia (redes sociais)?",
        desc: "A média em Portugal ronda as 2–3 horas diárias.",
        type: "options",
        options: [
            { label: "Mais de 4 horas", icon: "📱", value: 0 },
            { label: "2 a 4 horas", icon: "⏳", value: 1 },
            { label: "Menos de 2 horas", icon: "⚡", value: 2 }
        ]
    }
];

// ── CHRISTIAN QUESTIONS ──
const QUESTIONS_CHRISTIAN = [
    {
        id: "idade",
        title: "Qual é a tua idade?",
        desc: "A idade é usada para ajustar as expectativas à tua fase de vida.",
        type: "slider",
        min: 16, max: 65, step: 1, default: 25, unit: "anos"
    },
    {
        id: "bodycount",
        title: "Qual é o teu body count?",
        desc: "Número de pessoas com quem já tiveste relações íntimas (inclui mulheres e homens). A pureza sexual é um valor bíblico central.",
        type: "number",
        placeholder: "Ex: 1",
        suffix: "parceiros/as"
    },
    {
        id: "fe",
        title: "Como está a tua relação com Deus?",
        desc: "\"Buscai primeiro o Reino de Deus\" — Mateus 6:33",
        type: "options",
        options: [
            { label: "Afastado — não pratico", icon: "😔", value: 0 },
            { label: "Vou à igreja de vez em quando", icon: "⛪", value: 1 },
            { label: "Pratico a fé regularmente (missa, oração, estudo bíblico)", icon: "🙏", value: 2 },
            { label: "Deus é o centro da minha vida", icon: "✝️", value: 3 }
        ]
    },
    {
        id: "oracao",
        title: "Com que frequência rezas ou fazes oração?",
        desc: "\"Orai sem cessar\" — 1 Tessalonicenses 5:17",
        type: "options",
        options: [
            { label: "Nunca ou quase nunca", icon: "🚫", value: 0 },
            { label: "Só quando preciso de algo", icon: "🤲", value: 1 },
            { label: "Algumas vezes por semana", icon: "📿", value: 2 },
            { label: "Todos os dias", icon: "🕊️", value: 3 }
        ]
    },
    {
        id: "biblia",
        title: "Lês a Bíblia com que frequência?",
        desc: "\"A tua palavra é lâmpada para os meus pés\" — Salmo 119:105",
        type: "options",
        options: [
            { label: "Nunca leio", icon: "📕", value: 0 },
            { label: "Raramente", icon: "📖", value: 1 },
            { label: "Algumas vezes por semana", icon: "📗", value: 2 },
            { label: "Todos os dias", icon: "✨", value: 3 }
        ]
    },
    {
        id: "treino",
        title: "Cuidas do teu corpo — o templo de Deus?",
        desc: "\"O vosso corpo é templo do Espírito Santo\" — 1 Coríntios 6:19",
        type: "options",
        options: [
            { label: "Não cuido da minha saúde", icon: "🛋️", value: 0 },
            { label: "Não treino, mas vivo uma vida saudável", icon: "🥗", value: 1 },
            { label: "Treino 3x por semana", icon: "💪", value: 2 },
            { label: "Treino 6x por semana", icon: "🔥", value: 3 }
        ]
    },
    {
        id: "salario",
        title: "Qual é o teu salário líquido mensal?",
        desc: "\"O trabalhador é digno do seu salário\" — Lucas 10:7. Estabilidade financeira para cuidar da família.",
        type: "number",
        placeholder: "Ex: 1200",
        suffix: "€ / mês"
    },
    {
        id: "poupanca",
        title: "Tens disciplina financeira?",
        desc: "\"O homem prudente vê o perigo e protege-se\" — Provérbios 27:12",
        type: "options",
        options: [
            { label: "Não, gasto tudo", icon: "💸", value: 0 },
            { label: "Às vezes poupo", icon: "🤷", value: 1 },
            { label: "Poupo todos os meses", icon: "🏦", value: 2 },
            { label: "Poupo e invisto para o futuro", icon: "📈", value: 3 }
        ]
    },
    {
        id: "servico",
        title: "Serves a tua comunidade ou os outros?",
        desc: "\"Quem quiser ser grande entre vós, seja vosso servo\" — Mateus 20:26",
        type: "options",
        options: [
            { label: "Não, vivo para mim", icon: "😶", value: 0 },
            { label: "De vez em quando ajudo", icon: "🤝", value: 1 },
            { label: "Sim, faço voluntariado ou sirvo na igreja", icon: "🫶", value: 2 },
            { label: "Sirvo regularmente — é parte de quem sou", icon: "⭐", value: 3 }
        ]
    },
    {
        id: "perdao",
        title: "Guardas rancor ou consegues perdoar?",
        desc: "\"Perdoai e sereis perdoados\" — Lucas 6:37",
        type: "options",
        options: [
            { label: "Guardo rancor facilmente", icon: "😤", value: 0 },
            { label: "Perdoo, mas custa-me", icon: "🤔", value: 1 },
            { label: "Perdoo com facilidade, como Cristo ensinou", icon: "🕊️", value: 2 }
        ]
    }
];

// ── State ──
let currentMode = "normal"; // "normal" | "christian"
let currentQuestion = 0;
let answers = {};

function getQuestions() {
    return currentMode === "christian" ? QUESTIONS_CHRISTIAN : QUESTIONS_NORMAL;
}

// ── DOM ──
const $ = (sel) => document.querySelector(sel);
const screens = {
    landing: $("#landing"),
    quiz: $("#quiz"),
    loading: $("#loading"),
    results: $("#results")
};

// ── Navigation helpers ──
function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove("active"));
    screens[name].classList.add("active");
}

function updateProgress() {
    const questions = getQuestions();
    const pct = ((currentQuestion + 1) / questions.length) * 100;
    $("#progressFill").style.width = pct + "%";
    $("#currentQ").textContent = currentQuestion + 1;
    $("#totalQ").textContent = questions.length;
}

// ── Render a question ──
function renderQuestion() {
    const questions = getQuestions();
    const q = questions[currentQuestion];

    const badgeClass = currentMode === "christian" ? "mode-badge-christian" : "mode-badge-normal";
    const badgeText = currentMode === "christian" ? "✝️ Modo Cristão" : "🇵🇹 Modo Normal";

    let html = `<div class="mode-badge ${badgeClass}">${badgeText}</div>`;
    html += `<h2 class="question-title">${q.title}</h2>`;
    if (q.desc) html += `<p class="question-desc">${q.desc}</p>`;

    if (q.type === "number") {
        const val = answers[q.id] !== undefined ? answers[q.id] : "";
        html += `<input type="number" class="input-number" id="qInput" placeholder="${q.placeholder}" value="${val}" min="0" inputmode="numeric">`;
        if (q.suffix) html += `<p class="input-suffix">${q.suffix}</p>`;
    }
    else if (q.type === "slider") {
        const val = answers[q.id] !== undefined ? answers[q.id] : q.default;
        html += `<div class="slider-container">
            <div class="slider-value"><span id="sliderVal">${val}</span> <span class="slider-unit">${q.unit}</span></div>
            <input type="range" id="qSlider" min="${q.min}" max="${q.max}" step="${q.step}" value="${val}">
            <div class="slider-labels"><span>${q.min}</span><span>${q.max}</span></div>
        </div>`;
    }
    else if (q.type === "options") {
        html += `<div class="options-grid">`;
        q.options.forEach((opt, i) => {
            const sel = answers[q.id] === opt.value ? "selected" : "";
            html += `<button class="option-btn ${sel}" data-value="${opt.value}" data-idx="${i}">
                <span class="option-icon">${opt.icon}</span> ${opt.label}
            </button>`;
        });
        html += `</div>`;
    }

    $("#questionContainer").innerHTML = html;
    updateProgress();

    // Attach listeners
    if (q.type === "number") {
        const input = $("#qInput");
        input.addEventListener("input", () => {
            answers[q.id] = parseFloat(input.value) || 0;
        });
        input.focus();
    }
    else if (q.type === "slider") {
        const slider = $("#qSlider");
        slider.addEventListener("input", () => {
            answers[q.id] = parseInt(slider.value);
            $("#sliderVal").textContent = slider.value;
        });
        if (answers[q.id] === undefined) answers[q.id] = q.default;
    }
    else if (q.type === "options") {
        document.querySelectorAll(".option-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
                btn.classList.add("selected");
                answers[q.id] = parseInt(btn.dataset.value);
            });
        });
    }

    // Nav buttons
    $("#btnPrev").disabled = currentQuestion === 0;
    const isLast = currentQuestion === questions.length - 1;
    $("#btnNext").textContent = isLast ? "Ver Resultado" : "Próxima →";
}

function canProceed() {
    const questions = getQuestions();
    const q = questions[currentQuestion];
    if (q.type === "slider") return true;
    return answers[q.id] !== undefined && answers[q.id] !== "";
}

// ══════════════════════════════════════════════════════════
//  AGE BRACKET HELPER
// ══════════════════════════════════════════════════════════
function getAgeBracket(age) {
    if (age <= 21) return "muito-jovem";
    if (age <= 24) return "jovem";
    if (age <= 29) return "jovem-adulto";
    if (age <= 35) return "adulto";
    if (age <= 44) return "adulto-pleno";
    return "senior";
}

// ══════════════════════════════════════════════════════════
//  NORMAL SCORING ENGINE — Expectativas realistas PT
// ══════════════════════════════════════════════════════════
function computeNormalResults() {
    const a = answers;
    let score = 0;
    let positives = [];
    let negatives = [];

    const age = a.idade || 25;
    const bracket = getAgeBracket(age);

    // ── BODY COUNT ──
    // Realidade: aos 20 muitos têm 0-2, aos 30 a média é 4-6
    const bc = a.bodycount || 0;
    const bcRef = {
        "muito-jovem": { zero: 0, low: 1, avg: 2, high: 4 },
        "jovem":       { zero: 0, low: 1, avg: 3, high: 6 },
        "jovem-adulto":{ zero: 0, low: 2, avg: 4, high: 8 },
        "adulto":      { zero: 0, low: 2, avg: 6, high: 12 },
        "adulto-pleno":{ zero: 0, low: 3, avg: 7, high: 15 },
        "senior":      { zero: 0, low: 3, avg: 8, high: 15 }
    }[bracket];

    if (bc >= bcRef.high) {
        score += 8;
        positives.push(`Body count de ${bc} — bem acima da média para quem tem ${age} anos`);
    } else if (bc >= bcRef.avg) {
        score += 7;
        positives.push(`Body count de ${bc} — na média ou acima para ${age} anos`);
    } else if (bc >= bcRef.low) {
        score += 5;
        if (bracket === "muito-jovem" || bracket === "jovem") {
            positives.push(`Body count de ${bc} — perfeitamente normal para os teus ${age} anos`);
        } else {
            positives.push(`Body count de ${bc} — um pouco abaixo da média, mas nada de grave`);
        }
    } else {
        // bc === 0
        if (bracket === "muito-jovem") {
            score += 5;
            positives.push("Body count a zero — tens 16-21 anos, é completamente normal, a maioria está igual");
        } else if (bracket === "jovem") {
            score += 4;
            positives.push("Body count a zero aos " + age + " — mais comum do que pensas, não stresses");
        } else if (bracket === "jovem-adulto") {
            score += 2;
            negatives.push("Body count a zero aos " + age + " — abaixo da média, mas cada um tem o seu ritmo");
        } else {
            score += 0;
            negatives.push(`Body count a zero aos ${age} anos — significativamente abaixo da média`);
        }
    }

    // ── TREINO ──
    // Realidade: ~70% dos portugueses NÃO treina. Quem treina 3x já é minoria.
    const treinoWeight = (age >= 30) ? 1.15 : 1;
    if (a.treino === 6) {
        score += Math.round(15 * treinoWeight);
        positives.push("Treinas 6x por semana — top 5% dos portugueses em disciplina física");
    } else if (a.treino === 3) {
        score += Math.round(11 * treinoWeight);
        positives.push("Treinas 3x por semana — já estás acima de ~70% dos homens portugueses");
    } else if (a.treino === 1) {
        score += Math.round(6 * treinoWeight);
        positives.push("Vives de forma saudável sem ginásio — melhor que a maioria que não faz nada");
    } else {
        score += 2;  // 2 pontos porque é literalmente a média (a maioria não treina)
        if (age >= 35) {
            negatives.push("Não treinas aos " + age + " — és a média, mas o corpo começa a cobrar");
        } else {
            negatives.push("Não treinas — és como 70% dos portugueses, mas podes mudar isso");
        }
    }

    // ── PROPÓSITO ──
    // Realidade: aos 20 quase ninguém sabe, aos 30 muitos ainda não sabem bem
    const propPts = {
        "muito-jovem": { clear: 10, vague: 6, none: 3 },   // normal não saber
        "jovem":       { clear: 10, vague: 6, none: 2 },
        "jovem-adulto":{ clear: 12, vague: 6, none: 1 },
        "adulto":      { clear: 12, vague: 5, none: 0 },
        "adulto-pleno":{ clear: 12, vague: 4, none: 0 },
        "senior":      { clear: 12, vague: 4, none: 0 }
    }[bracket];

    if (a.proposito === 2) {
        score += propPts.clear;
        if (bracket === "muito-jovem") {
            positives.push("Já tens um plano claro aos " + age + " — raríssimo, estás muito à frente");
        } else if (bracket === "jovem") {
            positives.push("Tens um plano claro aos " + age + " — isso é raro e uma enorme vantagem");
        } else {
            positives.push("Tens um plano claro para a tua vida — mais do que a maioria");
        }
    } else if (a.proposito === 1) {
        score += propPts.vague;
        if (bracket === "muito-jovem" || bracket === "jovem") {
            positives.push("Tens uma vaga ideia — perfeitamente normal aos " + age + ", vai definindo");
        } else if (bracket === "jovem-adulto") {
            negatives.push("Vaga ideia aos " + age + " — é a média, mas tenta definir melhor");
        } else {
            negatives.push("Com " + age + " anos e ainda sem clareza — é comum, mas o tempo não espera");
        }
    } else {
        score += propPts.none;
        if (bracket === "muito-jovem") {
            positives.push("Não sabes o que queres — completamente normal aos " + age + ", explora sem medo");
        } else if (bracket === "jovem") {
            negatives.push("Sem direção aos " + age + " — ainda é aceitável, mas começa a pensar nisso");
        } else {
            negatives.push("Com " + age + " anos e sem rumo — a maioria também vive no piloto automático");
        }
    }

    // ── BARRAS FIXAS ──
    // Realidade: homem médio de 20 faz 0-5, de 30 faz 3-8, de 40 muitos já nem tentam
    const barras = a.barras || 0;
    const barrasRef = {
        "muito-jovem": { avg: 3, good: 6, great: 12 },
        "jovem":       { avg: 4, good: 8, great: 15 },
        "jovem-adulto":{ avg: 4, good: 8, great: 15 },
        "adulto":      { avg: 3, good: 6, great: 12 },
        "adulto-pleno":{ avg: 2, good: 5, great: 10 },
        "senior":      { avg: 1, good: 3, great: 7 }
    }[bracket];

    if (barras >= barrasRef.great) {
        score += 12;
        positives.push(`${barras} barras aos ${age} anos — força muito acima da média, top`);
    } else if (barras >= barrasRef.good) {
        score += 9;
        positives.push(`${barras} barras — acima da média para a tua idade`);
    } else if (barras >= barrasRef.avg) {
        score += 6;
        positives.push(`${barras} barras — na média para quem tem ${age} anos`);
    } else if (barras >= 1) {
        score += 4;
        positives.push(`${barras} barra(s) — abaixo da média, mas ao menos fazes algo`);
    } else {
        score += 2; // é a média para muita gente
        if (age >= 35) {
            negatives.push("Zero barras aos " + age + " — como a maioria, mas a saúde física importa");
        } else {
            negatives.push("Zero barras — muitos estão igual, mas não é desculpa");
        }
    }

    // ── SALÁRIO ──
    // Realidade PT: 20s → 0-900€, 25-29 → 800-1200€, 30s → 1000-1800€, 40s → 1200-2500€
    const sal = a.salario || 0;
    const salRef = {
        "muito-jovem": { dep: 0,   low: 400, avg: 700,  good: 900,  great: 1300 },
        "jovem":       { dep: 0,   low: 600, avg: 800,  good: 1100, great: 1600 },
        "jovem-adulto":{ dep: 0,   low: 750, avg: 1000, good: 1400, great: 2200 },
        "adulto":      { dep: 0,   low: 850, avg: 1200, good: 1700, great: 2800 },
        "adulto-pleno":{ dep: 0,   low: 900, avg: 1350, good: 2000, great: 3200 },
        "senior":      { dep: 0,   low: 900, avg: 1300, good: 1800, great: 2800 }
    }[bracket];

    if (sal >= salRef.great) {
        score += 14;
        positives.push(`${sal}€ aos ${age} anos — muito acima da média, excelente`);
    } else if (sal >= salRef.good) {
        score += 11;
        positives.push(`${sal}€ — acima da média para quem tem ${age} anos em Portugal`);
    } else if (sal >= salRef.avg) {
        score += 8;
        positives.push(`${sal}€ — na média salarial para a tua faixa etária`);
    } else if (sal >= salRef.low) {
        score += 5;
        if (bracket === "muito-jovem") {
            positives.push(`${sal}€ — normal para quem está a começar aos ${age}`);
        } else {
            negatives.push(`${sal}€ aos ${age} — um pouco abaixo da média (~${salRef.avg}€)`);
        }
    } else if (sal > 0) {
        score += 3;
        if (bracket === "muito-jovem") {
            positives.push(`${sal}€ — salário inicial, foca-te em aprender e crescer`);
        } else {
            negatives.push(`${sal}€ aos ${age} — abaixo da média portuguesa (~${salRef.avg}€)`);
        }
    } else {
        if (bracket === "muito-jovem") {
            score += 2;
            negatives.push("Sem salário aos " + age + " — se estás a estudar, é normal. Se não, começa a trabalhar");
        } else {
            score += 0;
            negatives.push("Sem salário aos " + age + " — precisas urgentemente de uma fonte de rendimento");
        }
    }

    // ── INGLÊS ──
    const inglesMax = (bracket === "muito-jovem" || bracket === "jovem" || bracket === "jovem-adulto") ? 11 : 8;
    if (a.ingles === 2) {
        score += inglesMax;
        if (age <= 24) positives.push("Inglês fluente aos " + age + " — acesso a oportunidades que outros não têm");
        else positives.push("Inglês fluente — vantagem enorme no mercado");
    } else if (a.ingles === 1) {
        score += Math.round(inglesMax * 0.55);
        positives.push("Inglês intermédio — desenrascas-te, como a maioria dos jovens PT");
    } else {
        score += 1;
        if (age <= 24) negatives.push("Sem inglês aos " + age + " — aprende agora, vai abrir portas");
        else if (age <= 35) negatives.push("Sem inglês aos " + age + " — limita oportunidades no mercado atual");
        else negatives.push("Sem inglês — muitos da tua geração também não sabem, mas ainda podes aprender");
    }

    // ── LEITURA ──
    // Realidade: a maioria dos portugueses lê 0-2 livros/ano. Muitos nem 1.
    const livros = a.leitura || 0;
    if (livros >= 12) {
        score += 10;
        positives.push(`${livros} livros/ano — top 2%, mentalidade de crescimento real`);
    } else if (livros >= 5) {
        score += 8;
        positives.push(`${livros} livros — muito acima da média portuguesa`);
    } else if (livros >= 2) {
        score += 6;
        positives.push(`${livros} livros — na média ou ligeiramente acima`);
    } else if (livros === 1) {
        score += 4;
        positives.push("1 livro — é pouco, mas já é mais que muitos portugueses");
    } else {
        score += 2; // é a média (maioria não lê nada)
        negatives.push("Zero livros — és como a maioria, mas quem lê cresce mais rápido");
    }

    // ── POUPANÇA ──
    if (a.poupanca === 3) {
        score += 12;
        positives.push("Poupas e investes — mentalidade financeira acima de 90% dos portugueses");
    } else if (a.poupanca === 2) {
        score += 9;
        if (bracket === "muito-jovem" || bracket === "jovem") positives.push("Poupas todos os meses aos " + age + " — estás à frente da tua geração");
        else positives.push("Poupas todos os meses — disciplina financeira real");
    } else if (a.poupanca === 1) {
        score += 5;
        if (bracket === "muito-jovem") positives.push("Poupas às vezes — já é bom para os teus " + age + " anos");
        else positives.push("Poupas às vezes — é o que a maioria faz, tenta ser mais consistente");
    } else {
        score += 1;
        if (bracket === "muito-jovem") negatives.push("Não poupas — é compreensível aos " + age + ", mas cria o hábito agora");
        else if (age >= 30) negatives.push("Não poupas nada aos " + age + " — qualquer imprevisto vira crise");
        else negatives.push("Não poupas — não és o único, mas sem poupança estás vulnerável");
    }

    // ── REDES SOCIAIS ──
    if (a.social === 2) {
        score += 8;
        if (age <= 24) positives.push("Menos de 2h no telemóvel aos " + age + " — mais disciplina que a maioria da tua geração");
        else positives.push("Menos de 2h no telemóvel — usas bem o teu tempo");
    } else if (a.social === 1) {
        score += 5;
        positives.push("2-4h no telemóvel — é a média portuguesa, mas podes reduzir");
    } else {
        score += 1;
        if (age <= 24) negatives.push("Mais de 4h no telemóvel — a tua geração está viciada, e tu também");
        else negatives.push("Mais de 4h no telemóvel — tempo que podia mudar a tua vida");
    }

    score = Math.min(100, Math.max(0, score));
    return { score, positives, negatives, age };
}

// ══════════════════════════════════════════════════════════
//  CHRISTIAN SCORING ENGINE
// ══════════════════════════════════════════════════════════
function computeChristianResults() {
    const a = answers;
    let score = 0;
    let positives = [];
    let negatives = [];

    const age = a.idade || 25;
    const bracket = getAgeBracket(age);

    // BODY COUNT — No cristão, menos é melhor (pureza sexual)
    const bc = a.bodycount || 0;
    if (bc === 0) {
        score += 12;
        positives.push("Body count zero — preservas-te sexualmente, honrando o teu corpo como templo de Deus");
    } else if (bc === 1) {
        score += 10;
        if (bracket === "adulto" || bracket === "adulto-pleno" || bracket === "senior") {
            positives.push("Body count de 1 — fidelidade a uma só pessoa, como Deus ensina");
        } else {
            positives.push("Body count de 1 — estás no caminho da pureza");
        }
    } else if (bc <= 3) {
        score += 5;
        negatives.push(`Body count de ${bc} — \"Fugi da imoralidade sexual\" (1 Cor 6:18). Podes recomeçar em pureza`);
    } else {
        score += 0;
        negatives.push(`Body count de ${bc} — a promiscuidade afasta-te de Deus, mas o arrependimento sincero traz restauração`);
    }

    // FÉ — relação com Deus
    if (a.fe === 3) {
        score += 15;
        positives.push("Deus é o centro da tua vida — \"Amarás o Senhor teu Deus de todo o teu coração\" (Mt 22:37)");
    } else if (a.fe === 2) {
        score += 11;
        positives.push("Praticas a fé regularmente — estás a construir uma base sólida com Deus");
    } else if (a.fe === 1) {
        score += 5;
        negatives.push("Vais à igreja de vez em quando — a fé precisa de constância, não só de conveniência");
    } else {
        negatives.push("Afastado de Deus — \"Chegai-vos a Deus e Ele se chegará a vós\" (Tiago 4:8)");
    }

    // ORAÇÃO
    if (a.oracao === 3) {
        score += 12;
        positives.push("Rezas todos os dias — comunicação constante com o Pai");
    } else if (a.oracao === 2) {
        score += 8;
        positives.push("Rezas várias vezes por semana — bom hábito espiritual");
    } else if (a.oracao === 1) {
        score += 3;
        negatives.push("Só rezas quando precisas — Deus não é um serviço de emergência");
    } else {
        negatives.push("Não rezas — sem oração, não há relação com Deus");
    }

    // BÍBLIA
    if (a.biblia === 3) {
        score += 12;
        positives.push("Lês a Bíblia todos os dias — a Palavra de Deus é o teu alimento espiritual");
    } else if (a.biblia === 2) {
        score += 8;
        positives.push("Lês a Bíblia várias vezes por semana — estás a crescer no conhecimento");
    } else if (a.biblia === 1) {
        score += 3;
        negatives.push("Raramente lês a Bíblia — como conhecer a vontade de Deus sem ler a Sua Palavra?");
    } else {
        negatives.push("Nunca lês a Bíblia — estás a caminhar sem mapa");
    }

    // TREINO (cuidar do corpo/templo)
    if (a.treino === 3) {
        score += 10;
        positives.push("Treinas 6x por semana — cuidas do templo do Espírito Santo com excelência");
    } else if (a.treino === 2) {
        score += 8;
        positives.push("Treinas 3x por semana — cuidas bem do teu corpo");
    } else if (a.treino === 1) {
        score += 5;
        positives.push("Vives de forma saudável — o corpo agradece, mesmo sem ginásio");
    } else {
        negatives.push("Não cuidas do teu corpo — o teu corpo é templo de Deus, trata-o com respeito");
    }

    // SALÁRIO (estabilidade para cuidar da família)
    const sal = a.salario || 0;
    const salRef = {
        "muito-jovem": { avg: 750, good: 1000 },
        "jovem":       { avg: 850, good: 1200 },
        "jovem-adulto":{ avg: 1050, good: 1500 },
        "adulto":      { avg: 1250, good: 1800 },
        "adulto-pleno":{ avg: 1400, good: 2000 },
        "senior":      { avg: 1350, good: 1800 }
    }[bracket];

    if (sal >= salRef.good) {
        score += 10;
        positives.push(`${sal}€ — estabilidade financeira para providenciar pela tua família`);
    } else if (sal >= salRef.avg) {
        score += 7;
        positives.push(`${sal}€ — na média, continua a trabalhar com diligência`);
    } else if (sal > 0) {
        score += 3;
        if (bracket === "muito-jovem") {
            negatives.push(`${sal}€ — é normal aos ${age}, foca-te em crescer com honestidade`);
        } else {
            negatives.push(`${sal}€ — \"Se alguém não cuida dos seus, negou a fé\" (1 Tim 5:8). Trabalha para melhorar`);
        }
    } else {
        negatives.push("Sem salário — o trabalho honesto é um valor bíblico fundamental");
    }

    // POUPANÇA / INVESTIMENTO
    if (a.poupanca === 3) {
        score += 10;
        positives.push("Poupas e investes — \"O homem prudente vê o perigo e protege-se\" (Pv 27:12)");
    } else if (a.poupanca === 2) {
        score += 8;
        positives.push("Poupas todos os meses — boa mordomia dos recursos que Deus te deu");
    } else if (a.poupanca === 1) {
        score += 4;
        negatives.push("Poupas às vezes — falta consistência na gestão do que Deus te confiou");
    } else {
        negatives.push("Não poupas — sem provisão para o futuro, qualquer crise abala a tua família");
    }

    // SERVIÇO AOS OUTROS
    if (a.servico === 3) {
        score += 10;
        positives.push("Serves regularmente — coração de servo, como Cristo");
    } else if (a.servico === 2) {
        score += 7;
        positives.push("Fazes voluntariado ou serves na igreja — estás a dar fruto");
    } else if (a.servico === 1) {
        score += 3;
        negatives.push("Ajudas de vez em quando — podes servir mais e com mais intenção");
    } else {
        negatives.push("Vives só para ti — \"Ninguém deve procurar o seu próprio bem, mas o bem dos outros\" (1 Cor 10:24)");
    }

    // PERDÃO
    if (a.perdao === 2) {
        score += 9;
        positives.push("Perdoas com facilidade — como Cristo nos perdoou");
    } else if (a.perdao === 1) {
        score += 5;
        negatives.push("Custa-te perdoar — o perdão é um processo, mas é mandamento, não opção");
    } else {
        negatives.push("Guardas rancor — \"Se não perdoardes aos homens, tampouco o Pai vos perdoará\" (Mt 6:15)");
    }

    score = Math.min(100, Math.max(0, score));
    return { score, positives, negatives, age };
}

// ══════════════════════════════════════════════════════════
//  TIER SYSTEMS
// ══════════════════════════════════════════════════════════
function getNormalTier(score) {
    if (score <= 20) return {
        name: "Modo Sobrevivência", icon: "💀",
        desc: "Estás a viver no piloto automático. Sem treino, sem plano, sem rumo. Precisas de um reset total.",
        class: "tier-derrotado", color: "#e74c3c"
    };
    if (score <= 40) return {
        name: "NPC da Vida", icon: "🫥",
        desc: "Tens o básico, mas não te destacas em nada. És o personagem de fundo no filme da tua própria vida.",
        class: "tier-sobrevivente", color: "#f39c12"
    };
    if (score <= 60) return {
        name: "Homem Médio", icon: "🇵🇹",
        desc: "És literalmente o homem médio português. Não é mau, mas também não é bom. Tens potencial.",
        class: "tier-na-media", color: "#e8e8f0"
    };
    if (score <= 80) return {
        name: "A Virar Sigma", icon: "⚡",
        desc: "Estás claramente acima da maioria. Tens disciplina, direção e resultados.",
        class: "tier-sigma", color: "#6c5ce7"
    };
    return {
        name: "Lendário", icon: "👑",
        desc: "Top 5% dos homens em Portugal. Treinas, poupas, lês, sabes inglês e tens um plano.",
        class: "tier-lendario", color: "#ffd700"
    };
}

function getChristianTier(score) {
    if (score <= 20) return {
        name: "Ovelha Perdida", icon: "🐑",
        desc: "Estás longe de Deus e longe do caminho. Mas o Bom Pastor deixa as 99 para ir atrás de ti. Nunca é tarde para voltar.",
        class: "tier-ovelha", color: "#e74c3c"
    };
    if (score <= 40) return {
        name: "Morno", icon: "🌡️",
        desc: "\"Porque és morno, e não és frio nem quente, vomitar-te-ei da minha boca\" (Ap 3:16). Tens fé, mas falta-te fogo.",
        class: "tier-morno", color: "#f39c12"
    };
    if (score <= 60) return {
        name: "Fiel em Crescimento", icon: "🌱",
        desc: "Estás no caminho certo, mas ainda há muito a crescer. Deus está a trabalhar em ti.",
        class: "tier-fiel", color: "#e8e8f0"
    };
    if (score <= 80) return {
        name: "Discípulo", icon: "📖",
        desc: "Vives a fé com seriedade. Oras, lês a Palavra, serves e cuidas do que Deus te confiou. Continua firme.",
        class: "tier-discipulo", color: "#ffd700"
    };
    return {
        name: "Servo Fiel", icon: "👑",
        desc: "\"Muito bem, servo bom e fiel\" (Mt 25:21). Vives para Deus em todas as áreas. Um exemplo para os que te rodeiam.",
        class: "tier-servo", color: "#ffd700"
    };
}

// ── Percentile calculation ──
// Uses a cumulative distribution: lower score = you're worse than more people
// The percentile tells you: "Estás melhor que X% dos homens"
function getPercentile(score) {
    // Approximate cumulative distribution (normal bell curve skewed left)
    // Most men cluster in the 30-50 range
    if (score <= 0) return 0;
    if (score >= 100) return 99;
    
    // Piecewise linear approximation of the CDF
    // 0-20: bottom 18% → percentile 0-18
    // 21-40: next 30% → percentile 18-48
    // 41-60: next 30% → percentile 48-78
    // 61-80: next 17% → percentile 78-95
    // 81-100: top 5% → percentile 95-99
    if (score <= 20) return Math.round((score / 20) * 18);
    if (score <= 40) return Math.round(18 + ((score - 20) / 20) * 30);
    if (score <= 60) return Math.round(48 + ((score - 40) / 20) * 30);
    if (score <= 80) return Math.round(78 + ((score - 60) / 20) * 17);
    return Math.round(95 + ((score - 80) / 20) * 4);
}

function getChristianPercentile(score) {
    if (score <= 0) return 0;
    if (score >= 100) return 99;
    
    // 0-20: bottom 25%
    // 21-40: next 30%
    // 41-60: next 25%
    // 61-80: next 15%
    // 81-100: top 5%
    if (score <= 20) return Math.round((score / 20) * 25);
    if (score <= 40) return Math.round(25 + ((score - 20) / 20) * 30);
    if (score <= 60) return Math.round(55 + ((score - 40) / 20) * 25);
    if (score <= 80) return Math.round(80 + ((score - 60) / 20) * 15);
    return Math.round(95 + ((score - 80) / 20) * 4);
}

function formatNumber(n) {
    return n.toLocaleString("pt-PT");
}

// ══════════════════════════════════════════════════════════
//  RENDER RESULTS
// ══════════════════════════════════════════════════════════
function renderResults() {
    const isChristian = currentMode === "christian";
    const { score, positives, negatives, age } = isChristian ? computeChristianResults() : computeNormalResults();
    const tier = isChristian ? getChristianTier(score) : getNormalTier(score);
    const percentile = isChristian ? getChristianPercentile(score) : getPercentile(score);
    const totalPop = isChristian ? 1000000 : 5100000;
    const popType = isChristian ? "homens cristãos praticantes" : "homens portugueses";

    let html = `<div class="result-header ${tier.class}">
        <div class="result-tier-icon">${tier.icon}</div>
        <div class="result-tier-name">${tier.name}</div>
        <p class="result-tier-desc">${tier.desc}</p>
    </div>`;

    html += `<div class="stat-bar-section">
        <div class="stat-bar-label">A tua pontuação</div>
        <div class="stat-bar-outer">
            <div class="stat-bar-inner" id="scoreBar" style="background:${tier.color}"></div>
        </div>
        <div class="stat-bar-value" style="color:${tier.color}">${score}/100</div>
    </div>`;

    // Percentile card — "Estás melhor que X% dos homens"
    html += `<div class="population-card percentile-card">
        <div class="population-number" style="color:${tier.color}">${percentile}%</div>
        <div class="population-label">Estás melhor que <strong>${percentile}%</strong> dos ${popType}</div>
        <div class="population-sub">Apenas <strong>${100 - percentile}%</strong> estão à tua frente (~${formatNumber(Math.round(totalPop * (100 - percentile) / 100))} homens)</div>
    </div>`;

    if (positives.length > 0) {
        html += `<div class="result-card">
            <h3>✅ Pontos Fortes</h3>
            <ul>${positives.map(p => `<li><span class="icon-pos">▲</span> ${p}</li>`).join("")}</ul>
        </div>`;
    }

    if (negatives.length > 0) {
        html += `<div class="result-card">
            <h3>⚠️ A Melhorar</h3>
            <ul>${negatives.map(n => `<li><span class="icon-neg">▼</span> ${n}</li>`).join("")}</ul>
        </div>`;
    }

    // Tier breakdown — cumulative (pyramid: more people at bottom, fewer at top)
    if (isChristian) {
        const t = 1000000;
        // Cumulative from bottom: 25%, 25+30=55%, 55+25=80%, 80+15=95%, 95+5=100%
        const tiers = [
            { icon: "💀", name: "Ovelha Perdida", range: "0-20", pct: 25, cumPct: 25 },
            { icon: "🌡️", name: "Morno", range: "21-40", pct: 30, cumPct: 55 },
            { icon: "🌱", name: "Fiel em Crescimento", range: "41-60", pct: 25, cumPct: 80 },
            { icon: "📖", name: "Discípulo", range: "61-80", pct: 15, cumPct: 95 },
            { icon: "👑", name: "Servo Fiel", range: "81-100", pct: 5, cumPct: 100 }
        ];
        html += `<div class="result-card">
            <h3>📊 Todas as Categorias (Cristão)</h3>
            <ul>`;
        tiers.forEach(tr => {
            const isActive = tier.name === tr.name;
            const count = Math.round(t * tr.pct / 100);
            // Cumulative: "top X%" means 100 - cumPct of people who started below + this tier
            const topPct = 100 - tr.cumPct + tr.pct;
            html += `<li class="${isActive ? 'tier-active' : ''}"><span>${tr.icon}</span> <strong>${tr.name}</strong> (${tr.range}) — ~${formatNumber(count)} homens — top ${topPct}%${isActive ? ' ← TU' : ''}</li>`;
        });
        html += `</ul></div>`;
    } else {
        const t = 5100000;
        // Cumulative: 18%, 18+30=48%, 48+30=78%, 78+17=95%, 95+5=100%
        const tiers = [
            { icon: "💀", name: "Modo Sobrevivência", range: "0-20", pct: 18, cumPct: 18 },
            { icon: "🫥", name: "NPC da Vida", range: "21-40", pct: 30, cumPct: 48 },
            { icon: "🇵🇹", name: "Homem Médio", range: "41-60", pct: 30, cumPct: 78 },
            { icon: "⚡", name: "A Virar Sigma", range: "61-80", pct: 17, cumPct: 95 },
            { icon: "👑", name: "Lendário", range: "81-100", pct: 5, cumPct: 100 }
        ];
        html += `<div class="result-card">
            <h3>📊 Todas as Categorias</h3>
            <ul>`;
        tiers.forEach(tr => {
            const isActive = tier.name === tr.name;
            const count = Math.round(t * tr.pct / 100);
            const topPct = 100 - tr.cumPct + tr.pct;
            html += `<li class="${isActive ? 'tier-active' : ''}"><span>${tr.icon}</span> <strong>${tr.name}</strong> (${tr.range}) — ~${formatNumber(count)} homens — top ${topPct}%${isActive ? ' ← TU' : ''}</li>`;
        });
        html += `</ul></div>`;
    }

    $("#resultsContent").innerHTML = html;

    requestAnimationFrame(() => {
        setTimeout(() => {
            const bar = $("#scoreBar");
            if (bar) bar.style.width = score + "%";
        }, 200);
    });
}

// ── Loading animation ──
function showLoading() {
    showScreen("loading");
    const isChristian = currentMode === "christian";
    const msgs = isChristian
        ? ["A analisar o teu perfil espiritual...", "A comparar com cristãos em Portugal", "A avaliar a tua disciplina de fé", "A determinar a tua categoria", "Quase lá..."]
        : ["Comparando com dados de Portugal", "A calcular a tua pontuação", "A verificar a tua disciplina", "A determinar a tua categoria", "Quase lá..."];

    $(".loading-text").textContent = msgs[0];
    let i = 0;
    const interval = setInterval(() => {
        i++;
        if (i < msgs.length) {
            $("#loadingSub").textContent = msgs[i];
        }
    }, 600);

    setTimeout(() => {
        clearInterval(interval);
        showScreen("results");
        renderResults();
    }, 3000);
}

// ── Start quiz with mode ──
function startQuiz(mode) {
    currentMode = mode;
    currentQuestion = 0;
    answers = {};
    showScreen("quiz");
    renderQuestion();
}

// ── Event Listeners ──
$("#btnNormal").addEventListener("click", () => startQuiz("normal"));
$("#btnCristao").addEventListener("click", () => startQuiz("christian"));

$("#btnNext").addEventListener("click", () => {
    if (!canProceed()) {
        const container = $("#questionContainer");
        container.style.animation = "none";
        container.offsetHeight;
        container.style.animation = "shake 0.4s ease";
        return;
    }
    const questions = getQuestions();
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        showLoading();
    }
});

$("#btnPrev").addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
});

$("#btnRestart").addEventListener("click", () => {
    currentQuestion = 0;
    answers = {};
    showScreen("landing");
});

// Keyboard nav
document.addEventListener("keydown", (e) => {
    if (!screens.quiz.classList.contains("active")) return;
    if (e.key === "Enter") $("#btnNext").click();
});

// Shake animation
const style = document.createElement("style");
style.textContent = `@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-8px); }
    75% { transform: translateX(8px); }
}`;
document.head.appendChild(style);