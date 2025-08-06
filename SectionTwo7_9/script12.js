// while loop
// -----------------------------------------------------------------------------------------------------

//
let rep = 1;
while (rep <= 10) {
    console.log(rep);
    rep++;
}

//
let dice = Math.trunc(Math.random() * 6) + 1;
console.log(dice);

while (dice !== 6) {
    console.log(`You just rolled a ${dice}!`);
    dice = Math.trunc(Math.random() * 6) + 1;

    if (dice === 6) console.log("You just rolled a 6, your loop is about to end!");
}
