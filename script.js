const initialNumbers = ['13', '1', '4', '8', '1', '22'];
const targetLetters = ['M', 'A', 'D', 'H', 'A', 'V'];
const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';

const container = document.getElementById('word-container');
let elements = [];
let isShowingText = false;

function init() {
    container.innerHTML = '';
    elements = [];

    initialNumbers.forEach((num, index) => {
        const box = document.createElement('div');
        box.className = 'char-box';

        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = num;

        box.appendChild(span);
        container.appendChild(box);
        elements.push({
            element: span,
            box: box,
            initial: num,
            target: targetLetters[index],
            isAnimating: false
        });
    });
}

function scrambleEffect(item, index, toText) {
    if (item.isAnimating) return;
    item.isAnimating = true;

    let iterations = 0;
    const maxIterations = 20 + (index * 6) + Math.floor(Math.random() * 10);
    const interval = 40;

    const finalContent = toText ? item.target : item.initial;

    const timer = setInterval(() => {
        iterations++;

        if (iterations >= maxIterations) {
            clearInterval(timer);
            item.element.textContent = finalContent;
            item.isAnimating = false;
        } else {
            const randomChar = characters[Math.floor(Math.random() * characters.length)];
            item.element.textContent = randomChar;
        }
    }, interval);
}

function triggerScramble(toText) {
    elements.forEach((item, index) => {
        if (!item.isAnimating) {
            setTimeout(() => {
                scrambleEffect(item, index, toText);
            }, index * 120);
        }
    });
}

init();

setTimeout(() => {
    isShowingText = true;
    triggerScramble(isShowingText);
}, 2000);

container.addEventListener('click', () => {
    const isAnimating = elements.some(item => item.isAnimating);
    if (!isAnimating) {
        isShowingText = !isShowingText;
        triggerScramble(isShowingText);
    }
});