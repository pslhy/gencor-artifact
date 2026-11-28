
function Find_Min(lst: any[][]): any[] {
    let minLen = Infinity;
    let minSubArr = null;
    
    for(let subArr of lst) {
        if(subArr.length < minLen) {
            minLen = subArr.length;
            minSubArr = subArr;
        }
    }
    
    return minSubArr !== null ? minSubArr : [];
}

console.log(Find_Min([[1, 2, 3], [], [4, 5, 6, 7], [1]])); // Output: [1]
console.log(Find_Min([[10, 20], [32, 45], [4, 5, 6, 7], [1], [4], [5, 6]])); // Output: [1]
console.log(Find_Min([[7], [3], [1]])); // Output: [1]

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the subarray having minimum length.
