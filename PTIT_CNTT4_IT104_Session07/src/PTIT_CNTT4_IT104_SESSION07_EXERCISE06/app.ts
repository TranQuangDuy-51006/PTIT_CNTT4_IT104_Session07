console.log("Bài 6: ");

import {
  Account,
  UserAcc,
} from "../PTIT_CNTT4_IT104_SESSION07_EXERCISE05/app.js";

class adminAcc extends Account {
  banUser(userID: number): void {
    for (let value of listUser) {
      if (userID === value.id) {
        console.log("Đã khóa tài khoản " + value.userName);

        value.status = false;
      }
    }
  }
}

const user1 = new UserAcc(1, "Gorilla", "C1012Lo23", false, "user", true);
const user2 = new UserAcc(2, "Meomeo", "j97bentre", false, "user", true);
const user3 = new UserAcc(3, "Domic", "O0a9we1", false, "user", true);
const ad = new adminAcc(0, "Jiren", "010k1k13", true, "ADMIN");

const listUser: UserAcc[] = [];
listUser.push(user1);
listUser.push(user2);
listUser.push(user3);

user2.login();
user2.logout();
ad.banUser(2);
user2.login();
user2.logout();
