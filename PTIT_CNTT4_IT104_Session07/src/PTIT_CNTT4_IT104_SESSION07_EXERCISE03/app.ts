console.log("Bài 3:");

abstract class Animal {
  public name: string;
  constructor(name: string) {
    this.name = name;
  }
  abstract makeNoise(): void;
  printName() {
    console.log("Con " + this.name);
  }
}

class Dog extends Animal {
  makeNoise(): void {
    console.log("Gâu gâu");
  }
}

class Cat extends Animal {
  makeNoise(): void {
    console.log("Meo meo");
  }
}

const dog = new Dog("Mèo");
const cat = new Cat("Chó");

dog.printName();
dog.makeNoise();

cat.printName();
cat.makeNoise();
