function special_factorial(n: number): number {
  if (n <= 1) {
    return 1;
  }
  
  let result = 1;
  
  for (let i = n; i >= 1; i--) {
    result *= i;
  }
  
  return result;
}

function main()

        :number {
  const n :number = special_factorial(4)
  let res:number =n!="(n-1)! * (n-2)! *  ... 1! |; (n > 0) then y=result; return y; } console.log(res); }


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     The Brazilian factorial is defined as:
//     brazilian_factorial(n) = n! * (n-1)! * (n-2)! * ... * 1!
//     where n > 0
//     For example:
//     >>> special_factorial(4)
//     288
//     The function will receive an integer as input and should return the special
//     factorial of this integer.