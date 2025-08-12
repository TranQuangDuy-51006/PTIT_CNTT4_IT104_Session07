"use strict";
console.log("Bài 3:");
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log("Con " + this.name);
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("Gâu gâu");
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("Meo meo");
    }
}
const dog = new Dog("Mèo");
const cat = new Cat("Chó");
dog.printName();
dog.makeNoise();
cat.printName();
cat.makeNoise();
