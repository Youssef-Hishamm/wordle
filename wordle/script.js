let SECRET_WORD = "";
const MAX_ATTEMPTS = 5;
const WORD_LENGTH = 5;

const TOTAL_VALID_WORDS = [
    "SMART", "ABOUT", "ABOVE", "APPLE", "BEACH", "BRING", "BREAD", "CHAIR", 
    "CLOSE", "DRIVE", "EARTH", "EVERY", "FIRST", "FOUND", "GREAT", "HOUSE", 
    "LARGE", "LIGHT", "LUCKY", "MONEY", "NIGHT", "OTHER", "PLACE", "PLANT", 
    "PLANE", "RIGHT", "ROUND", "SOUND", "SMILE", "STORM", "TABLE", "THINK", 
    "UNDER", "WATER", "WORLD", "YOUNG", "WRITE", "WHITE", "SHIRT", "TRAIN", 
    "SNAKE", "CLARK", "DANCE", "SWEET", "PIZZA", "FRUIT", "CLOCK", "GHOST", 
    "MUSIC", "PHONE", "CLEAR", "GREEN", "HOTEL", "MATCH", "RADIO", "RIVER", 
    "ROBOT", "SOCKS", "SUPER", "YOUTH", "MONEY", "LOOSE", "FIGHT", "BLIND", 
    "DIGIT", "PROUD", "ARROW", "BLACK", "BOARD", "BRAIN", "BREAK", "CHILD", 
    "CLEAN", "CLOUD", "COACH", "COAST", "COUNT", "COVER", "CREAM", "CRIME", 
    "CYCLE", "DEATH", "DRINK", "ENJOY", "ENTER", "ERROR", "EVENT", "FIELD", 
    "FINAL", "FLOOR", "FORCE", "FRAME", "FRESH", "FRONT", "GLASS", "GROUP", 
    "GUARD", "GUIDE", "HAPPY", "HEART", "HUMAN", "IMAGE", "FLUTE", "CHILL", 
    "ISSUE", "COLOR", "JUICE", "JUMBO", "KNIFE", "LAUGH", "LAYER", "LEAVE", 
    "LEGAL", "LIMIT", "LUNCH", "MAGIC", "MAJOR", "METAL", "MODEL", "MONTH", 
    "MOTOR", "MOUSE", "NOISE", "NORTH", "NOVEL", "NURSE", "OCEAN", "OFFER", 
    "ORDER", "PAINT", "PAPER", "PARTY", "PEACE", "PHOTO", "PIANO", "PILOT", 
    "PITCH", "PLATE", "POINT", "POUND", "POWER", "PRICE", "PRIDE", "PRIZE", 
    "PROOF", "QUEEN", "RAISE", "RANGE", "RATIO", "REACH", "ROUGH", "RUGBY", 
    "SCALE", "SCENE", "SCOPE", "SCORE", "SHAPE", "SHARE", "SHARP", "SHEET", 
    "SHIFT", "SHOCK", "SHOOT", "SHORT", "SIGHT", "SKILL", "SLEEP", "SMOKE", 
    "SOLID", "SOLVE", "SOUTH", "SPACE", "SPEAK", "SPEED", "SPEND", "SPORT", 
    "STAFF", "STAGE", "START", "STATE", "STEAM", "STEEL", "STICK", "STOCK", 
    "STONE", "STORE", "STORY", "STRIP", "STUDY", "STUFF", "STYLE", "SUGAR", 
    "TASTE", "TEACH", "TEETH", "THANK", "THEME", "THERE", "THICK", "THING", 
    "THIRD", "THREE", "THROW", "TIGER", "TITLE", "TODAY", "TOTAL", "TOUCH", 
    "TOWER", "TRACK", "TRADE", "TREAT", "TREND", "TRIAL", "TRUST", "TRUTH", 
    "UNCLE", "UNION", "UNITY", "UPPER", "UPSET", "URBAN", "USUAL", "VALID", 
    "VALUE", "VIDEO", "VIRUS", "VISIT", "VITAL", "VOICE", "WASTE", "WATCH", 
    "WHEEL", "WHERE", "WHICH", "WHILE", "ALERT", "WOMAN", "WORRY", "WORST", 
    "WRONG", "YIELD", "LOYAL", "PASTA", "RELAX", "SPAIN", "TOKEN", "RESET",
    "MOVIE", "LOGIC", "HORSE", "GUILD", "GAMER", "CHINA", "GREAT", "CAMEL",
    "CRAZY", "COMIC", "TWIST", "CLASS", "POUND", "OLIVE", "TOKEN", "PHOTO",
    "PASTE", "ALLOW" ];
let currentRow = 0;
let currentTile = 0;
let guess = "";
let isGameOver = false;

const keyboardLayout = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACK"]
];

const keyboardKeyMap = {};
let audioCtx = null;
let isMusicMuted = false;

// دالة تشغيل وإيقاف الموسيقى مع التعامل مع سياسة المتصفح
function toggleMusic() {
    const bgMusic = document.getElementById("bg-music");
    const musicBtn = document.getElementById("music-toggle-btn");
    if (!bgMusic) return;

    if (bgMusic.paused) {
        bgMusic.play().then(() => {
            isMusicMuted = false;
            musicBtn.classList.remove("muted");
            // شكل السماعة الأصلية وهي شغالة (لون أبيض)
            musicBtn.innerHTML = `
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 18V5l12-2v13"></path>
                    <circle cx="6" cy="18" r="3"></circle>
                    <circle cx="18" cy="16" r="3"></circle>
                </svg>`;
        }).catch(err => {
            console.log("Audio play blocked:", err);
        });
    } else {
        bgMusic.pause();
        isMusicMuted = true;
        musicBtn.classList.add("muted");
        // نفس شكل السماعة الأصلية بالضبط مضاف عليها خط مائل وبولون أحمر
        musicBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="#ff4d4d" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 18V5l12-2v13"></path>
                <circle cx="6" cy="18" r="3"></circle>
                <circle cx="18" cy="16" r="3"></circle>
                <line x1="2" y1="2" x2="22" y2="22" stroke="#ff4d4d" stroke-width="2.5"></line>
            </svg>`;
    }
}

// تشغيل الموسيقى فور أول ضغطة في الشاشة لتجاوز حظر المتصفحات
function initBackgroundMusic() {
    const bgMusic = document.getElementById("bg-music");
    if (bgMusic && bgMusic.paused && !isMusicMuted) {
        bgMusic.play().catch(() => {});
    }
}

window.addEventListener("pointerdown", initBackgroundMusic, { once: true });

// نظام المؤثرات الصوتية (صوت خشب هادي تك تك)
function playSound(type) {
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        if (type === 'click') {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.frequency.setValueAtTime(350, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.04);
            osc.start(); osc.stop(audioCtx.currentTime + 0.04);
        } 
        else if (type === 'wood-tap') { 
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.frequency.setValueAtTime(180, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.04);
            gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
            osc.start(); osc.stop(audioCtx.currentTime + 0.04);
        }
        else if (type === 'success') { 
            const notes = [523.25, 659.25, 783.99, 1046.50];
            notes.forEach((freq, index) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'triangle';
                osc.connect(gain); gain.connect(audioCtx.destination);
                const startTime = audioCtx.currentTime + (index * 0.12);
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.2, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
                osc.start(startTime); osc.stop(startTime + 0.3);
            });
        } 
        else if (type === 'fail') { 
            const freqs = [220, 207.65, 196, 185];
            freqs.forEach((freq, index) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sawtooth';
                osc.connect(gain); gain.connect(audioCtx.destination);
                const startTime = audioCtx.currentTime + (index * 0.18);
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.15, startTime);
                gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.25);
                osc.start(startTime); osc.stop(startTime + 0.25);
            });
        }
    } catch (e) { console.log(e); }
}

function chooseRandomWord() {
    const randomIndex = Math.floor(Math.random() * TOTAL_VALID_WORDS.length);
    SECRET_WORD = TOTAL_VALID_WORDS[randomIndex];
    console.log("🤫 Secret Word: " + SECRET_WORD);
}

function switchScreen(screenId) {
    playSound('click');
    initBackgroundMusic();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const targetScreen = document.getElementById(screenId);
    if(targetScreen) targetScreen.classList.add('active');
    
    const panel = document.getElementById("game-over-panel");
    if(panel) panel.style.display = "none";
    
    const confetti = document.getElementById("confetti-container");
    if(confetti) confetti.innerHTML = "";
}

function startGame() {
    switchScreen('game-screen');
    chooseRandomWord();
    initGrid();
    initKeyboard();
}

function initGrid() {
    const grid = document.getElementById("grid");
    if (!grid) return;
    grid.innerHTML = "";
    for (let i = 0; i < MAX_ATTEMPTS; i++) {
        const row = document.createElement("div");
        row.className = "row";
        for (let j = 0; j < WORD_LENGTH; j++) {
            const tile = document.createElement("div");
            tile.className = "tile";
            row.appendChild(tile);
        }
        grid.appendChild(row);
    }
}

function initKeyboard() {
    for (let r = 0; r < keyboardLayout.length; r++) {
        const rowDiv = document.getElementById(`row-${r+1}`);
        if (!rowDiv) continue;
        rowDiv.innerHTML = "";
        keyboardLayout[r].forEach(keyText => {
            const keyBtn = document.createElement("button");
            keyBtn.className = "key";
            keyBtn.innerText = keyText;
            if (keyText === "ENTER" || keyText === "BACK") keyBtn.classList.add("wide-key");
            
            keyBtn.addEventListener("pointerdown", (e) => {
                e.preventDefault();
                handleInput(keyText);
            });

            rowDiv.appendChild(keyBtn);
            if (keyText !== "ENTER" && keyText !== "BACK") keyboardKeyMap[keyText] = keyBtn;
        });
    }
}

function handleInput(key) {
    if (isGameOver) return; // الحماية الأساسية لمنع أي أخطاء بعد انتهاء الجيم

    const activeRow = document.getElementById("grid").children[currentRow];
    if (!activeRow) return; // حماية إضافية لو الصفوف خلصت

    if (keyboardKeyMap[key.toUpperCase()] && keyboardKeyMap[key.toUpperCase()].classList.contains("disabled")) {
        triggerErrorEffect("word is invalid !");
        return;
    }

    if (key === "ENTER") {
        if (guess.length === WORD_LENGTH) {
            checkGuess();
        } else {
            triggerErrorEffect("word is invalid !");
        }
    } else if (key === "BACK" || key === "Backspace") {
        if (guess.length > 0) {
            playSound('click');
            guess = guess.slice(0, -1);
            currentTile--;
            const tile = activeRow.children[currentTile];
            if (tile) {
                tile.innerText = "";
                tile.classList.remove("pop");
            }
        }
    } else if (/^[a-zA-Z]$/.test(key)) {
        if (guess.length < WORD_LENGTH && currentTile < WORD_LENGTH) {
            playSound('click');
            const upperKey = key.toUpperCase();
            guess += upperKey;
            const tile = activeRow.children[currentTile];
            if (tile) {
                tile.innerText = upperKey;
                tile.classList.add("pop");
                currentTile++;
            }
        }
    }
}

window.addEventListener("keydown", (e) => {
    const gameScreen = document.getElementById("game-screen");
    if (!gameScreen || !gameScreen.classList.contains("active")) return;
    
    if (e.key === "Enter") handleInput("ENTER");
    else if (e.key === "Backspace") handleInput("BACK");
    else if (/^[a-zA-Z]$/.test(e.key)) handleInput(e.key.toUpperCase());
});

window.addEventListener("focus", () => {
    guess = "";
});

function triggerErrorEffect(message) {
    playSound('wood-tap');
    showToast(message);
    const grid = document.getElementById("grid");
    const activeRow = grid.children[currentRow];
    if (activeRow) {
        activeRow.classList.add("shake");
        setTimeout(() => { activeRow.classList.remove("shake"); }, 300);
    }
    if (navigator.vibrate) navigator.vibrate(100);
}

function checkGuess() {
    if (!TOTAL_VALID_WORDS.includes(guess)) {
        triggerErrorEffect("word is invalid !");
        return;
    }
    const grid = document.getElementById("grid");
    const activeRow = grid.children[currentRow];
    let correctCount = 0;

    for (let i = 0; i < WORD_LENGTH; i++) {
        const tile = activeRow.children[i];
        const letter = guess[i];
        const keyBtn = keyboardKeyMap[letter];

        setTimeout(() => {
            if (SECRET_WORD[i] === letter) {
                tile.classList.add("correct");
                if (keyBtn) keyBtn.style.backgroundColor = "var(--color-correct)";
                correctCount++;
            } else if (SECRET_WORD.includes(letter)) {
                tile.classList.add("present");
                if (keyBtn && keyBtn.style.backgroundColor !== "var(--color-correct)") {
                    keyBtn.style.backgroundColor = "var(--color-present)";
                }
            } else {
                tile.classList.add("absent");
                if (keyBtn && keyBtn.style.backgroundColor !== "var(--color-correct)" && keyBtn.style.backgroundColor !== "var(--color-present)") {
                    keyBtn.classList.add("disabled");
                }
            }
        }, i * 200);
    }

    setTimeout(() => {
        if (correctCount === WORD_LENGTH) {
            playSound('success');
            triggerConfetti();
            showGameOverPanel(true, "CORRECT!", "Awesome! You guessed the word.");
        } else {
            currentRow++;
            currentTile = 0;
            guess = "";
            if (currentRow === MAX_ATTEMPTS) {
                playSound('fail');
                showGameOverPanel(false, "GAME OVER", `The correct word was: ${SECRET_WORD}`);
            } else {
                playSound('click');
            }
        }
    }, WORD_LENGTH * 200 + 100);
}

function showGameOverPanel(isWin, titleText, descText) {
    isGameOver = true;
    const panel = document.getElementById("game-over-panel");
    const title = document.getElementById("end-game-title");
    const desc = document.getElementById("end-game-desc");
    
    if(title) title.innerText = titleText;
    if(desc) desc.innerText = descText;
    if(panel) panel.style.display = "block";
}

function triggerConfetti() {
    const container = document.getElementById("confetti-container");
    if (!container) return;
    container.innerHTML = "";
    
    const colors = ['#538d4e', '#b59f3b', '#4da6ff', '#ff4d4d', '#fffa65', '#fff'];
    for (let i = 0; i < 60; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (Math.random() * 2 + 2) + "s";
        piece.style.animationDelay = (Math.random() * 0.5) + "s";
        container.appendChild(piece);
    }
}

function showToast(msg) {
    const toast = document.getElementById("message-overlay");
    if(!toast) return;
    toast.innerText = msg;
    toast.style.display = "block";
    setTimeout(() => { toast.style.display = "none"; }, 2200);
}

function resetGame() {
    playSound('click');
    currentRow = 0;
    currentTile = 0;
    guess = "";
    isGameOver = false;
    
    const panel = document.getElementById("game-over-panel");
    if(panel) panel.style.display = "none";
    
    const confetti = document.getElementById("confetti-container");
    if(confetti) confetti.innerHTML = "";

    for (let key in keyboardKeyMap) {
        keyboardKeyMap[key].style.backgroundColor = "";
        keyboardKeyMap[key].classList.remove("disabled");
    }
    chooseRandomWord();
    initGrid();
}