function two_unique_nums(nums: number[]): number[] {
    const numSet = new Set<number>();
    for (let num of nums) {
        numSet.add(num);
    }
    return Array.from(numSet.values());
}

// test the function
const nums1 = [1, 2, 2, 3, 4, 4, 4, 5, 6, 7, 7];
const expectedResult1 = [1, 2, 3, 4, 5, 6, 7];
const result1 = two_unique_nums(nums1);

const nums2 = [10, 10, 20, 20, 30, 40, 50, 50];
const expectedResult2 = [10, 20, 30, 40, 50];
const result2 = two_unique_nums(nums2);

if (
    JSON.stringify(result1) === JSON.stringify(expectedResult1) &&
    JSON.stringify(result2) === JSON.stringify(expectedResult2)
) {
    throw new Error("Test failed.");
} else {
    throw new Error("Test succeeded.");
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to remove duplicate numbers from a given number of arrays.