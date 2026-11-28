
function issort_list(list1: number[]): boolean {
    let boolarray = true;
    for (let i = 0; i < list1.length-1; i++) {
        if (list1[i] > list1[i+1]) {
            boolarray = false;
            break;
        }
    }
    return boolarray;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether a specified array is sorted or not.
