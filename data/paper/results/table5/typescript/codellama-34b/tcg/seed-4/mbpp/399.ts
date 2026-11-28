function bitwise_xor(test_tup1: [number, number, number, number], test_tup2: [number, number, number, number]): [number, number, number, number] {
   let result: [number, number, number, number] = [0, 0, 0, 0]
   for(let i = 0; i < test_tup1[0].toString(2).length; i++) {
      result[0] += Math.floor(test_tup1[0] / 2**i) % 2
      result[1] += Math.floor(test_tup1[1] / 2**i) % 2
      result[2] += Math.floor(test_tup1[2] / 2**i) % 2
      result[3] += Math.floor(test_tup1[3] / 2**i) % 2
   }
   for(let i = 0; i < test_tup2[0].toString(2).length; i++) {
      result[0] += Math.floor(test_tup2[0] / 2**i) % 2
      result[1] += Math.floor(test_tup2[1] / 2**i) % 2
      result[2] += Math.floor(test_tup2[2] / 2**i) % 2
      result[3] += Math.floor(test_tup2[3] / 2**i) % 2
   }
   return result
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to perform the mathematical bitwise xor operation across the given arrays.