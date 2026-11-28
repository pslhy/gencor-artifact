
function pack_consecutive_duplicates(list1: any[]): any[][] {
    let result = [[list1[0]]];
    for (let i = 1; i < list1.length; i++) {
        if (list1[i] === list1[i-1]) {
            result[result.length - 1].push(list1[i])
        } else {
            result.push([list1[i]]);
        }
    }
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to pack consecutive duplicates of a given array elements into subarrays.
