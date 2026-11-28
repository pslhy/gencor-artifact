function pancake_sort(nums: number[]): number[] {
    let len = nums.length;

    for (let i = len; i > 0; i--) {
        let maxIdx = Array.from({ length: i }, (_, idx) => idx).reduce((maxIdex: number, idx: number) => {
            return nums[idx] > nums[maxIdex] ? idx : maxIdex;
        }, 0);

        if (maxIdx != i - 1) {  
            nums.reverse().splice(0,maxIdx+1);
            nums.reverse().splice(0,i-1);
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