function group_tuples(Input: string[][]): string[][] {
  const map: { [str: string]: number } = {};
  let grouped: string[][] = [];

  for (let i = 0; i < Input.length; i++) {
    if (!Input[i][0]) {
      throw new Error('First element of each array is required to be not null or undefined');
    }
    const key = Input[i][0];
    if (map[key]) {
      grouped[map[key]].push(...Input[i].slice(1));
    } else {
      map[key] = grouped.length;
      grouped.push([...Input[i].slice(1)]);
    }
  }
  
  return grouped;
}

// Test
try {
  const arr: string[][] = [
    ["A", "1", "2"],
    ["B", "3", "4"],
    ["A", "5", "6"],
    ["B", "7", "8"]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find common first element in given array of arrays.