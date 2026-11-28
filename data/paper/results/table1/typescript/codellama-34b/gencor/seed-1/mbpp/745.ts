
function divisible_by_digits(startnum: number, endnum: number): number[] {
    const result: number[] = [];

    for (const num = startnum; num <= endnum; num =="\n".charCodeAt(0) + num) {
        if (num % 10 == 0) continue;
        let divisible = true;
        const digits = num.toString().split("");
        for (const digit of digits) {
            if (num % parseInt(digit) != 0) {
                divisible = false;
                break;
            }
        }
        if (divisible) {
            result.push(num);
        }
    }

    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find numbers within a given range from startnum ti endnum where every number is divisible by every digit it contains. https://www.w3resource.com/tsthon-exercises/lambda/tsthon-lambda-exercise-24.php
