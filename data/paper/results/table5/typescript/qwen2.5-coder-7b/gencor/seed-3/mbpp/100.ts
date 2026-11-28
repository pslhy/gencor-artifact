
function next_smallest_palindrome(num: number): number {
    let nextNum = num + 1;
    while (!isFinite(nextNum) || !Number.isInteger(nextNum)) {
        if (nextNum.toString() === nextNum.toString().split('').reverse().join('')) {
            return nextNum;
        }
        nextNum++;
    }
    return nextNum;
}

function isFinite(num: number): boolean {
    return typeof num === 'number' && !isNaN(num) && num !== Infinity && num !== -Infinity;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
