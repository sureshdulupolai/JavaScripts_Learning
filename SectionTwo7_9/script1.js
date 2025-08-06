"use strict";

let hasDriversLicence = false;
const passTest = true;

if (passTest) {
    // variable not declared
    hasDriverLicence = true; // not define, by default "var hasDriverLicence"
    console.log(hasDriverLicence, "debug 1");
   
}

console.log(hasDriversLicence, "debug 2");

// reseved keyword, show error when you are using "use strict"
const interface = 100;
