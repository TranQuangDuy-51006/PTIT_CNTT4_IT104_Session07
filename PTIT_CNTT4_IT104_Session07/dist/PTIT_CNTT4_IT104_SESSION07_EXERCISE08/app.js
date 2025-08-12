import { Account } from "../PTIT_CNTT4_IT104_SESSION07_EXERCISE07/app.js";
console.log("Bài 8: ");
class CheckingAccount extends Account {
    constructor(accountNumber, overdraftLimit) {
        super(accountNumber);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(money) {
        if (this.overdraftLimit > 0 && this.balance == 0) {
            if (money > this.overdraftLimit) {
                console.log("Số tiền rút không thể vượt quá hạn mức " + this.overdraftLimit);
                return;
            }
            if (money <= 0) {
                console.log("Số tiền rút không hợp lệ");
                return;
            }
            this.overdraftLimit = this.overdraftLimit - money;
            const value = {
                money: money,
                type: "Rút",
                time: new Date(),
            };
            this.history.push(value);
            console.log("Rút tiền hạn mức");
            return;
        }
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
        console.log("Rút tiền thành công");
    }
}
const account = new CheckingAccount(1, 100000);
account.deposit(200000);
account.withdraw(20000);
account.withdraw(180000);
account.withdraw(20000);
account.withdraw(100000);
account.withdraw(80000);
account.showHistory();
