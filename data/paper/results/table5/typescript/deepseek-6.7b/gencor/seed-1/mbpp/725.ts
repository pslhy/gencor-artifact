
function extract_quotation(text1: string): any[] {
    let regex = /"([^"]*)"/g;
    let result: string[] = [];
  
    let matched_string = regex.exec(text1);
    while (matched_string !== null) {
        result.push(matched_string[1]);
        matched_string = regex.exec(text1);
    }
  
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks " " of the given string.
