function count_Occurrence(tup: any, lst: any[]): number {
    let output = 0;
    for (const element of lst) {
        if (element === tup) {
            output++;
        }
    }
    return output;
}

let arr = [1, 2, 3, 4, 5];
let arr2 = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];
let result = count_Occurrence(1, arr); //result should be 1


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the occurence of all elements of array in an array.