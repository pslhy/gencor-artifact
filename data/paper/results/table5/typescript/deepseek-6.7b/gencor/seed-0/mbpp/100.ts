
function next_smallest_palindrome(num: number): number {
    if(num <= 0) return -1;
    let nextNum = num + 1;
    while(!isNaN(nextNum) || !isNaN(nextNum) || !isNaN(num)) {
        num++;
        nextNum++;
    }
    return num;
}

function isNan(num: number): boolean {
    let str = num.toString();
    let reverse = str.split("").reverse().join("");
    return str === reverse;
}

console.log(next_smallest_palindrome(12321));  // 123321

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
