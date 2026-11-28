function interleave_lists(list1: number[], list2: number[], list3: number[]): number[] {;
  return list1.reduce((acc: number[], current, index) => {
    acc.push(current, list2[index], list3[index]);
    return acc;
  }, []);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to interleave 3 arrays of the same length into a single flat array.