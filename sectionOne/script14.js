// object methods
// -------------------------------------------------------

//
const john = {
    firstName: 'John',
    lastName: 'Doe',
    birthYear: 1991,
    profession: "Programmer",
    friends: ['Michael', 'Steven', 'Peter'],
    hasDriversLicense: true,

    // function attached to an object is called as method
    calcAgeOne: function (birthYear) {
        return 2025 - birthYear;
    },

    // 'this' : When the property is within the same object
    // 'this' : excute only within the object
    calcAgeTwo: function () {
        console.log(this);    
    },

    calcAgeThree: function(){
        // 'this' : is the object itself
        // 'this.bithYear' accessess the property 'birthYear' with the object 'John'
        return 2025 - this.birthYear;
    },

    calcAgeFour: function () {
        this.age = 2025 - this.birthYear;
        return this.age;
    },

    //
    getSummary: function () {
        return `${this.firstName} is a ${this.calcAgeFour()}-years old 
            ${john.profession}, and he has ${this.hasDriversLicense ? 'a' : 'no'} 
                driver's license!`; 
    },
};



//
console.log(john.calcAgeOne(1991));
console.log(john['calcAgeOne'](1991));

//
console.log(john.calcAgeOne(john.birthYear));
console.log(john['calcAgeOne'](john.birthYear));

//
john.calcAgeTwo();

//
console.log(john.calcAgeThree());

// 
console.log(john.calcAgeFour()); 

//
console.log(john.getSummary());

//







// ------------------------------------------------------------------------------------------------------
// 7 to 9


