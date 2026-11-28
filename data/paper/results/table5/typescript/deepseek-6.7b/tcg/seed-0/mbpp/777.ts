function find_sum(arr: number[]): number {
    const numMap = new Map<number, number>();
    for (let num of arr) {
        numMap.set(num, (numMap.get(num)!!==undefined ? numMap.get(num)!!==undefined : 0 + 1


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of non-repeated elements in a given array.