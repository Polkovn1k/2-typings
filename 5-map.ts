type DataType = Record<string, unknown>;

class MyCustomMap {
    private _mapList: Record<number, DataType>;
    constructor() {
        this._mapList = {};
    }
    set(key: string, value: unknown): void {
        const hashFromKey = this.simpleHash(key);
        if (hashFromKey in this._mapList) {
            this._mapList[hashFromKey][key] = value;
        } else {
            this._mapList[hashFromKey] = {
                [key]: value,
            };
        }
    }
    delete(key: string): boolean {
        const hashFromKey = this.simpleHash(key);
        if (!(hashFromKey in this._mapList)) {
            return false;
        } else {
            const buckets = this._mapList[hashFromKey];
            return delete buckets[key];
        }
    }
    get(key: string): unknown | undefined {
        const hashFromKey = this.simpleHash(key);
        const buckets = this._mapList[hashFromKey]
        if (buckets) {
            return buckets[key];
        } else {
            return undefined;
        }
    }
    clear(): void {
        this._mapList = {};
    }
    simpleHash(key: string): number {
        let defaultString: string;
        if (key.length > 0) {
            defaultString = key;
        } else {
            defaultString = ' ';
        }
        return defaultString.charCodeAt(1);
    }
}

let weatherMap = new MyCustomMap();
weatherMap.set('London', 20);
weatherMap.set('Berlin', 25);
weatherMap.get('Berlin');
weatherMap.delete('Berlin');
weatherMap.clear();
