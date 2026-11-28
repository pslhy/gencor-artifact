function rolling_max(numbers: number[]): number[] {
    let result: number[] = [];
    let max: number = numbers[0];
    for (let n of numbers) {
        if (n >= max) {
            max = n;
            result.push(max);
        }
    }
    return result;
}

// Testing the function
let numbers = [1, 2, 3, 2, 3, 4, 2];
let rollingMax = rolling_max(numbers);

// print the result
for (let rMax of rollingMax) {
    let index = numbers.indexOf(rMax);
    let printableSequence = numbers.slice(0, index + 1).join(', ');
    let foundAt = numbers.slice(0, index + 1).lastIndexOf(rMax) + 1;
    if (foundAt) {
        foundAt = ' (' + foundAt + ') '


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     From a given array of integers, generate an array of rolling maximum element found until given moment
//     in the sequence.
//     >>> rolling_max([1, 2, 3, 2, 3, 4, 2])
//     [1, 2, 3, 3, 3, 4, 4]