function is_octagonal(n: number): number {
  if(n < 1) {
    return 0;
  }
  let s = n.toString()
  let x = parseInt(s.substring(0, Math.floor(s.length/2)))
  let y = parseInt(s.substring(s.length/2))
  return x*x + y*y == n ? x : 0;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth octagonal number.