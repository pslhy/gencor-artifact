
function pluck(arr: number[]): number[] {
  let minEven = Number.MAX_SAFE_INTEGER;
  let minEvenIndex = -1;
  let minIndex = -1;

  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];
    if (num % 2 === 0 && num < minEven) {
      minEven = num;
      minEvenIndex = i;
    }
    if (num < minEven || minEvenIndex === -1) {
      minIndex = i;
      minEvenIndex = -1;
    }
  }

  return minEvenIndex !== -1 ? [minEven, minEvenIndex] : minIndex !== -1 ? [
    (
      (
        (
          (
            (
              (
                (
                  (
                    (
                      (
                        (
                          (
                            (
                              (
                                (
                                  (
                                    (
                                      (
                                        (
                                          (
                                            (
                                              (
                                                (
                                                  (
                                                    (
                                                      (
                                                        (
                                                          (
                                                            (
                                                              (
                                                                (
                                                                  (
                                                                    (
                                                                      (
                                                                        (
                                                                          (
                                                                            (
                                                                              (
                                                                                (
                                                                                  (
                                                                                    (
                                                                                      (
                                                                                        (
                                                                                          (
                                                                                            (
                                                                                              (
                                                                                                (
                                                                                                  (
                                                                                                    (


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
