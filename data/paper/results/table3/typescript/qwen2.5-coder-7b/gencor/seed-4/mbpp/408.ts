
function k_smallest_pairs(nums1: number[], nums2: number[], k: number): number[][] {    
    const result: number[][] = [];
    const heap = new Array<{[key: string]: any}>();

    heap.push({
        sum: nums1[0] + nums2[0],
        a: 0,
        b: 0,
    });

    while (heap.length > 0 && result.length < k) {
        const smallest = heap.shift()!;
        result.push([nums1[smallest.a], nums2[smallest.b]]);

        if (smallest.a + 1 < nums1.length) {
            heap.push({
                sum: nums1[smallest.a + 1] + nums2[smallest.b],
                a: smallest.a + 1,
                b: smallest.b,
            });
        }

        if (smallest.b + 1 < nums2.length && smallest.a === 0) {
            heap.push({
                sum: nums1[smallest.a] + nums2[smallest.b + 1],
                a: smallest.a,
                b: smallest.b + 1,
            });
        }

        heap.sort((a, b) => a.sum - b.sum);
    }

    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
