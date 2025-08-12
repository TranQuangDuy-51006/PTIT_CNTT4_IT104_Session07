console.log("Bài 2: ");

class Vehicle {
  protected name: string;
  protected speed: number;
  protected id: number;
  constructor(name: string, speed: number, id: number) {
    this.name = name;
    this.speed = speed;
    this.id = id;
  }
  slowDown(setDownSpeed: number): void {
    if (setDownSpeed > 0) {
      this.speed =
        this.speed - setDownSpeed < 0 ? 0 : this.speed - setDownSpeed;
    }
  }
  speedUp(setUpSpeed: number): void {
    if (setUpSpeed > 0) {
      this.speed = this.speed + setUpSpeed;
    }
  }
  showSpeed(): void {
    console.log(this.speed + "km/h");
  }
}

class Bicycle extends Vehicle {
  private gear: number;
  constructor(name: string, speed: number, id: number, gear: number) {
    super(name, speed, id);
    this.gear = gear;
  }
  showInfo(): void {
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
