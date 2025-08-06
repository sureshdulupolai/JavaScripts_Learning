const day = prompt("Enter the day of the weeks: ");

switch(day){
    case 'Monday':
        console.log('Plan out for the entire weeks');
        break;

    case 'Tuesday':
        console.log('Prepare pratical examples for the course1');
        break;
    
    case 'Wednesday':
        // emoty

    case 'Thursday':
        console.log('Lets do some hardcore coding!');
        break;

    case 'Friday':
        console.log('Well lets finally teach!');
        break;
    
    case 'Saturday':
        console.log('This is the day to date');
        break;

    default:
        console.log('What a waste!');        
} 

if(day === 'Monday'){
    console.log("print monday"); 

} else if (day === 'Tuesday'){
    console.log("print tuesday");

} else if (day ==='Wednesday'){
    console.log("print tuesday");

} else if (day ==='Thursday'){
    console.log("print thursday");

} else if (day ==='Friday'){
    console.log("print friday");

}else if (day === 'Saturday'){
    console.log("print saturday");

} else {
    console.log('invalid');    
}


// -------------------------------------------------------------------------------------------------------------
// 7 to 9

// assignment
let x = 10 + 5;
console.log(x);

// x = x + 10;
x += 10;

// x = x - 10;
x -= 10;

// x = x * 10;
x *= 10;

// x = x / 10;
x /= 10;

// x = x ** 10;
x **= 10;

// increement x by 1
x++;

// decreement x by 1
x--;


// comparison operator

console.log(5 > 2);
console.log(2 < 5);
console.log(5 >= 2);
console.log(2 <= 5);
console.log(2 == 2);
console.log(2 != 2);


// assignment

let a, b;
a = b = 25 - 2;