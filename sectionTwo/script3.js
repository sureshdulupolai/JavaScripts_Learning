hOne = document.getElementById('hOne');
let btn = document.getElementById('btn')

function functionToggle() {
    if (btn.style.color === 'crimson') {
        btn.style.color = 'aqua';
        hOne.style.color = 'hotpink';

    }else if (btn.style.color === 'aqua') {
        btn.style.color = 'crimson';
        hOne.style.color = 'yellowgreen';
    }; 
};  
