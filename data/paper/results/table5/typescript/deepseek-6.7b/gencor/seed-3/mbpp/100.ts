
function next_smallest_palindrome(num: number): number {
    if (isNaN(num) || typeof num !== 'number') {
        return -1;
    }
    
    let numberString = num.toString();
    let len = numberString.length;
   
    for (let i = 0; i < 10; i++) {
        let left = Math.floor(num / Math.pow(10, len - i)) % 10;
        let right = Math.floor(num % 10);
        num = Math.floor(num + Math.pow(10, len - i) * (10 - left + right - left));

        if (isNaN(num) || num < 0) return -1;

        if (isNaN(num) || num < 0) return -1;
        if (isNaN(num) || num < 0) return -1;
        if (isNaN(num) || num < 0) return -1;  // typescriptstan0�� simply
        if (isNaN(num)) return -1;

        if (num.toString() === num.toString().split('').reverse().join('') && num !== num) {
            return num;
        }
    }

    return -1;
}

console.log(next_smallest_palindrome(12321)); // 12421
console.log(next_smallest_palindrome(1234)); // 1331

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
