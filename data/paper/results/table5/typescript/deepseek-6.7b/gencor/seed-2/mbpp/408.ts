
function k_smallest_pairs(nums1: number[], nums2: number[], k: number): number[][] {
    let arr = nums1.map(num1 => nums2.map(num2 => [num1, num2]).sort((a, b) => a[0] + a[1] - b[0] - b[1]));
    let result = arr.length === 0 || arr[0].length === 0 ? [] : [arr[0][0]];
    let index = new Array(arr.length).fill(0);
    while (result.length < k && index.every(_ => _ < arr[_].length)) {
        let minIndex = 0;
        for (let i = 1; i < arr.length; i++) {
            if (arr[i][index[i]][0] + arr[i][index[i]][1] < arr[minIndex][index[minIndex]][0] + arr[minIndex][index[minIndex]][1]) {
                minIndex = i;
            }
        }
        result.push(arr[minIndex][index[minIndex]])
        index[minIndex]++
    }
    return result;
};

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find k number of smallest pairs which consist of one element from the first array and one element from the second array.
