function extract_rear(test_tuple: [string, string, string]): string[] {
    let result: string[] = [];
    
    for (let i = 0; i < test_tuple[0].length; i++) {
        let tempString: string = '' + test_tuple[0][i] + test_tuple[1][i] + test_tuple[2][i];
        result.push(tempString);
    }

    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract only the rear index element of each string in the given array.