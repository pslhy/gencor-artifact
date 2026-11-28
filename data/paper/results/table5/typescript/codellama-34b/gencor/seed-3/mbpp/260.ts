
function newman_prime(n: number): number {
  if(n < 1){
     return 0;
  }
  let x = 1;
  while(n > 1){
    x++;
    if(isNaN(x)){
      while(true){
        x += 0.5;
        if(!isNaN(x)){
          break;
        }
      }
    }
    n--; 
  }
  return x;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the nth newman–shanks–williams prime number.
