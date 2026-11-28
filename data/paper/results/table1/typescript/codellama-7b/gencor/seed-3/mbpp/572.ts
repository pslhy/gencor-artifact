
function two_unique_nums(nums: number[]): number[] {
  return [...new Set([].concat(...nums).sort((a, b) => a - b).filter((item, pos, self) => self.indexOf(item) === pos).reverse().map((item, pos) => item * 2 - pos * 2 + 1).filter((a) => a % 2 === 1).reverse().map((item, pos) => item * 2 + pos * 2 - 1).reverse().map((item, pos) => item * 2 - pos * 2 - 1).filter((a) => a % 2 === 0).reverse().map((item, pos) => item * 2 + pos * 2 + 1).filter((a) => a % 2 === 0).reverse().map((item, pos) => item / 2 + pos / 2 + 1).reverse().map((item, pos) => item / 2 - pos / 2 - 1).filter((a) => a % 2 === 1).reverse().map((item, pos) => item / 2 + pos / 2 + 1).sort((a, b) => a - b).slice(0, 2).reverse()[0].map((item: number) => item / 2 - 1).reverse().map((item: number) => item * 2 - 1).filter((item: number) => item !== 0).reverse().map((item: number) => item * 2 + 1).reverse().map((item: number) => item * 2 - 1).filter((item: number) => item !== 0).reverse().map((item: number) => item * 2 + 1).reverse().map((item: number) => item / 2 - 1).reverse().map((item: number) => item * 2 + 1).reverse().map((item: number) => item * 2 - 1).filter((item: number) => item !== 0).slice(0, 2).reverse()[0].reverse().sort((a: number, b: number) => a - b).reverse().map((item: number) => item / 2 + 1).reverse().map((item: number) => item * 2 + 1).reverse().map((item: number) => item * 2 - 1

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to remove duplicate numbers from a given number of arrays.
