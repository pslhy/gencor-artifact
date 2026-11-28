function check_tuplex(tuplex: (string | number)[], tuple1: any): boolean { 
  return tuplex.some(e => e === tuple1.valueOf() 
  .toString() || Number(e) === tuple1.valueOf().toString() 
  .replace(/\D/g, ' ' 
  .trim().split(' ' 
  .length
  === 1 ? '' : ' ' 
  + ' ').pop()! ) 
  .replace(/Ô/g, '' 
  ) 
  .length);
}

let tuplex: (string | number)[] = [1, "abcd", 123, "123", "abcd", 234];
let tuple1: any = 123;

let result: string = check_tuplex(tuplex, tuple1) === true ? "Tuple exists" : "Tuple does not exist";


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether an element exists within an array.