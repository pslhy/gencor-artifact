function max_length(list1: number[][]): [number, number[]] { 
    let result = list1.reduce(function(prev: number[], curr: number[]) {
        return curr.length > prev.length ? curr : prev;
    });
    return [result.length, result];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the array of maximum length in an array of arrays.