function pancake_sort(nums: number[]): number[] {
    let len = nums.length;
    for (let i = len; i > 0; i--) {
        let maxIdx = Array.from({length: i}, (_, idx) => idx).indexOf(Math.max(...nums.slice(0, i)));
        if (maxIdx != i - 1) {
            nums.splice(maxIdx, 1);
            nums.unshift(nums.pop()!) as number;
        }
        nums.splice(i - 1, 1);
        nums.unshift(nums.pop()!) as number;
    }
    return nums;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an array of elements.