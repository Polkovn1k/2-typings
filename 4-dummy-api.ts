enum Roles {
    ADMIN = 'admin',
    MODERATOR = 'moderator',
    USER = 'user',
}
enum ReqMethods {
    GET = 'GET',
    POST = 'POST',
}
type Gender = 'male' | 'female';
type Color = 'Green' | 'Brown' | 'Red' | 'Hazel' | 'White' | 'Amber' | 'Blonde' | 'Gray' | 'Blue' | 'Purple' | 'Violet' | 'Black';
type HairType = 'Curly' | 'Straight' | 'Wavy' | 'Kinky';
type CardType = 'Diners Club International' | 'Discover' | 'Mastercard' | 'JCB' | 'American Express' | 'UnionPay';
type CyrrencyCode = 'GBP' | 'EUR' | 'NZD' | 'PKR' | 'USD' | 'CAD' | 'CNY';
type CoinName = 'Bitcoin' | 'Ethereum';
type CoinNetwork = 'Ethereum (ERC20)' | 'ERC-1155' | 'ERC-165';
    interface IHairDescription {
    color: Color,
    type: HairType,
}
interface ICoordinates {
    lat: number,
    lng: number,
}
interface IAddress {
    address: string,
    city: string,
    state: string,
    stateCode: string,
    postalCode: number,
    coordinates: ICoordinates,
    country: string,
}
interface IBank {
    cardExpire: string,
    cardNumber: number,
    cardType: CardType,
    currency: CyrrencyCode,
    iban: Uppercase<string>,
}
interface ICompany {
    department: string,
    name: string,
    title: string,
    address: IAddress,
}
interface ICrypto {
    coin: CoinName,
    wallet: string,
    network: CoinNetwork,
}

interface IUser {
    id: number,
    firstName: string,
    lastName: string,
    maidenName: string,
    age: number,
    gender: Gender,
    email: string,
    phone: string,
    username: string,
    password: string,
    birthDate: string,
    image: string,
    bloodGroup: string,
    height: number,
    weight: number,
    eyeColor: Color,
    hair: IHairDescription,
    ip: string,
    address: IAddress,
    macAddress: string,
    university: string
    bank: IBank,
    company: ICompany,
    ein: string,
    ssn: string,
    userAgent: string,
    crypto: ICrypto,
    role: Roles,
}

async function  getUsers(): Promise<void> {
    try {
        const res = await fetch('https://dummyjson.com/users', {
            method: ReqMethods.GET
        });
        console.log(await res.json());
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.log(err.message);
        }
        if (err instanceof TypeError) {
            console.log('TypeError');
        }
        if (err instanceof SyntaxError) {
            console.log('SyntaxError');
        }
    }
}

await getUsers();
