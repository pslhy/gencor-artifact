function _sum(arr: number[]): number {
    return arr.reduce((previousVal: number, currentVal: number) => {
        return previousVal + currentVal;
    });
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the sum of an array.