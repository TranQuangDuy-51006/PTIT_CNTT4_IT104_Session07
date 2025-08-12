"use strict";
console.log("Bài 2: ");
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(setDownSpeed) {
        if (setDownSpeed > 0) {
            this.speed =
                this.speed - setDownSpeed < 0 ? 0 : this.speed - setDownSpeed;
        }
    }
    speedUp(setUpSpeed) {
        if (setUpSpeed > 0) {
            this.speed = this.speed + setUpSpeed;
        }
    }
    showSpeed() {
        console.log(this.speed + "km/h");
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`
        Name: ${this.name}
        Speed: ${this.speed}
        ID: ${this.id}
        Gear: ${this.gear}
        `);
    }
}
const bike = new Bicycle("Butterfly", 30, 1, 3);
bike.showInfo();
bike.slowDown(100);
bike.showSpeed();
bike.speedUp(50);
bike.showSpeed();
