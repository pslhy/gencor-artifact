
function next_smallest_palindrome(num: number): number { 
    let next = num + 1;
    while (!isFinite(next) || !Number.isInteger(next) || !isNaN(next) || next.toString() !== next.toString().split('').reverse().join('')) {
        next++;
    }
    return next;
}

function isFinite(num: number): boolean {
    return num !== Infinity && num !== -Infinity;
}

function isNaN(num: number): boolean {
    return num !== num;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
