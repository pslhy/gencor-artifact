function find_literals(text: string, pattern: string): [string, number, number] {  
    let re = new RegExp(pattern, 'g');
    let match = re.exec(text);
    if (match) {
        return [match[0], match.indexOf(match[0]), match.indexOf(match[0]) + match[0].length];
    } else {
        throw new Error('Pattern not found');
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to search a string for a regex pattern. The function should return the matching subtring, a start index and an end index.