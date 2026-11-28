function find_solution(a: number, b: number, n: number): [number, number] | undefined {
  if(a === 0 || b === 0){
    return n === 0 ? [0, 0] as [number, number] : undefined;
  }

  if(n % a === 0){
    return [n / a, 0] as [number, number];
  }

  if(n % b === 0){
    return [0, n / b] as [number, number];
  }

  const gcd = find_solution(b, a % b, n);
  if(gcd){
    return gcd;
  }

  return undefined;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that returns integers x and y that satisfy ax + by = n as an array, or return undefined if no solution exists.