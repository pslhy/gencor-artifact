function left_rotate(n: number, d: number): number {
  if(d >= 32) {
    throw new Error("Invalid rotation");
  } else {
    const rot_n = (n << d) | (n >> (32 - d));
    return rot_n & 0xFFFFFFFF;
  }
}
``

<typeof(rot_n_1: number, d: number): number

  =>

  rot_n_1 > 31 ? (new 

  Number(

   "Maximum number of bits supported by 32-bit integer);") 

  .


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to that rotate left bits by d bits a given number. We assume that the number is 32 bit.