interface IPayment {
    sum: number;
    from: number;
    to: number;
}

enum PaymentStatus {
    Success = 'success',
    Failed = 'failed',
}

interface IPaymentRequest extends IPayment { }

interface IDataSuccess extends IPayment {
    databaseId: number;
}

interface IDataFailed {
    errorMessage: string;
    errorCode: number;
}

interface IResponseSuccess {
    status: PaymentStatus.Success;
    data: IDataSuccess;
}

interface IResponseFailed {
    status: PaymentStatus.Failed;
    data: IDataFailed;
}

// function isResSuccess(res: IResponseSuccess | IResponseFailed): res is IResponseSuccess {
//     if (res.data === undefined) {
//         return false
//     }
//     return typeof res.data.databaseId === 'number';
// }

function isResSuccess(res: IResponseSuccess | IResponseFailed): res is IResponseSuccess {
    return 'databaseId' in res?.data;
}

function getIdFromData(res: IResponseSuccess | IResponseFailed): number {
    if (isResSuccess(res)) {
        return res.data.databaseId;
    }
    return null;
}


getIdFromData({
    status: PaymentStatus.Success,
    data: {
        databaseId: 222,
        sum: 22,
        from: 33,
        to: 44,
    }
});


interface ISettings {
    theme: string,
    language: string,
    notifications?: boolean,
}

function showInformation(settings: ISettings): void {
    console.log(`Тема: ${settings.theme}, Язык: ${settings.language}, Уведомления: ${getNotification(settings.notifications)}`);
}

function getNotification(notofication: boolean | undefined): string {
    if (notofication) {
        return 'включены';
    } else if (notofication === false) {
        return 'отключены';
    } else {
        return 'не указаны';
    }
}

showInformation({theme: "dark", language: "ru", notifications: true});
showInformation({theme: "light", language: "en"});



/*-=-=-=-=-=-=-=-=-*/

const testData: unknown[] = ["hello", 42, true, "world", 3.14];

function isString(item: unknown): item is string {
    return typeof item === 'string';
}

function isNumber(item: unknown): item is number {
    return typeof item === 'number';
}

function logItemType(items: unknown[]): void {
    items.forEach(item => {
        if (isString(item)) {
            console.log(`Значение: ${item}, Тип: string`);
        } else if(isNumber(item)) {
            console.log(`Значение: ${item}, Тип: number`);
        } else {
            console.log(`Значение: ${item}, Тип: unknown`);
        }
    });
}

logItemType(testData);

/*-=-=-=-=-=-=-=-=-*/

type OrderStatus = "pending" | "shipped" | "delivered";
type StatusArray = OrderStatus[];

function logStatusInfo(status: StatusArray): void {
    status.forEach(item => {
        if (item === 'pending') {
            console.log(`Заказ со статусом ${item}: ожидает обработки`);
        } else if (item === 'shipped') {
            console.log(`Заказ со статусом ${item}: отправлен покупателю`);
        } else if (item === 'delivered') {
            console.log(`Заказ со статусом ${item}: доставлен получателю`);
        }
    })
}

logStatusInfo(["pending", "shipped", "delivered", "pending"]);

/*-=-=-=-=-=-=-=-=-*/

type ButtonState = "enabled" | "disabled" | "loading";
const buttonStates: ButtonState[] = ["enabled", "disabled", "loading", "enabled"];


function logButtonState(states: ButtonState[]): void | never {
    states.forEach(item => {
        switch (item) {
            case "enabled":
                console.log('Кнопка в состоянии enabled: готова к нажатию');
                break;
            case "disabled":
                console.log("Кнопка в состоянии disabled: недоступна для взаимодействия");
                break;
            case "loading":
                console.log("Кнопка в состоянии loading: выполняется операция");
                break
            default:
                const _: never = item;
                throw new Error('Unhandled format case in date-time component');
        }
    });
}

logButtonState(buttonStates);

/*-=-=-=-=-=-=-=-=-*/

type OperationResult = "success" | "error" | "timeout";

function testFunc1(list: OperationResult[]) {
    list.forEach((item: OperationResult) => {
        if (item === "success") {
            console.log('Операция завершена с результатом success: выполнена успешно');
        } else if (item === "error") {
            console.log('Операция завершена с результатом error: произошла ошибка');
        } else {
            console.log('Операция завершена с результатом timeout: превышено время ожидания');
        }
    });
}

/*-=-=-=-=-=-=-=-=-*/

type AccessLevel = "guest" | "user" | "admin";
type testObj = {
    username: string,
    accessLevel: AccessLevel,
};

function logAccessLevel(opt: testObj, lvl: AccessLevel): void {
    let isSuccess = opt.accessLevel === lvl;
    console.log(`"Пользователь ${opt.username}: доступ ${isSuccess ? 'разрешен' : 'запрещен'} для уровня ${lvl}`);
}

logAccessLevel({username: "john", accessLevel: "admin"}, "user");
logAccessLevel({username: "guest1", accessLevel: "guest"}, "admin");

/*-=-=-=-=-=-=-=-=-*/

type TaskStatus = "todo" | "in-progress" | "done";
type TaskObj = {
    title: string,
    status: TaskStatus,
};

function countTasksByStatus(items: TaskObj[]): void {
    const obj = items.reduce((accumulator: Record<TaskStatus, number>, item: TaskObj) => {
        accumulator[item.status] = accumulator[item.status] + 1;
        return accumulator;
    }, {"todo": 0, "in-progress": 0, "done": 0});
    for (const [key, val] of Object.entries(obj)) {
        console.log(`${key}: ${val} задач(и)`);
    }
}

/*-=-=-=-=-=-=-=-=-*/

type DisplayMode = "light" | "dark" | "auto";


function showDisplay(currentMode: DisplayMode, list: DisplayMode[]): void {
    const allIndex = list.length - 1;
    const indexOfNextElem = (list.indexOf(currentMode) === allIndex) ? 0 : list.indexOf(currentMode) + 1;
    console.log(`Переключение с режима ${currentMode} на режим ${list[indexOfNextElem]}`);
}

showDisplay("light", ["light", "dark", "auto"]);
showDisplay("auto", ["light", "dark", "auto"]);

/*-=-=-=-=-=-=-=-=-*/

type CurrencyCode = "USD" | "EUR" | "RUB";
type Money = {
    amount: number,
    currency: CurrencyCode,
};

function logMoney(money: Money): void {
    console.log(`${money.amount} ${money.currency}`);
}

logMoney({amount: 100, currency: "USD"});
logMoney({amount: 250.5, currency: "EUR"});

/*-=-=-=-=-=-=-=-=-*/

class User {
    skills: string[];
    addSkill(skill: string): void
    addSkill(skills: string[]): void
    addSkill(skillOrSkills: string | string[]): void {
        if (typeof skillOrSkills === 'string') {
            this.skills.push(skillOrSkills);
        } else {
            this.skills = [...this.skills, ...skillOrSkills];
        }
    }
}

const user = new User();
user.addSkill('sleep');
console.log(user.skills);
user.addSkill(['go', 'went', 'gone']);
console.log(user.skills);

/*-=-=-=-=-=-=-=-=-*/

interface IProduct {
    id: number,
    title: string,
    price: number,
}
interface IBaseDelivery {
    date: Date,
}
interface IHomeDelivery extends IBaseDelivery {
    address: string;
}
interface IShopDelivery extends IBaseDelivery {
    shopId: number;
}
interface ICart {
    products: IProduct[];
    delivery: IHomeDelivery | IShopDelivery;
    addProduct(product: IProduct): void;
    deleteProduct(productId: number): void;
    getSum(): number;
    setDelivery(delivery: IHomeDelivery | IShopDelivery): void;
    checkout(): void;
}



class Product implements IProduct {
    id: number;
    title: string;
    price: number;
    constructor(id: number, title: string, price: number) {
        this.id = id;
        this.title = title;
        this.price = price;
    }
}
abstract class AbstractDelivery implements IBaseDelivery {
    date: Date;
    constructor(date: Date) {
        this.date = date;
    }
}
class HomeDelivery extends AbstractDelivery implements IHomeDelivery {
    date: Date;
    address: string;
    constructor(date: Date, address: string) {
        super(date);
        this.address = address;
    }
}
class ShopDelivery extends AbstractDelivery implements IShopDelivery {
    date: Date;
    shopId: number;

    constructor(date: Date, shopId: number) {
        super(date);
        this.shopId = shopId;
    }

}
class Cart implements ICart {
    products: IProduct[] = [];
    delivery: IHomeDelivery | IShopDelivery;

    addProduct(product: IProduct) {
        this.products.push(product);
    }
    deleteProduct(productId: number) {
        this.products = this.products.filter(product => product.id !== productId);
    }
    getSum() {
        return this.products.reduce((prev, current) => {
            return prev + current.price;
        }, 0);
    }
    setDelivery(delivery: IHomeDelivery | IShopDelivery) {
        if (delivery instanceof HomeDelivery || delivery instanceof ShopDelivery) {
            this.delivery = delivery;
        }
    }
    checkout() {
        return this.products.length && 'date' in this.delivery;
    }
}

const testProduct = new Product(1, 'Тестовый продукт №1', 1300);
const homeDelivery = new HomeDelivery(new Date(), 'Москва, ул. Комарова, д. 10, 3 подъезд, 10 этаж, кв. 54');
const shopDelivery = new ShopDelivery(new Date(), 13);

/*-=-=-=-=-=-=-=-=-*/
//Необходимо реализовать абстрактный класс Logger с 2-мя методами абстрактным - log(message): void и printDate - выводящий в log дату.
//К нему необходимо сделать реальный класс, который бы имел метод: logWithDate,выводящий сначала дату, а потом заданное сообщение

abstract class Logger {
    abstract log(message: string): void
    printDate(date: Date) {
        this.log(date.toDateString());
    }
}

class RealLogger extends Logger {
    log(message: string) {
        console.log(message);
    }
    logWithDate(message: string) {
        this.printDate(new Date());
        this.log(message);
    }
}

/*-=-=-=-=-=-=-=-=-*/

class Product {
    name: string;

    constructor(nm: string) {
        this.name = nm;
    }
}

const PrInstance = new Product('Gonzik');
console.log(PrInstance.name);

/*-=-=-=-=-=-=-=-=-*/

class Car {
    private _speed: number = 0
    get speed() {
        return this._speed;
    }
    accelerate(newSpeed: number) {
        this._speed += newSpeed;
    }
}

/*-=-=-=-=-=-=-=-=-*/

class Book {
    protected _pages: number = 0;
    addPages(pgs: number) {
        this._pages += pgs;
    }
    getPages() {
        return this._pages;
    }
}

const newBook = new Book();
newBook.addPages(11)
console.log(newBook.getPages());

/*-=-=-=-=-=-=-=-=-*/

class Rectangle {
    static calculateArea(w: number, h: number) {
        return w * h;
    }
    static calculatePerimeter(w: number, h: number) {
        return (w * 2) + (h * 2);
    }
}

console.log(Rectangle.calculateArea(5, 3));
console.log(Rectangle.calculatePerimeter(4, 6));

/*-=-=-=-=-=-=-=-=-*/

class Employee {
    private _salary: number = 0;
    setSalary(salary: number) {
        this._salary = salary;
    }
    getSalary() {
        return this._salary;
    }
}

const EmplInstance = new Employee();
EmplInstance.setSalary(50000);
console.log(EmplInstance.getSalary());

const EmplInstance2 = new Employee();
EmplInstance2.setSalary(75000);
EmplInstance2.setSalary(60000);
console.log(EmplInstance2.getSalary());

/*-=-=-=-=-=-=-=-=-*/

class Student {
    name: string;
    age: number;

    constructor(nm: string, ag: number) {
        this.name = nm;
        this.age = ag;
    }

    getInfo() {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

const newStudent = new Student('Enik', 35);
console.log(newStudent.getInfo());

/*-=-=-=-=-=-=-=-=-*/

abstract class Shape {
    protected PI: number = Math.PI;
    abstract getArea(num: number): number
}

class Circle extends Shape {
    getArea(num: number) {
        return this.PI * num ** 2;
    }
}

/*-=-=-=-=-=-=-=-=-*/

class Library {
    private _books: string[];

    constructor() {
        this._books = ['111', '222', '333', '444', '555'];
    }
    removeBook(bookTitle: string) {
        this._books = this._books.filter(elem => elem !== bookTitle);
    }
    getBooks(): string[] {
        return this._books;
    }
}

/*-=-=-=-=-=-=-=-=-*/

class Calculator {
    private _result: number = 1;
    multiply(num: number) {
        this._result *= num;
    }
    reset() {
        this._result = 0;
    }
    getResult() {
        return this._result;
    }
}

/*-=-=-=-=-=-=-=-=-*/

class BankAccount {
    private _balance: number = 1000;
    withdraw(num: number) {
        this._balance -= num;
    }
    getBalance() {
        return this._balance;
    }
}

/*-=-=-=-=-=-=-=-=-*/

function toString<T>(data: T): string | undefined {
    if (typeof data === 'string') {
        return data;
    } else if(typeof data === 'number') {
        return data.toString()
    } else if(Array.isArray(data)) {
        return data.toString();
    } else if(typeof data === 'boolean') {
        return data.toString();
    } else {
        return undefined;
    }
}

/*-=-=-=-=-=-=-=-=-*/

const data = [
    { id: 2, name: 'Петя' },
    { id: 1, name: 'Вася' },
    { id: 3, name: 'Надя' },
];

interface ISortableObject {
    id: number,
}


function SortIObject<T extends ISortableObject>(data: T[]): T[] {
    return data.sort((a, b) => {
        return a.id - b.id;
    })
}

const SortedData = SortIObject(data);
console.log(SortedData);

/*-=-=-=-=-=-=-=-=-*/

