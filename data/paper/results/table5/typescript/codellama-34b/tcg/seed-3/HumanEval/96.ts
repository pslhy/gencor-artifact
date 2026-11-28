function count_up_to(n: number): number[] {
  if(n < 0){
      return [];
  }
  const primeNumbers: number[] = [];
  for(let i = 2; i<= n; i++){
      let isPrime = true;
      for(let j = 2; j < i; j++){
          if(i % j === 0){
              isPrime = false;
              break;
          } 
      }
      if(isPrime){
          primeNumbers.push(i);
      }
  }
  return primeNumbers;
}

// Example usage
const result = count_up_to(10);
const result2 = count_up_to(15);
const result3 = count_up_to(20);
const result4 = count_up_to(25);
const result5 = count_up_to(0);
const result6 = count_up_to(-1);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Implement a function that takes an non-negative integer and returns an array of the first n
//     integers that are prime numbers and less than n.
//     for example:
//     >>> count_up_to(5)
//     [2, 3]
//     >>> count_up_to(11)
//     [2, 3, 5, 7]
//     >>> count_up_to(0)
//     []
//     >>> count_up_to(20)
//     [2, 3, 5, 7, 11, 13, 17, 19]
//     >>> count_up_to(1)
//     []
//     >>> count_up_to(18)
//     [2, 3, 5, 7, 11, 13, 17]