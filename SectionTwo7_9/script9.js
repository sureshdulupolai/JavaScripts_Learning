// objects methods
// -------------------------------------------------------------------------------------------------

const johnObject = {
    firstName: "John",
    lastName: "Doe",
    birthYear: 1991,
    profession: "Trainer",
    friends: ["Michael", "Steven", "Peter"],
    hasDriversLicense: true,

    // function attached to an object is called as method
    calcAgeOne: function (birthYear) {
        return 2025 - birthYear;
    },

    // 'this' property resembles the 'johnObject' itself
    // 'this' property can only be used within the object and not outside the object
    calcAgeTwo: function () {
        console.log(this);
        return 2025 - this.birthYear
    },

    //
    calcAgeThree: function () {
        this.age = 2025 - this.birthYear;
        return this.age;
    },

    //
    getSummary: function () {
        return `${this.firstName} is a ${this.calcAgeThree()}-years old ${johnObject.profession}, and he has ${this.hasDriversLicense ? "a" : "no"} driver's license!`;
    },
}

//
console.log(johnObject.calcAgeOne(1991));
console.log(johnObject["calcAgeOne"](1991));

//
console.log(johnObject.calcAgeOne(johnObject.birthYear));
console.log(johnObject["calcAgeOne"](johnObject.birthYear));

//
console.log(johnObject.calcAgeTwo());

//
console.log(johnObject.calcAgeThree());

//
console.log(johnObject.getSummary());