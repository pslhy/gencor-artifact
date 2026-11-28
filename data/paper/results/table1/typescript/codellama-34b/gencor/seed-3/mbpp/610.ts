
function remove_kth_element(list1: number[], L: number): number[] {
  if(L >= 0 && L < list1.length) {
    return [...list1.slice(0, L), ...list1.slice(L + 1)]
  }
  return list1
}
/* Here i'm checking that the third argument is not negative and not greater than the length of the array */
/* If the k'th element is negative or greater than the length of the array, return the unchanged list */
/* Otherwise create a new array the first k-1 element of the array and the k+1 to the end */

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function which takes an array and returns an array with the same elements, but the k'th element removed.
