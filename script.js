/* --------- Elements --------- */
const startBtn = document.getElementById('start-btn');
const splash = document.getElementById('splash');
const main = document.getElementById('main');

const genderSel = document.getElementById('gender');
const weatherSel = document.getElementById('weather');
const occasionSel = document.getElementById('occasion');

const generateBtn = document.getElementById('generate-btn');
const randomBtn = document.getElementById('random-btn');
const saveBtn = document.getElementById('save-btn');

const topImg = document.getElementById('top');
const bottomImg = document.getElementById('bottom');
const shoesImg = document.getElementById('shoes');
const accImg = document.getElementById('accessory');

const likeBtn = document.getElementById('like-btn');
const dislikeBtn = document.getElementById('dislike-btn');
const likeCountSpan = document.getElementById('like-count');
const dislikeCountSpan = document.getElementById('dislike-count');

const donateBtn = document.getElementById('donate-btn');

const themeToggle = document.getElementById('theme-toggle');
const themeLabel = document.getElementById('theme-label');

/* --------- Outfit source data (exact filenames you have) --------- */
const outfits = {
    women: {
        sunny: {
            casual: ["top1woman.png", "bottom1woman.png", "shoes1woman.png", "acc1woman.png"],
            formal: ["top2woman.png", "bottom2woman.png", "shoes2woman.png", "acc2woman.png"]
        },
        cold: {
            casual: ["top1woman.png", "bottom1woman.png", "shoes1woman.png", "acc1woman.png"],
            formal: ["top2woman.png", "bottom2woman.png", "shoes2woman.png", "acc2woman.png"]
        }
    },
    men: {
        sunny: {
            casual: ["top1men.png", "bottom1men.png", "shoes1men.png", "acc1men.png"],
            formal: ["top2men.png", "bottom2men.png", "shoes2men.png", "acc2men.png"]
        },
        cold: {
            casual: ["top1men.png", "bottom1men.png", "shoes1men.png", "acc1men.png"],
            formal: ["top2men.png", "bottom2men.png", "shoes2men.png", "acc2men.png"]
        }
    }
};

/* --------- State --------- */
let likes = 0, dislikes = 0;

/* --------- Start button (fade out splash, show main) --------- */
startBtn.addEventListener('click', () => {
    splash.style.transition = "opacity .8s ease";
    splash.style.opacity = 0;
    setTimeout(() => {
        splash.style.display = "none";
        main.classList.remove('hidden');
        main.style.display = 'flex';
        // show initial outfit
        updateOutfit();
    }, 800);
});

/* --------- Generate outfit based on selects --------- */
function updateOutfit() {
    const gender = genderSel.value; // "women" or "men"
    const weather = weatherSel.value; // "sunny" or "cold"
    const occasion = occasionSel.value; // "casual" or "formal"
    const [top, bottom, shoes, acc] = outfits[gender][weather][occasion];

    topImg.src = top;
    bottomImg.src = bottom;
    shoesImg.src = shoes;
    accImg.src = acc;
}

genderSel.addEventListener('change', updateOutfit);
weatherSel.addEventListener('change', updateOutfit);
occasionSel.addEventListener('change', updateOutfit);
generateBtn.addEventListener('click', updateOutfit);

/* --------- Random outfit: mix pieces freely (each piece random 1 or 2) --------- */
randomBtn.addEventListener('click', () => {
    const gender = genderSel.value; // "women" or "men"
    // suffix for filenames: women -> "woman", men -> "men"
    const suffix = (gender === 'women') ? 'woman' : 'men';
    const r = () => (Math.random() < 0.5 ? 1 : 2);

    topImg.src = `top${r()}${suffix}.png`;
    bottomImg.src = `bottom${r()}${suffix}.png`;
    shoesImg.src = `shoes${r()}${suffix}.png`;
    accImg.src = `acc${r()}${suffix}.png`;
});

/* --------- Save Look: screenshot the #outfit and download --------- */
saveBtn.addEventListener('click', async () => {
    const box = document.getElementById('outfit');
    if (!window.html2canvas) {
        alert('Screenshot tool not loaded.');
        return;
    }
    // give a tiny visual feedback (scale)
    saveBtn.style.transform = 'translateY(-3px)';
    setTimeout(() => saveBtn.style.transform = '', 180);

    try {
        const canvas = await html2canvas(box, { backgroundColor: null, scale: 2 });
        const link = document.createElement('a');
        link.download = 'my-outfit.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    } catch (err) {
        console.error(err);
        alert('Could not save image.');
    }
});

/* --------- Like / Dislike counters (and update UI) --------- */
likeBtn.addEventListener('click', () => {
    likes++;
    likeCountSpan.textContent = likes;
    likeBtn.animate([{ transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 150 });
});
dislikeBtn.addEventListener('click', () => {
    dislikes++;
    dislikeCountSpan.textContent = dislikes;
    dislikeBtn.animate([{ transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 150 });
});

/* --------- Donate button opens Google Maps --------- */
donateBtn.addEventListener('click', () => {
    window.open('https://www.google.com/maps/search/donation+centers+near+me', '_blank');
});

/* --------- Theme switch + label --------- */
function updateThemeLabel() {
    themeLabel.textContent = document.body.classList.contains('dark-mode') ? 'Dark' : 'Light';
}
themeToggle.addEventListener('change', () => {
    document.body.classList.toggle('dark-mode');
    updateThemeLabel();
});
updateThemeLabel(); // initial

