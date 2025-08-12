console.log("Bài 1:");

class Employee {
  public name: string;
  protected company: string;
  public phone: string;
  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }
  printInfo(): void {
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
  public teamSize: number;
  constructor(name: string, company: string, phone: string, teamSize: number) {
    super(name, company, phone);
    this.teamSize = teamSize;
  }
  printInfo(): void {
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
