console.log("Bài 5: ");

export class Account {
  public id: number;
  public userName: string;
  private password: string;
  public isLogin: boolean;
  public role: string;
  constructor(
    id: number,
    userName: string,
    password: string,
    isLogin: boolean,
    role: string
  ) {
    this.id = id;
    this.userName = userName;
    this.password = password;
    this.isLogin = isLogin;
    this.role = role;
  }

  login(): void {}
  logout(): void {
    if (this.isLogin) {
      console.log("Đăng xuất thành công");
      this.isLogin = false;
    }
  }
}

export class UserAcc extends Account {
  public status: boolean;
  constructor(
    id: number,
    userName: string,
    password: string,
    isLogin: boolean,
    role: string,
    status: boolean
  ) {
    super(id, userName, password, isLogin, role);
    this.status = status;
  }

  login(): void {
    if (this.status) {
      console.log("Đăng nhập thành công");

      this.isLogin = true;
    } else {
      console.log("Tài khoản bị khóa");
    }
  }
}

const user = new UserAcc(1, "Jiren", "top1server", false, "God", true);

user.login();
user.logout();
