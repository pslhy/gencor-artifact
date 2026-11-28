
function find_dissimilar(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
  const tup1_set: Set<number> = new Set(test_tup1.filter((x: number) => { return test_tup2.includes(x); }));
  const tup2_set: Set<number> = new Set(test_tup2.filter((x: number) => { return test_tup1.includes(x); }));
  return [...tup1_set, ...tup2_set] as [number, number, number, number];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the dissimilar elements in the given two arrays.
