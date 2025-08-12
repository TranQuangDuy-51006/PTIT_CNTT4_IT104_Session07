console.log("Bài 4: ");

abstract class Person {
  public name: string;
  constructor(name: string) {
    this.name = name;
  }
  displayInfo(): void {}
}

class Student extends Person {
  private id: string;
  constructor(name: string, id: string) {
    super(name);
    this.id = id;
  }
  displayInfo(): void {
    console.log(`Mã sinh viên: ${this.id}| Tên: ${this.name}`);
  }
}

class Teacher extends Person {
  private subject: number;
  constructor(name: string, subject: number) {
    super(name);
    this.subject = subject;
  }
  displayInfo(): void {
    console.log(
      `Tên giảng viên: ${this.name}| Số môn giảng dạy: ${this.subject}`
    );
  }
}

const student = new Student("Yiwei", "SGP_TOP001");
const teacher = new Teacher("Jiren", 5);

student.displayInfo();
teacher.displayInfo();
