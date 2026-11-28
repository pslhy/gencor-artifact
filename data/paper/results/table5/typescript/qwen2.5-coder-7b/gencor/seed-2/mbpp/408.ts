
function k_smallest_pairs(nums1: number[], nums2: number[], k: number): number[][] {    
    const minHeap = new Array<[number, number, number]>();
    nums1.forEach(num1 => {
        nums2.forEach(num2 => {
            minHeap.push([num1, num2, num1 + num2]);
        });
    });
    minHeap.sort((a, b) => a[2] - b[2]);
    return minHeap.slice(0, k).map(item => item.slice(0, 2));
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
