"use strict";
console.log("Bài 4: ");
class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() { }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Mã sinh viên: ${this.id}| Tên: ${this.name}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Tên giảng viên: ${this.name}| Số môn giảng dạy: ${this.subject}`);
    }
}
const student = new Student("Yiwei", "SGP_TOP001");
const teacher = new Teacher("Jiren", 5);
student.displayInfo();
teacher.displayInfo();
