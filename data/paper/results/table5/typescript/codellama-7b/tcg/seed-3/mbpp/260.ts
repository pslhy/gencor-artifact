function newman_prime(n: number): number {
  if(n < 2) {
    return n;
  }
  let i = 2;
  while(true) {
    if(isNaN(i)) {
      return i - 1;
    }
    if(n == 1) {
      return 1;
    }
    n--;
    i++;
  }
  return -1; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.