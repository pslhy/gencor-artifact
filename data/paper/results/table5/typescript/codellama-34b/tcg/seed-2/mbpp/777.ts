function find_sum(arr: number[]): number {
    let sum = 0;
    for (const num of new Set(arr) as Set<number> as number[]) {
        sum += num;
    }
    return sum;
}

// Example usage:
const arr = [1, 2, 3, 4, 5, 5, 5, 5];
const result = find_sum(arr);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of non-repeated elements in a given array.