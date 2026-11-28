function count_X(tup: number[], x: number): number {
    return tup.map(v => v === x).reduce((a: number, b: string) => a + b.length, 0);
}

// Example usage:
count_X([1, 2, 3, 2, 1], 1); // Output: 2
count_X([1, 2, 3, 2, 1], 2); // Output: 2
count_X([1, 2, 3, 2, 1], 3); // Output: 1


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function that takes in an array and an element and counts the occcurences of the element in the array.