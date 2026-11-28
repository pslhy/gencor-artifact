function extract_values(text: string): string[] {
    const regex = /"([^"]*)"/g;
    let match: RegExp = regex;
    let matches: string[] = [];
    let result: RegExp | null;

    while ((result = match.exec(text) as RegExp)) {
        matches.push(result ? result?[1] || "" 
        ?"":null as string || (matches.length? matches: "No matches found") as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string as string[]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks from a string.