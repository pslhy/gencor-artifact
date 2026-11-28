function total_match(lst1: string[], lst2: string[]): string[] {
    const totalCharsList1 = lst1.reduce((prevVal: number, currVal: string) => prevVal + currVal.length, 0);
    const totalCharsList2 = lst2.reduce((prevVal: number, currVal: string) => prevVal + currVal.length, 0);
    return totalCharsList1 < totalCharsList2 ? lst1 : lst2;
}

// Test the function

let result1 = total_match([], []);
let result2 = total_match(["hi", "admin"], ["hI", "Hi"]);
let result3 = total_match(["hi", "admin"], ["hi", "hi", "admin", "project"]);
let result4 = total_match(["hi"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that accepts two arrays of strings and returns the array that has
//     total number of chars in the all strings of the array less than the other array.
//     if the two arrays have the same number of chars, return the first array.
//     Examples
//     >>> total_match([], [])
//     []
//     >>> total_match(["hi", "admin"], ["hI", "Hi"])
//     ["hI", "Hi"]
//     >>> total_match(["hi", "admin"], ["hi", "hi", "admin", "project"])
//     ["hi", "admin"]
//     >>> total_match(["hi", "admin"], ["hI", "hi", "hi"])
//     ["hI", "hi", "hi"]
//     >>> total_match(["4"], ["1", "2", "3", "4", "5"])
//     ["4"]