
function k_smallest_pairs(nums1: number[], nums2: number[], k: number): number[][] { 
    if (nums1.length === 0 || nums2.length === 0 || k === 0) {
        return [];
    }

    const minHeap = new Array<[number, number, number]>(); // [sum, i, j]
    minHeap.push([nums1[0] + nums2[0], 0, 0]);

    const result: number[][] = [];
    while (k > 0 && minHeap.length > 0) {
        const current = minHeap.shift()!;
        result.push([nums1[current[1]], nums2[current[2]]]);

        if (current[1] + 1 < nums1.length && !result.some(p => p[0] === nums1[current[1] + 1] && p[1] === nums2[current[2]])) {
            minHeap.push([nums1[current[1] + 1] + nums2[current[2]], current[1] + 1, current[2]]);
        }
        if (current[2] + 1 < nums2.length && !result.some(p => p[0] === nums1[current[1]] && p[1] === nums2[current[2] + 1])) {
            minHeap.push([nums1[current[1]] + nums2[current[2] + 1], current[1], current[2] + 1]);
        }

        minHeap.sort((a, b) => a[0] - b[0]);
        k--;
    }

    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
