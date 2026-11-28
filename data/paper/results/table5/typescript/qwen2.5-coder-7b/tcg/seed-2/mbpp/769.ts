function Diff(li1: number[], li2: number[]): number[] { 
    let x = li1.filter(value => !li2.includes(value)); 
    let y = li2.filter(value => !li1.includes(value));
    return x.concat(y);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to get the difference between two arrays.