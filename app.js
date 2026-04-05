let fonts = document.getElementById('fonts');
let fsize = document.getElementById('fsize');
let increase = document.getElementById('increase');
let decrease = document.getElementById('decrease');
let bold = document.getElementById('bold');
let italic = document.getElementById('italic');
let strike = document.getElementById('strike');
let underline = document.getElementById('underline');
let fcolor = document.getElementById('fcolor');
let bg = document.getElementById('bg');
let left = document.getElementById('left');
let right = document.getElementById('right');
let center = document.getElementById('center');
let justify = document.getElementById('justify');
let para = document.getElementById('para');
let clear = document.getElementById('clear');
let container = document.getElementById('container');
let size = 1;

// Font Family
fonts.addEventListener('click', ()=>{
    para.style.fontFamily = fonts.value;
})

// Font Size
fsize.addEventListener('click', ()=>{
    para.style.fontSize = fsize.value + 'px';
})

// Font Increase 
increase.addEventListener('click', ()=>{
    size = size + 0.1;
    para.style.fontSize = size + 'em';
})

// Font Decrease
decrease.addEventListener('click', ()=>{
    size = size - 0.1;
    if(size < 0.1) size = 0.1;
    para.style.fontSize = size + 'em';
})

// Font Weight
bold.addEventListener('click', ()=>{
    para.style.fontWeight = 'bold';
})

// Italic
italic.addEventListener('click', ()=>{
    para.style.fontStyle = 'italic';
})

// Strike Through
strike.addEventListener('click', ()=>{
    para.style.textDecoration = 'line-through'
})

// Underline
underline.addEventListener('click', ()=>{
    para.style.textDecoration = 'underline';
})

// Font Color
fcolor.addEventListener('input', ()=>{
    para.style.color = fcolor.value;
})

// Page Color
bg.addEventListener('input', ()=>{
    container.style.backgroundColor = bg.value;
})

// Left Align
left.addEventListener('click', ()=>{
    para.style.textAlign = 'left';
})

// Right Align
right.addEventListener('click', ()=>{
    para.style.textAlign = 'right';
})

// Center Align
center.addEventListener('click', ()=>{
    para.style.textAlign = 'center';
})

// Justify Align
justify.addEventListener('click', ()=>{
    para.style.textAlign = 'justify';
})

// Clear Formatting
clear.addEventListener('click', ()=>{
    para.style = 'none';
    container.style = 'none';
})