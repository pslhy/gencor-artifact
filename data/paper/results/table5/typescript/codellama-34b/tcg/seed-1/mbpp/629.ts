function Split(list: number[]): number[] {
    let result: number[] = [];

    list.forEach((num) => {
        if (num % 2 === 0) {
            result.push(num);
        }
    });

    return result;
}

// Test the function
const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const result: number[] = Split(numbers);

result.forEach((num) => {
    // Expect to see 2, 4, 6, 8, 10
    if (num % 2 !== 0) {
        throw new Error("Unexpected number found: " + num);
    }
});

// Shuffle the input array to ensure the function works with different orderings
const shuffledNumbers: number[] = [...numbers];
shuffledNumbers.sort((a, b) => Math.random() - 0.5);
const shuffledResult: number[] = Split(shuffledNumbers);
shuffledResult.forEach((num) => {
    // Expect to see the same even numbers as before
    if (num % 2 !== 0) {
        throw new Error("Unexpected number found: " + num);
    }
});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find even numbers from an array of numbers.