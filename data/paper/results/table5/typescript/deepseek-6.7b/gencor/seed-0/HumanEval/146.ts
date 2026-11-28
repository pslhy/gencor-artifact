
function specialFilter(nums: number[]): number {
    let count = 0;
    for (let num of nums) {
        if (num > 10 && 
            (Math.abs(num) % 10) % 2 === 1 && 
            Math.floor(Math.abs(num)/ Math.pow(10, Math.floor(Math.log10(Math.abs(num))).toString().length - 1)) % 2 === 1) {
                count++;
        }
    }
    return count;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes an array of numbers as input and returns
//     the number of elements in the array that are greater than 10 and both
//     first and last digits of a number are odd (1, 3, 5, 7, 9).
//     For example:
//     >>> specialFilter([15, -73, 14, -15])
//     1
//     >>> specialFilter([33, -2, -3, 45, 21, 109])
//     2
