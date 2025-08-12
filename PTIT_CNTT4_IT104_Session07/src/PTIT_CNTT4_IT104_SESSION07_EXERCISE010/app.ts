console.log("Bài 10: ");

class MenuItem {
  public id: number;
  public name: string;
  public price: number;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

class Table {
  public id: number;
  public capacity: number;
  public available: boolean;

  constructor(id: number, capacity: number, available: boolean = true) {
    this.id = id;
    this.capacity = capacity;
    this.available = available;
  }
}

class Reservation {
  public id: number;
  public customerName: string;
  public tableId: number;

  constructor(id: number, customerName: string, tableId: number) {
    this.id = id;
    this.customerName = customerName;
    this.tableId = tableId;
  }
}

class Order {
  public id: number;
  public tableId: number;
  public items: MenuItem[];

  constructor(id: number, tableId: number, items: MenuItem[]) {
    this.id = id;
    this.tableId = tableId;
    this.items = items;
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}

class Restaurant {
  public menu: MenuItem[] = [];
  public tables: Table[] = [];
  public reservations: Reservation[] = [];
  public orders: Order[] = [];

  addMenuItem(item: MenuItem) {
    this.menu.push(item);
  }

  addTable(table: Table) {
    this.tables.push(table);
  }

  makeReservation(customerName: string, tableId: number) {
    const table = this.tables.find((t) => t.id === tableId);

    if (!table) {
      console.log(`Bàn ${tableId} không tồn tại.`);
      return;
    }

    if (!table.available) {
      console.log(`Bàn ${tableId} đã được đặt.`);
      return;
    }

    table.available = false;
    const reservationId = Date.now();
    this.reservations.push(
      new Reservation(reservationId, customerName, tableId)
    );
    console.log(`Đặt bàn ${tableId} thành công cho ${customerName}.`);
  }

  placeOrder(tableId: number, items: MenuItem[]) {
    const table = this.tables.find((t) => t.id === tableId);
    if (!table) {
      console.log(`Bàn ${tableId} không tồn tại.`);
      return;
    }

    if (table.available) {
      console.log(`Bàn ${tableId} chưa được đặt, không thể gọi món.`);
      return;
    }

    const orderId = Date.now();
    this.orders.push(new Order(orderId, tableId, items));
    console.log(`Gọi món cho bàn ${tableId} thành công.`);
  }

  generateBill(tableId: number) {
    const tableOrders = this.orders.filter(
      (order) => order.tableId === tableId
    );
    if (tableOrders.length === 0) {
      console.log(`Không có đơn hàng nào cho bàn ${tableId}.`);
      return;
    }

    const total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
    console.log(`Tổng hóa đơn cho bàn ${tableId}: ${total} VND`);

    const table = this.tables.find((t) => t.id === tableId);
    if (table) {
      table.available = true;
    }

    this.orders = this.orders.filter((order) => order.tableId !== tableId);
  }
}

const myRestaurant = new Restaurant();

myRestaurant.addMenuItem(new MenuItem(1, "Mì tôm 2 trứng", 10000));
myRestaurant.addMenuItem(new MenuItem(2, "Bánh mì rambo", 55000));
myRestaurant.addMenuItem(new MenuItem(3, "Matcha đá xay (ko đá)", 20000));
myRestaurant.addTable(new Table(1, 4));
myRestaurant.addTable(new Table(2, 2));
myRestaurant.makeReservation("Jiren", 1);
myRestaurant.placeOrder(1, [myRestaurant.menu[0], myRestaurant.menu[2]]);
myRestaurant.placeOrder(1, [myRestaurant.menu[1]]);
myRestaurant.generateBill(1);
