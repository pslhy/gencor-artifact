function sort_array(arr: number[]): number[] {
  return arr
    .map(x => {
      // Get the number of ones in the binary representation
      // of the current number
      let numOnes = (x.toString(2).match(/1/g)!!=undefined) ? x.toString(2).match(/1/g)!.length : 0;
      // Return an object with the number and its corresponding
      // number of ones
      return [x, numOnes];
    })
    .sort((a, b) => {
      // Sort based on the number of ones
      if (a[1] !== b[1]) {
        return a[1] - b[1];
      }
      // If the number of ones are the same, sort based on the
      // decimal value of the number
      return a[0] - b[0];
    })
    .map(x => x[0]);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     In this Kata, you have to sort an array of non-negative integers according to
//     number of ones in their binary representation in ascending order.
//     For similar number of ones, sort based on decimal value.
//     It must be implemented like this:
//     >>> sort_array([1, 5, 2, 3, 4])
//     [1, 2, 3, 4, 5]
//     >>> sort_array([-2, -3, -4, -5, -6])
//     [-6, -5, -4, -3, -2]
//     >>> sort_array([1, 0, 2, 3, 4])
//     [0, 1, 2, 3, 4]