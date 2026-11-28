function monotonic(l: number[]): boolean {
    return (l.every((v, i) => i === 0 || l[i-1] <= v) || l.every((v, i) => i === 0 || l[i-1] >= v));
}

let l1: number[] = [1, 2, 4, 20];
let l2: number[] = [1, 20, 4, 10];
let l3: number[] = [4, 1, 0, -10];

// Fucntion call with arrays.
let res1: boolean = monotonic(l1);    
let res2: boolean = monotonic(l2);
let res3: boolean = monotonic(l3);

// Print results.


// Uncomment to print results
// console.log(res1);  //Expected: true
// console.log(res2);  //Expected: false
// console.log(res3);  //Expected: true


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Return true is array elements are monotonically increasing or decreasing.
//     >>> monotonic([1, 2, 4, 20])
//     true
//     >>> monotonic([1, 20, 4, 10])
//     false
//     >>> monotonic([4, 1, 0, -10])
//     true