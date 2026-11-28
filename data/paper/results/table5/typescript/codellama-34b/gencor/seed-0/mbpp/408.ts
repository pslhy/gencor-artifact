
function k_smallest_pairs(nums1: number[], nums2: number[], k: number): number[][] {
  const pairs = nums1.reduce((acc: number[][], x: number) => {
    if (nums2.length === 0 || acc.length === k) return acc;
    const pair: number[][] = nums2.map((x: number) => [x, x]);
    return acc.concat(pair);
  }, []);

  return pairs.sort((a: number[], b: number[]) => a[0] + a[1] - b[0] - b[1]).slice(0, k);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
