function Person(name, age) {
this.name = name;
this.age = age;
this.human = true;
}

// Item A
function Person(name, age) {
    this.name = name;
    this.age = age;
    this.human = true;

    this.canDrive = function() {
        return this.age >= 16;
    };
}

const person1 = new Person("Alice", 25);

// Item B
const person2 = new Person("Bob", 15);

// Item C
console.log("Person 1:", person1);
console.log("Person 2:", person2);

// Item D
class PersonClass {
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this.human = true;
    }

    canDrive() {
        return this.age >= 16;
    }
}

const person3 = new PersonClass("Charlie", 14);
console.log("Person 3:", person3);

// Item E

console.log("Can Person 1 drive?", person1.canDrive()); // true
console.log("Can Person 2 drive?", person2.canDrive()); // false
console.log("Can Person 3 drive?", person3.canDrive()); // false
