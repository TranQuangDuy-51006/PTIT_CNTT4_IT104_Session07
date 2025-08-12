console.log("Bài 7: ");
export class Account {
    constructor(accountNumber) {
        this.balance = 0;
        this.history = [];
        this.status = 1;
        this.accountNumber = accountNumber;
    }
    deposit(money) {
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
    withdraw(money) { }
    showHistory() {
        console.log(this.history);
    }
}
class SavingAccount extends Account {
    constructor(accountNumber, interestRate) {
        super(accountNumber);
        this.interestRate = interestRate;
    }
    withdraw(money) {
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
