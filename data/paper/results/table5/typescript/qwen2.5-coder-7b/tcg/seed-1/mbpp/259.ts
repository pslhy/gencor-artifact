function maximize_elements(test_tup1: number[][], test_tup2: number[][]): number[][] { 
    // Zip both tuples and map each pair to the maximum of the two elements
    let res = test_tup1.map((element, idx) => element.map((ele, subIdx) => Math.max(ele, test_tup2[idx][subIdx])));
    return res;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to maximize the given two arrays.