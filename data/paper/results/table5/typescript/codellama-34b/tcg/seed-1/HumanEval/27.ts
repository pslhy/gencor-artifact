function flip_case(string: string): string {
    return string
        .split("")
        .map(char => char.toLowerCase() === char ? char.toUpperCase()
    .toLowerCase()
    .trim()
    .replace(new RegExp(" ", "g"), "-")
    .toLowerCase()
    .trim()
    .replace(new RegExp(" ", "g"), "-")
    .toUpperCase()
    .trim()
    .split("")
    .reverse()
    .join("")
    .trim()
    .split(" ").map(char.toUpperCase() 
    .toLowerCase() 
    .spli


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     For a given string, flip lowercase characters to uppercase and uppercase to lowercase.
//     >>> flip_case("Hello")
//     "hELLO"