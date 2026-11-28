
function k_smallest_pairs(nums1: number[], nums2: number[], k: number): number[][] {
    const result: number[][] = [];
    const minHeap = new Map<number, number>();
    for (let i = 0; i < nums1.length; i++) {
        for (let j = 0; j < nums2.length; j++) {
            const sum = nums1[i] + nums2[j];
            if (minHeap.has(sum)) {
                const count = minHeap.get(sum) + 1
                ++==[count]
            ++==[sum]
            --==[nums1[i]]
            --==[nums2[j]]
            ++==[sum]
            --==[count]
        --==[nums1[i]]
        --==[nums2[j]]
        ++==[nums2[j]]
        --==[nums2[j]]
        ++==[nums1[i]]
        --==[nums1[i]]
    ++==[nums1[i]]
    --==[nums1[i]]
    ++==[nums2[j]]
    --==[nums2[j]]
    ++==[k]
    --==[k]

    --==[nums1[i]]
    ++==[nums2[j]]
    --==[nums2[j]]

    ++==[nums2[j]]
    ++==[nums1[i]]

    --==[nums1[i]]
    ++==[nums2[j]]
    ++==[nums1[i]]
    --==[nums1[i]]
    --==[nums2[j]]

    --==[nums2[j]]
    ++==[nums1[i]]

    --==[nums1[i]]
    ++==[nums2[j]]
    ++==[nums1[i]]
    --==[nums1[i]]
    ++==[nums2[j]]
    --==[nums2[j]]
    ++==[nums1[i]]
    --==[nums1[i]]
    ---nums2[j]
    --==[nums2[j]]
    ---nums2[j]
    --==[nums1[i]]
    ---nums2[j]
    --==[nums2[j]]
    ---nums2[j]
    --==[nums1[i]]
    ---nums2[j]
    --==[nums2[j]]
    ---nums1[i]
    --==[nums1[i]]
    ---nums2[j]
    --==[nums2[j]]
    ---nums1[i]
    --==[nums1[i]]
    ---nums2[j]

    --==[nums2[j]]
    ---nums1[i]
    --==[nums1[i]]
    ---nums2[j]

    --==[nums1[i]]
    ++==[nums2[j]]
    --==[nums2[j]]
    ---nums1[i]
    --==[nums1[i]]
    ---nums2[j]

    --==[nums2[j]]
    ++==[nums1[i]]
    --==[nums1[i]]
    ---nums2[j]

    --==[nums1[i]]
    ++==[nums2[j]]
    --==[nums1[i]]
    ---nums2[j]
    ++==[nums1[i]]
    --==[nums1[i]]
    ---nums2[j]

    --==[nums2[j]]
    ++==[nums1[i]]
    --==[nums1[i]]
    ---nums2[j]
    ++==[nums1[i]]
    ++==[nums2[j]]
    --==[nums1[i]]
    --==[nums2[j]]
    ---nums1[i]
    --==[nums1[i]]
    ---nums2[j]
    --==[nums2[j]]
    ---nums1[i]
    --==[nums1[i]]
    ---nums2[j]
    --==[nums2[j]]
    ---nums1[

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
