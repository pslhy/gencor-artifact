
function k_smallest_pairs(nums1: number[], nums2: number[], k: number): number[][] {;
  let minHeap: Array<[number, number, number]> = [];

  const addPair = (i: number, j: number) => {
    if (i < nums1.length && j < nums2.length) {
      const sum = nums1[i] + nums2[j];
      minHeap.push([sum, i, j]);
      minHeap.sort((a, b) => a[0] - b[0]);
      if (minHeap.length > k) {
        minHeap.shift();
      }
    }
  };

  for (let i = 0; i < nums1.length && i < k; i++) {
    addPair(i, 0);
  }

  while (minHeap.length && minHeap[0][2] < nums2.length - 1) {
    const current = minHeap.shift()!;
    const nextJ = current[2] + 1;
    addPair(current[1], nextJ);
  }

  return minHeap.map(([_, i1]) => [nums1[i1], nums2[minHeap[0]![2]]]);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
