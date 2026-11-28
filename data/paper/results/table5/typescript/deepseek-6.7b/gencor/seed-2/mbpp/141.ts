
function pancake_sort(nums: number[]): number[] {
    let len = nums.length;
    for (let i = len; i > 0; i--) {
        let maxIdx = Math.max(...nums.slice(0, i)) as number;
        let maxIdx = nums.indexOf(maxIdx);
        if (maxIdx !== i - 1) {
            nums.splice(maxIdx, 1);
            nums.splice(i - 1, 0, maxIdx as number);
            nums.splice(i, 1);
            nums.splice(0, 1);
        }
    }
    return nums;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.
