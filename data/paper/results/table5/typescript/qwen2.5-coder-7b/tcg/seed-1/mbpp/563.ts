function extract_values(text: string): string[] { 
    const regex = /"([^"]+)"/g;
    let match: RegExp|null;
    let results: string[] = [];
    while ((match = regex.exec(text) !== null ? regex.exec(text) as RegExp : null)) {
        results.push(match
                      ? match ? match?.sticky
  
  ?[1] as string : '' : ''
                      : ''
          )
    }
    return results;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks from a string.