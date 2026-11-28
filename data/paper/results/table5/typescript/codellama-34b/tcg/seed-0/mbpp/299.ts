function max_aggregate(stdata: [string, number][]): [string, number] {
  const result = stdata.reduce((max_stdata: [string, number], current_stdata: [string, number]) => {
    if (current_stdata[1] > max_stdata[1]) {
      return current_stdata;
    }
    return max_stdata;
  }, ["", 0] as [string, number]);

  return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate the maximum aggregate from the array of arrays.