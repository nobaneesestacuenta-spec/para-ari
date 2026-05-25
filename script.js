const init = () => {
    const welcomeScreen = document.getElementById('welcome-screen');
    const welcomeBtn = document.getElementById('welcome-btn');
    const welcomeMessage = document.getElementById('welcome-message');
    const questionScreen = document.getElementById('question-screen');
    const welcomeMessages = [
        { text: 'Esto es para ti <span class="ari-name">Ari</span>', icon: '🧸' },
        { text: 'se que dijiste que mejor no lo hiciera', icon: '🧸' },
        { text: 'Pero como evitarlo ❤️', icon: '❤️' },
        { text: 'Y creo que sabes de lo que hablo u.u', icon: '💭' }
    ];
    let currentMsgIdx = 0;
    const showWelcome = (idx) => {
        if (idx < welcomeMessages.length) {
            welcomeMessage.innerHTML = `<p class="welcome-msg-text">${welcomeMessages[idx].text}</p><p class="welcome-msg-icon">${welcomeMessages[idx].icon}</p>`;
            welcomeMessage.style.animation = 'none';
            void welcomeMessage.offsetWidth;
            welcomeMessage.style.animation = 'fadeIn 0.5s ease';
        }
    };
    const handleWelcome = (e) => {
        if (e) e.preventDefault();
        currentMsgIdx++;
        if (currentMsgIdx < welcomeMessages.length) showWelcome(currentMsgIdx);
        else {
            welcomeScreen.style.display = 'none';
            questionScreen.style.display = 'block';
            showQuestion(0);
        }
    };
    if (welcomeBtn) {
        welcomeBtn.addEventListener('click', handleWelcome);
        welcomeBtn.addEventListener('touchstart', handleWelcome, { passive: false });
    }
    showWelcome(0);

    const questions = ["Me costo horas pero quedo bonis", "perdón por tardar tanto me estrece C:", "ñam ñam ñam", "ora si juega u.u"];
    let currentQ = 0;
    let yesSize = 100;
    const qText = document.getElementById('question-text');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const showQuestion = (i) => {
        if (i < questions.length) {
            qText.textContent = questions[i];
            yesBtn.style.width = `${yesSize}px`;
            yesBtn.style.height = `${yesSize/2}px`;
            yesBtn.style.fontSize = `${yesSize/8}px`;
        } else startGames();
    };
    yesBtn.onclick = () => { currentQ++; showQuestion(currentQ); };
    const moveNo = (e) => {
        if (e) e.preventDefault();
        yesSize += 20;
        showQuestion(currentQ);
        noBtn.style.position = 'fixed';
        noBtn.style.left = Math.random() * (window.innerWidth - 100) + 'px';
        noBtn.style.top = Math.random() * (window.innerHeight - 100) + 'px';
    };
    noBtn.onmouseover = moveNo;
    noBtn.onclick = moveNo;
    noBtn.ontouchstart = moveNo;

    let gameIdx = 0;
    const games = ['catch', 'troll', 'memory', 'whack'];
    const startGames = () => { questionScreen.style.display = 'none'; showGame(); };
    const showGame = () => {
        const g = games[gameIdx];
        document.querySelectorAll('[id$="-screen"]').forEach(s => s.style.display = 'none');
        document.getElementById(`${g}-screen`).style.display = 'block';
        if (g === 'catch') startCatch();
        else if (g === 'troll') startTroll();
        else if (g === 'memory') startMemory();
        else if (g === 'whack') startWhack();
    };
    const next = () => { gameIdx++; if (gameIdx < games.length) showGame(); else startDino(); };

    const startCatch = () => {
        const bear = document.getElementById('catch-bear-btn');
        let s = 0;
        bear.onclick = () => {
            s++;
            document.getElementById('catch-score').textContent = `Atrapados: ${s}`;
            bear.style.left = Math.random() * 80 + '%';
            bear.style.top = Math.random() * 80 + '%';
            if (s >= 5) next();
        };
    };

    const startTroll = () => {
        const btn = document.getElementById('troll-btn');
        let c = 0;
        const moveTroll = () => {
            if (c < 6) {
                btn.style.position = 'fixed';
                btn.style.left = Math.random() * (window.innerWidth - 150) + 'px';
                btn.style.top = Math.random() * (window.innerHeight - 100) + 'px';
                c++;
            }
        };
        btn.onmouseover = moveTroll;
        btn.onclick = () => { if (c >= 6) next(); else moveTroll(); };
        btn.ontouchstart = (e) => { e.preventDefault(); moveTroll(); if (c >= 6) next(); };
    };

    const startMemory = () => {
        const b = document.getElementById('memory-board');
        const em = ['🐻','🐼','🐨','🧸','🐻','🐼','🐨','🧸','🦁','🐯','🦁','🐯'];
        let fl = [], m = 0;
        b.innerHTML = '';
        em.sort(() => Math.random() - 0.5).forEach(e => {
            const c = document.createElement('div');
            c.className = 'memory-card'; c.textContent = '?';
            c.onclick = () => {
                if (fl.length < 2 && !c.classList.contains('flipped')) {
                    c.textContent = e; c.classList.add('flipped'); fl.push(c);
                    if (fl.length === 2) {
                        if (fl[0].textContent === fl[1].textContent) { m++; fl = []; if (m === 6) next(); }
                        else setTimeout(() => { fl.forEach(x => { x.textContent = '?'; x.classList.remove('flipped'); }); fl = []; }, 500);
                    }
                }
            };
            b.appendChild(c);
        });
    };

    const startWhack = () => {
        const b = document.getElementById('whack-board');
        b.innerHTML = '';
        for (let i = 0; i < 9; i++) {
            const h = document.createElement('div');
            h.className = 'whack-hole'; h.innerHTML = '<div class="whack-bear">🧸</div>';
            h.onclick = () => { if (h.classList.contains('active')) { h.classList.remove('active'); next(); } };
            b.appendChild(h);
        }
        const hs = b.querySelectorAll('.whack-hole');
        const iv = setInterval(() => { const i = Math.floor(Math.random()*9); hs[i].classList.add('active'); setTimeout(() => hs[i].classList.remove('active'), 800); }, 1000);
        setTimeout(() => clearInterval(iv), 10000);
    };

    const startDino = () => {
        document.querySelectorAll('[id$="-screen"]').forEach(s => s.style.display = 'none');
        document.getElementById('dino-screen').style.display = 'block';
        const cv = document.getElementById('dinoCanvas'), ct = cv.getContext('2d');
        let x = 0;
        const loop = () => {
            ct.clearRect(0,0,cv.width,cv.height);
            ct.fillStyle = '#87CEEB'; ct.fillRect(0,0,cv.width,cv.height);
            ct.fillStyle = 'brown'; ct.fillRect(50, 200, 50, 50);
            ct.fillStyle = 'green'; ct.fillRect(500 - x, 200, 30, 50);
            x = (x + 5) % 600; if (!gameOver) requestAnimationFrame(loop);
        };
        let gameOver = false; loop();
        setTimeout(() => { document.getElementById('messenger-bear').classList.remove('hidden'); }, 3000);
    };

    const trigger = document.getElementById('scroll-trigger');
    if (trigger) {
        trigger.onclick = () => {
            document.getElementById('scroll-closed').classList.add('hidden');
            const op = document.getElementById('scroll-open'); op.classList.remove('hidden');
            op.querySelectorAll('.scroll-text-line').forEach((l, i) => setTimeout(() => l.classList.add('line-visible'), i * 500));
        };
    }

    const rain = document.querySelector('.bear-rain-container');
    if (rain) {
        setInterval(() => {
            const b = document.createElement('span'); b.className = 'bear-rain'; b.textContent = '🧸';
            b.style.left = Math.random() * 100 + '%'; b.style.fontSize = Math.random() * 20 + 15 + 'px';
            b.style.animationDuration = Math.random() * 5 + 5 + 's'; rain.appendChild(b);
            setTimeout(() => b.remove(), 10000);
        }, 800);
    }
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
