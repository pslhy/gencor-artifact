
function list_tuple(listx: number[]): any {
    let b = Math.max.apply(null, listx);
    let s = Math.min.apply(null, listx);
    let avg = listx.reduce((a: number, b: number) => a + b, 0) / listx.length;
    return([b - s, avg]);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert an array to an array.
