function toggle_string(string: string): string {
    return string
        .split("")
        .map(char => char.toLowerCase() === char ? char.toUpperCase()
    .toLowerCase()
        .replace(/^[a-z]|[A-Z]/, (c) => c.toUpperCase())
        .replace(/^[A-Z]|[a-z]/, (c) => c.toLowerCase())
        .replace(/^\W|\W$/g, (c) => c.toUpperCase())
        .replace(/^\w|\w$/g, (c) => c.toLowerCase())
        .replace(/^\w/g, (c) => c.toUpperCase())
        .replace(/^\W/g, (c) => c.toLowerCase())
        .replace(/[a-z]/g, (c) => c.toUpperCase())
        .replace(/[A-Z]/g, (c) => c.toLowerCase())
        .replace(/[%/g, " / ")
        .replace(/[:/g, ":/")
        .replace(/[\]g, " ]")')],);})})});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to toggle the case of all characters in a string.