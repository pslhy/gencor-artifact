
function k_smallest_pairs(nums1: number[], nums2: number[], k: number): number[][] {
    if (nums1.length === 0 || nums2.length === 0 || k === 0) {
        return [];
    }

    const minHeap = new Array<[number, number, number]>(); // [pairSum, xIndex, yIndex]

    for (let i = 0; i < Math.min(nums1.length, k); i++) {
        minHeap.push([nums1[i] + nums2[0], i, 0]);
    }

    const result: number[][] = [];

    while (minHeap.length > 0 && result.length < k) {
        const smallest = minHeap.shift()!;
        const xIndex = smallest[1];
        const yIndex = smallest[2];
        result.push([nums1[xIndex], nums2[yIndex]]);

        if (yIndex + 1 < nums2.length) {
            minHeap.push([nums1[xIndex] + nums2[yIndex + 1], xIndex, yIndex + 1]);
        }
    }

    function heapify(i: number) : void {
        let smallest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (left < minHeap.length && minHeap[left][0] < minHeap[smallest][0]) {
            smallest = left;
        }

        if (right < minHeap.length && minHeap[right][0] < minHeap[smallest][0]) {
            smallest = right;
        }

        if (smallest !== i) {
            [minHeap[i], minHeap[smallest]] = [minHeap[smallest], minHeap[i]];
            heapify(smallest);
        }
    }

    while (minHeap.length > 1) {
        minHeap[0] = minHeap.pop()!;
        heapify(0);
    }

    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
