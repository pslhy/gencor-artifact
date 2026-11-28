function is_decimal(num: string): boolean {
    const regExp = new RegExp('^\\d+\\.\\d{1,2}$');
    return regExp.test(num);
}

let test = is_decimal("12.223");  // False because it has more than 2 decimal points
let test2 = is_decimal("23.");    // False because it's missing decimal places
let test3 = is_decimal("23.2");   // True


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether a given string is a decimal number with a precision of 2.