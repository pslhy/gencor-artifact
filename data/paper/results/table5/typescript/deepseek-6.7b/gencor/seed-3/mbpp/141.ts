
function pancake_sort(nums: number[]): number[] {
    let len = nums.length;

    for (let i = len; i > 0; i--) {
        let maxIdx = Array.from({length: i}, (v1:any, v2:number) => v2).reduce((acc:any, curr:any) => nums[acc] > nums[curr] ? acc : curr)
        if (maxIdx != i - 1) {  
            nums.reverse().splice(0,maxIdx+1).reverse();
            nums.reverse().splice(0,i).reverse();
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
