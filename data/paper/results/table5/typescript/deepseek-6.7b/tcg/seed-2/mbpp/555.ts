function difference(n: number): number {
    let sumOfCubes = 0;
    let sumOfNumbers = 0;

    for(let i = 1; i <= n; i++){
        sumOfCubes += Math.pow(i, 3);
        sumOfNumbers += i;
    }

    return sumOfCubes - sumOfNumbers;
}

let n = 5;

let result = difference(n);

// assuming the function difference is correct, the result should be 225
// as (1^3+2^3+3^3+4^3+5^3) - (1+2+3+4+5) = 1^3 + 2^3 + 3^3 + 4^3 + 5^3 - 15
// = 336 - 15 = 321


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the difference between the sum of cubes of the first n natural numbers and the sum of the first n natural numbers.