function change_date_format(dt: string): string {
  const d = dt.split('-');
  return d[2] + '-' + d[1] + '-' + d[0];
}

// Example usage:
let input_date = '2023-03-23';
let output_date = change_date_format(input_date);

// console.log(output_date); // Output: 23-03-2023


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert a date of yyyy-mm-dd format to dd-mm-yyyy format.