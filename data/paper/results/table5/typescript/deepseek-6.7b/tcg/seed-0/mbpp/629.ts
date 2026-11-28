function Split(list: number[]): number[] {
    const even = list.filter(item => item % 2 === 0);
    return even;
}

const list: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNumbers = Split(list);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find even numbers from an array of numbers.