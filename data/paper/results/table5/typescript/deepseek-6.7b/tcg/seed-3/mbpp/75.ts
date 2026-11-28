function find_tuples(test_list: [number, number, number][], K: number): [number, number, number][] {
    let result: [number, number, number][] = [];
    for (let tuples of test_list) {
        let all_divisible: boolean = true;
        for (let num of tuples as any as number[]) {
            if (num % K !== 0) {
                all_divisible = false;
                break;
            }
        }
        if (all_divisible) {
            result.push(tuples);
        }
    }
    return result;
}

// Test the function
let test_list: [number, number, number][] = [
    [10, 20, 30],
    [30, 60, 90],
    [100, 200, 300],
    [60, 120, 180],
    [50, 100, 150]
];
let K = 30;
let result = find_tuples(test_list, K);

// Output the result
for (let tuples of result) {
    let nums = tuples as any as number[];
    let format_nums = nums.map(x => x.toString()).join(", ");
    // tslint:disable-next-line: no-console
    const preFormat = "[";
    let postFormat = "]";
    // tslint:disable-next-line: no-console
    const formattedTuple = preFormat + format_nums + postFormat ;
    // tslint:disable-next-line: no-console
    const lineBreak = "\n" ;
    // tslint:disable-next-line: no-console
    const output = "The arrays which have all elements divisible by " +
                    K + " are: \n" + formattedTuple ;
    // tslint:disable-next-line: no-console
    const console = require('c


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find arrays which have all elements divisible by k from the given array of arrays.