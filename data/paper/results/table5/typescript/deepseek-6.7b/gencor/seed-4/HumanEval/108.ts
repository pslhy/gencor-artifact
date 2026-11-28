
function count_nums(arr: number[]): number {
    return arr.reduce((count: number, num: number) => {
        return count + (num.toString().split('').reduce((sum:number, digit:string) => {
            return sum + (+digit);
        }, 0) > 0 ? 1 : 0);
    }, 0);
}
console.log(count_nums([])); // expected output: 0
console.log(count_nums([-1, 11, -11])); // expected output: 1
console.log(count_nums([1, 1, 2])); // expected output: 3

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function count_nums which takes an array of integers and returns
//     the number of elements which has a sum of digits > 0.
//     If a number is negative, then its first signed digit will be negative:
//     e.g. -123 has signed digits -1, 2, and 3.
//     >>> count_nums([])
//     0
//     >>> count_nums([-1, 11, -11])
//     1
//     >>> count_nums([1, 1, 2])
//     3
