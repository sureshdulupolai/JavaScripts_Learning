// while loop
// ----------------------------------------------------

// 
let rep = 1;
while (rep <= 10){
    console.log(rep);
    rep++;    
};

//
let dice = Math.trunc(Math.random()*6 )+1;
console.log(dice);

while (dice !== 6){
    console.log(`You rolled a ${dice}`);
    dice = Math.trunc(Math.random()*6) +1;

    if (dice === 6) console.log(`This game is about to end`);
    
}
console.log(dice);






// ------------------------------------------------------------------------------------------------------
// 7 to 9


