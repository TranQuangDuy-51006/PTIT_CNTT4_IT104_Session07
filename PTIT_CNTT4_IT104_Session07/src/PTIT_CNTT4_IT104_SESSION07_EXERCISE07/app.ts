console.log("Bài 7: ");

export class Account {
  public accountNumber: number;
  protected balance: number = 0;
  protected history: { money: number; type: string; time: Date }[] = [];
  protected status: number = 1;
  constructor(accountNumber: number) {
    this.accountNumber = accountNumber;
  }
  deposit(money: number): void {
    if (money <= 0) {
      console.log("Số tiền nạp lớn hơn 0");
      return;
    }
    this.balance = this.balance + money;
    const value = {
      money: money,
      type: "Nạp",
      time: new Date(),
    };
    this.history.push(value);
    console.log("Nạp thành công");
  }
  withdraw(money: number): void {}
  showHistory(): void {
    console.log(this.history);
  }
}

class SavingAccount extends Account {
  private interestRate: number;
  constructor(accountNumber: number, interestRate: number) {
    super(accountNumber);
    this.interestRate = interestRate;
  }
  withdraw(money: number): void {
    if (money > this.balance) {
      console.log("Số dư không đủ");
      return;
    }
    if (money <= 0) {
      console.log("Số tiền rút không hợp lệ");
      return;
    }
    this.balance = this.balance - money;
    const value = {
      money: money,
      type: "Rút",
      time: new Date(),
    };
    this.history.push(value);
    console.log("Rút thành công");
  }
}

const account = new SavingAccount(1, 100);
account.deposit(200000);
account.withdraw(10000);
account.showHistory();
