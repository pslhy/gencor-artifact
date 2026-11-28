function remove_parenthesis(items: string[]): string {
  const filtered = items.map(item => {
    const matches = item.match(/\([^()]+\)/g)!!== null ? [] : item.match(/\([^()]+\)/g)!!=/^[0-9]\d$/g
    .
    ignoreCase
  .


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove the parenthesis and what is inbetween them from a string.