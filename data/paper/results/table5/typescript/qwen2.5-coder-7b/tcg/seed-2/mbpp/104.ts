function sort_sublists(input_list: string[][]): string[][] { 
    return input_list.map(sublist => sublist.sort());
}
``

Infinity
's answer, the `map` function is used to iterate over each subarray in the input list. For each subarray, the `sort` function is called to sort the elements in ascending order. The sorted subarrays are then returned as a new array of arrays. If you want to sort the subarrays in descending order, you can add a compare function to the `sort` method like this: `sublist.sort((a, b) => b.localeCompare(a))`. The compare function `localeCompare` is used to compare two strings in lexicographical (dictionary) order. Passing `(b, a)` to `localeCompare` will reverse the order, achieving a descending sort.


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort each subarray of strings in a given array of arrays.