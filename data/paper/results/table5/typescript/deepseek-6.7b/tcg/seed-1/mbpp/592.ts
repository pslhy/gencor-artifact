function sum_Of_product(n: number): number {
    let res: number = 0;
    let m: number = 2 * (n + 1);
  
    for(let i = 1; i <= m / 2; i++) {
        res += n * i * (i + 1);
    }

    return res;
}

// Tests

let n1: number = 3;
let n2: number = 2;

let expected1: number = 90;
let expected2: number = 30;

let result1: number = sum_Of_product(n1);
let result2: number = sum_Of_product(n2);

//  Assertions

if(result1 !== expected1){
  throw new Error("Test Case 1 Failed");
}

if(result2 !== expected2){
  throw new Error("Test Case 2 Failed");
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of the product of consecutive binomial co-efficients.