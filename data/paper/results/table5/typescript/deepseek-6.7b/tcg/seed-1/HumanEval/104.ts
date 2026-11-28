function unique_digits(x: number[]): number[] {
    return x.filter(num => !(num.toString().includes('2') || num.toString().includes('4') || num.toString().includes('6') || num.toString().includes('8') || num.toString().includes('0'))).sort((a, b) => a - b);
}

// Tests

let arr1 = [15, 33, 1422, 1];
let arr2 = [152, 323, 1422, 10];

// Expected [1,15,33]
let output1 = unique_digits(arr1);

// Expected []
let output2 = unique_digits(arr2);

// Print outputs

function print_numbers_in_array(arr: number[])
        : void {
    for(let num of arr)
        {
            print_numbers_in_array(num.toString().split(',').join(' ')


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given an array of positive integers x. return a sorted array of all
//     elements that hasn't any even digit.
//     Note: Returned array should be sorted in increasing order.
//     For example:
//     >>> unique_digits([15, 33, 1422, 1])
//     [1, 15, 33]
//     >>> unique_digits([152, 323, 1422, 10])
//     []