function extract_quotation(text1: string): any[] { 
    const regex = /"([^"]+)"/g;
    const matches = [];
    let match = regex.exec(text1);

    while (match != null) {
        matches.push(match);
        match = regex.exec(text1);
    }

    return matches;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks " " of the given string.