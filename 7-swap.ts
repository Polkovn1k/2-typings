const obj: Record<string, number> = {
    a: 1,
    b: 2
}

function swapKeysAndValues<T extends string, Y extends number>(obj: Record<T, Y>): Record<Y, T> {
    return Object.entries(obj).reduce((sum, current) => {
        console.log(current[1]);
        console.log(current[0]);
        sum[current[1]] = current[0];
        return sum;
    }, {});
}

const res = swapKeysAndValues(obj);
/*
{
  1: 'a',
  2: 'b'
}
*/
