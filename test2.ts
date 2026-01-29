function first<T>(data: T[]): T | undefined {
    if (!Array.isArray(data)) {
        return undefined
    }
    return data[0];
}

// Тестовые данные
const numbers = [1, 2, 3, 4, 5];
const strings = ['hello', 'world'];
const empty: number[] = [];

/*-=-=-=-=-=-=-=-=-*/

class Pair<A, B> {
    private first: A;
    private second: B;
    constructor(first: A, second: B) {
        this.first = first;
        this.second = second;
    }
    getPair(): [A, B] {
        return [this.first, this.second];
    }
}

// Тестирование
const numberStringPair = new Pair(42, "hello");
const booleanNumberPair = new Pair(true, 3.14);

/*-=-=-=-=-=-=-=-=-*/

interface ICombinedObject<A, B> {
    first: A;
    second: B;
}

function combine<A, B>(first: A, second: B): ICombinedObject<A, B> {
    return {
        first,
        second,
    }
}

/*-=-=-=-=-=-=-=-=-*/

function filterArray<T>(arr: T[], CB: (item: T) => item is T) {
    return arr.filter(CB);
}

// Тестирование
const numbers = [1, 2, 3, 4, 5];
const strings = ['apple', 'banana', 'cherry'];

/*-=-=-=-=-=-=-=-=-*/

class Container<V> {
    private data: V;
    private description: string;
    constructor(data: V, description: string) {
        this.data = data;
        this.description = description;
    }
    getValue(): V {
        return this.data;
    }
    getDescription(): string {
        return this.description;
    }
}

/*-=-=-=-=-=-=-=-=-*/

const field = 'item';

function SingleField<T>(val: T) {
    return {
        [field]: val,
    };
}

/*-=-=-=-=-=-=-=-=-*/

interface IResult<T, E> {
    success: boolean;
    data?: T;
    error?: E;
}

const ok: IResult<string, number> = {
    success: true,
    data: "операция выполнена"
};
const fail: IResult<string, number> = {
    success: false,
    error: 404
};

/*-=-=-=-=-=-=-=-=-*/

function findElement<T>(arr: T[], CB: (item: T) => boolean): T | undefined {
    return arr.find(CB);
}

/*-=-=-=-=-=-=-=-=-*/

type Obj<T> = Record<number, T>;

function ArrToObject<T>(arr: T[]): Obj<T> {
    return arr.reduce<Obj<T>>((sum: Obj<T>, current: T, index: number) => {
        sum[index] = current;
        return sum;
    }, {});
}

/*-=-=-=-=-=-=-=-=-*/

function repeat<T>(data: T, count: number): T[] {
    const arr = new Array(count);
    return arr.fill(data);
}

/*-=-=-=-=-=-=-=-=-*/

