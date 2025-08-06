//
const johnArray = [
  "John",
  "Doe",
  2025 - 1991,
  "Trainer",
  ["Michael", "Steven", "Peter"],
  true,
];

// loop running in reverse order
for (let i=johnArray.length - 1; i>=0; i--) {
    console.log(johnArray[i]);
}


// for loop inside for loop

for (let i=1; i<=3; i++) {
    for (let j=1; j<=3; j++) {
        console.log(`i: ${i}; j: ${j}`);
    }
    console.log(``);
}