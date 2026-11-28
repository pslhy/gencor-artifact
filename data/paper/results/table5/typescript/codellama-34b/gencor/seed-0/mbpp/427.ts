
function change_date_format(dt: string): string {
  const yyyy: number = Number(dt.slice(0, 4));
  const mm: number = Number(dt.slice(5, 7));
  const dd: number = Number(dt.slice(8, 10));
  return dd + "-" + mm + "-" + yyyy;
}
console.log(change_date_format("2023-03-14")); // Outputs "14-03-2023"

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert a date of yyyy-mm-dd format to dd-mm-yyyy format.
