
function max_aggregate(stdata: [string, number][]): [string, number] {
  return stdata.reduce((maxPerson: [string, number], currentPerson: [string, number]) => {
    return (maxPerson[1] > currentPerson[1]) ? maxPerson : currentPerson;
  });
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to calculate the maximum aggregate from the array of arrays.
