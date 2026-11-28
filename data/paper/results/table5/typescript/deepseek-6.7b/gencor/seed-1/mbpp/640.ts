
function remove_parenthesis(items: string[]): string {
    return items.join('').replace(/([^A-Za-z0-9\s])/g, '').replace(/(\s)/g, "");
}

let array = ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d", "!"];

console.log(remove_parenthesis(array));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove the parenthesis and what is inbetween them from a string.
