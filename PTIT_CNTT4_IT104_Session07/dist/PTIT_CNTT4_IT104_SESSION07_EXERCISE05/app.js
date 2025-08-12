console.log("Bài 5: ");
export class Account {
    constructor(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }
    login() { }
    logout() {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        }
    }
}
export class UserAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    login() {
        if (this.status) {
            console.log("Đăng nhập thành công");
            this.isLogin = true;
        }
        else {
            console.log("Tài khoản bị khóa");
        }
    }
}
const user = new UserAcc(1, "Jiren", "top1server", false, "God", true);
user.login();
user.logout();
