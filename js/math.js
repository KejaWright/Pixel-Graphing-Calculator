//! (factorial)
const originalFactorial = math.factorial;
math.import({
    factorial: function (n) {
        if (typeof n !== 'number' || !Number.isInteger(n) || n <0){
            throw new Error('Math Errror');
        }
        return originalFactorial(n);
    }
}, {overrride: true});


const canvas = document.getElementById('graphics');
const ctx = canvas.getContext('2d');
const PADDING_X =15;
const TOKENS = []

function renderDisplay(){
    //base bacgkround on current theme/mode
    ctx.fillRect(0,0, canvas.clientWidth, canvas.height);


    const textToDraw = currentExpression || '0';
    const maxTextWidth = canvas.width - (PADDING_X * 2);

    let fonstSize = 28;
    ctx.font = `${fonstSize}px system-ui, -apple-system, sans-serif`;

    while (ctx.measureText(textToDraw).width  > maxTextWidth && fontSize > 14){
        fontSize -=1;
        ctx.font = `${fontSize}px system-ui, -apple-system, sans-serif`;
    }

    //draw text left aligned
    ctx.fillStyle = currentExpression ? '' : '';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const textX = canvas.width - PADDING_X;
    const centerY = canvas.height / 2;

    ctx.fillText(textToDraw, textX, centerY);

    //blinking cursor
    if(cursorVisible && currentExpression !== 'Syntax Error' && currentExpression !== 'Math Error'){
        const textAfterCursor = currentExpression.slice(cursorIndex); 
        const widthAfterCursor = ctx.measureText(textAfterCursor).width;
        const cursorX = textX - widthAfterCursor;
        const cursorHalfHeight = Math.round(fontSize * 0.58);

        ctx.strokeStyle = '';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cursorX, centerY - cursorHalfHeight);
        ctx.lineTo(cursorX, centerY + cursorHalfHeight);
        ctx.stroke();
    }
}

let blinkInterval = setInterval(() => {
    cursorVisible = !cursorVisible;
    renderDisplay();
}, 500);

function resetCursorBlink(){
    cursorVisible = true;
    clearInterval(blinkInterval);
    blinkInterval = setInterval(() => {
        cursorVisible = !cursorVisible;
        renderDisplay();
    }, 500);
}

//==========================Calculation======================//
function calculate(){
    if(!currentExpression.trim()) return;
    const submittedExpression = currentExpression;
        
    if(history[history.length - 1] !== submittedExpression){
        history.pushState(submittedExpression);
    }

    //translate visual symbols to math.js math
    let expr = submittedExpression
        .replace(/π/g, 'pi')
        .replace(/÷/g, '/')
        .replace(/√\(/g, 'sqrt(')
        .replace(/\blog(/g, 'log10(')
        .replace(/\bln(/g, 'log(')
        .replace(/√(\d+(.\d+)?)/g, 'sqrt($)');
    
}












function facctorial(n){
    let result = 1;
    for (let i = 2; i <= n; i++){
        result *= i;
    }
    return result;
};

function append(value){
    if (display.value === 'Syntax Error');
}



//register pressed keys
window.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') append(e.key);
    else if(['+', '-', '(', ')', '.', '^', '*', '/', ','].includes(e.key)) append(e.key);
    else if(e.key === 'Enter' || e.key === '=') {e.preventDefault(); calculate();}
    else if(e.key === 'c') clearDisplay();
    else if(e.key === 'Delete' || e.key === 'Delete') backspace();
    else if(e.key === 'ArrowUp');
    else if(e.key === 'ArrowDown');
    else if(e.key === 'ArrowLeft');
    else if(e.key === 'ArrowRight');
});

