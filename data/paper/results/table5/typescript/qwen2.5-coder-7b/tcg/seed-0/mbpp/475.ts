function sort_counter(dict1: {[key: string]: number}): [string, number][] { 
  return Object.entries(dict1
  .toLocaleString()
  .split(",")
  .sort((a, b) => a.split(":")[1] < b.split(":")[1] ? -1 : 1)
  .reduce((acc: string, cur: string) => acc + ',' + cur, '') 
  .substring(1)
  .replace('}', '') + '}'
  .toLocaleString()
  .split(",")
  .sort((a, b) => b.split(":")[1] < a.split(":")[1] ? -1 : 1)
  .reduce((acc: string, cur: string) => acc + ',' + cur, '')
  .substring(1)
  .replace('{', '') + '}'
  .split(",").map((


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort an object by value.