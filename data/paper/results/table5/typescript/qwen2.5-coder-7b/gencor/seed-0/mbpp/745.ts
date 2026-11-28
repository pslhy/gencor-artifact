
function divisible_by_digits(startnum: number, endnum: number): number[] { 
    return Array.from({ length: endnum - startnum + 1 }, (v: void, k: number) => startnum + k).filter((num: number): boolean => {
        return num.toString().split('').every((digit: string): boolean => parseFloat(digit) !== 0 && num % parseInt(digit) === 0);
    });
}

console.log(divisible_by_digits(1, 20));
console.log(divisible_by_digits(20, 100));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find numbers within a given range from startnum ti endnum where every number is divisible by every digit it contains. https://www.w3resource.com/tsthon-exercises/lambda/tsthon-lambda-exercise-24.php
