"use strict";
console.log("Bài 1:");
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`
        Name: ${this.name}
        Company: ${this.company}
        Phone: ${this.phone}
        `);
    }
}
const employee = new Employee("A", "AAOO", "0912113");
employee.printInfo();
class Manager extends Employee {
    constructor(name, company, phone, teamSize) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo() {
        console.log(`
        Name: ${this.name}
        Company: ${this.company}
        Phone: ${this.phone}
        TeamSize: ${this.teamSize}
        `);
    }
}
const manager = new Manager("A", "AAOO", "0912113", 10);
manager.printInfo();
