function group_tuples(Input: string[][]): string[][] {
  const result = Array<string        => {
  for (let i = 0; i < Input.length; i++) {
    const inner = Input[i];
    for (let j = 0; j < inner.length; j++) {
      const current = inner[j];
      if (i === 0) {
        if (j === 0) {
          // First element of the input array of arrays is common
          // We push the first element of the array at i,j to the result array
          (result
          : string[][]
            [
            ][
              ]
            )
            : string[] =>[current];
        } else {
          // We push the remaining elements in the array at i,j to the result array
          (result
          : string[][]
            [
            ][
              ]
            )
            : string[] =>[...(result as string[][][ ][]), current]
        + inner.slice(j + 1)
      [j + 1]
        .
      slice(j + 1)
      <
eval
  (
[]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find common first element in given array of arrays.