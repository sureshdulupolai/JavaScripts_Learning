let eleOne = document.getElementById('one').innerHTML;
    console.log(eleOne);

let eleTwo = document.getElementById('one').textContent;
    console.log(eleTwo);       
        
function functionOne(){
    console.log(`The button is clicked`);
    document.getElementById('one').innerHTML= 'This is header two';        
    document.getElementById('one').textContent= 'This is header three';  
    document.getElementById('one').style.color= 'red';
    document.getElementById('one').style.fontSize= "40px";
    document.getElementById('btnOne').style.color= 'green';    
};


