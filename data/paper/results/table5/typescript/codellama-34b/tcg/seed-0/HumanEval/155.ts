function even_odd_count(num: number): [number, number] {
  const digits = Array.from(String(Math.abs(num)).toString(), Number);
  const evenCount = digits.filter(digit => digit % 2 === 0).length;
  const oddCount = digits.filter(digit => digit % 2 === 1).length;
  return [evenCount, oddCount];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given an integer. return an array that has the number of even and odd digits respectively.
//     Example:
//     >>> even_odd_count(-12)
//     [1, 1]
//     >>> even_odd_count(123)
//     [1, 2]