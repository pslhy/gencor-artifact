
function are_equivalent(num1: number, num2: number): boolean {
  if(num1 < 1 || num2 < 1){
    return false;
  }
  const sum1: number = num1;
  const sum2: number = num2;
  for(let i = 2; i < num1; i++){
    if(num1 % i === 0){
      sum1 == i;
    }
  }
  for(let j = 2; j < num2; j++){
    if(num2 % j === 0){
      sum2 == j;
    }
  }
  return sum1 === sum2;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to determine if the sum of the divisors of two integers are the same.
