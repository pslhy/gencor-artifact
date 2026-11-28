function odd_length_sum(arr: number[]): number {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        const subarr = arr.slice(i, arr.length);
        if (subarr.length % 2 === 1) {
            sum += subarr.reduce((a: number, b: number) => a + b, 0);
        }
    }
    return sum;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of all odd length subarrays. https://www.geeksforgeeks.org/sum-of-all-odd-length-subarrays/