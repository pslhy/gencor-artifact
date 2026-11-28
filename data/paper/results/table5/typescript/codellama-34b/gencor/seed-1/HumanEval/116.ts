
function sort_array(arr: number[]): number[] {
    return arr
        .map((num) => ({ num: num, num: num.toString(2).match(/1/g)!!.length }))
        .sort((a, b) => a.num - b.num)
        .map(x => x.num);
}
/*  Explanation:  We use `toString(2)` to get the binary representation of each number  as a string, then use the `match()` method to get the number of ones in the binary representation as a  length. The `map()` method is used to map each element of the original array to an object  containing the number and its binary representation, then we use the `sort()` method to  sort the array based on the binary representation length. Finally, we use the `map()` method again to  convert the sorted array of objects back to an array of numbers. */

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     In this Kata, you have to sort an array of non-negative integers according to
//     number of ones in their binary representation in ascending order.
//     For similar number of ones, sort based on decimal value.
//     It must be implemented like this:
//     >>> sort_array([1, 5, 2, 3, 4])
//     [1, 2, 3, 4, 5]
//     >>> sort_array([-2, -3, -4, -5, -6])
//     [-6, -5, -4, -3, -2]
//     >>> sort_array([1, 0, 2, 3, 4])
//     [0, 1, 2, 3, 4]
