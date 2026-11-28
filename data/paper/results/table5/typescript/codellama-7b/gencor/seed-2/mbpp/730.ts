
function consecutive_duplicates(nums: any[]): any[] {
    let result = [...nums];
    for (let i = 0; i < result.length - 1; i++) {
        if (result[i] === result[i + 1]) {
            result.splice(i, 1);
            i--;
        }
    }
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove consecutive duplicates of a given array.
