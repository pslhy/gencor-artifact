function pluck(arr: number[]): number[] {
  if (arr.length === 0) {
    return [];
  }

  let smallestEvenValue = Infinity;
  let smallestEvenValueIndex = -1;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0 && arr[i] <= smallestEvenValue) {
      smallestEvenValue = arr[i];
      smallestEvenValueIndex = i;
    }
  }

  if (smallestEvenValueIndex !== -1) {
    return [smallestEvenValue, smallestEvenValueIndex];
  }

  return [];
}

// Test the function
const arr1 = [4, 2, 3];
const arr2 = [1, 2, 3];
const arr3 = [];
const arr4 = [5, 0, 3, 0, 4, 2];

const result1 = pluck(arr1);
const result2 = pluck(arr2);
const result3 = pluck(arr3);
const result4 = pluck(arr4);

const expected1 = [2, 1];
const expected2 = [2, 1];
const expected3 = [];
const expected4 = [0, 1];

if (result1 !== expected1 || result2 !== expected2 || result3 !== expected3 || result4 !== expected4) {
  throw new Error('The solution is incorrect');
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     "Given an array representing a branch of a tree that has non-negative integer nodes
//     your task is to pluck one of the nodes and return it.
//     The plucked node should be the node with the smallest even value.
//     If multiple nodes with the same smallest even value are found return the node that has smallest index.
//     The plucked node should be returned in an array, [ smalest_value, its index ],
//     If there are no even values or the given array is empty, return [].
//     Example 1:
//     >>> pluck([4, 2, 3])
//     [2, 1]
//     Explanation: 2 has the smallest even value, and 2 has the smallest index.
//     Example 2:
//     >>> pluck([1, 2, 3])
//     [2, 1]
//     Explanation: 2 has the smallest even value, and 2 has the smallest index.
//     Example 3:
//     >>> pluck([])
//     []
//     Example 4:
//     >>> pluck([5, 0, 3, 0, 4, 2])
//     [0, 1]
//     Explanation: 0 is the smallest value, but  there are two zeros,
//     so we will choose the first zero, which has the smallest index.
//     Constraints:
//     * 1 <= nodes.length <= 10000
//     * 0 <= node.value