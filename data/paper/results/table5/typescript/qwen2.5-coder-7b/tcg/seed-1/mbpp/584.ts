function find_adverbs(text: string): string { 
    const regex = /\b\w+ly\b/g;
    let match: RegExp|null;
    let result = '';
    while (match = regex.exec(text) != null ? regex.exec(text) as RegExp : null) {
        const word = match as RegExp;
        result += `"${word[0]}", found at positions: ${word.index}-${word.index + word[0].length}, `;
    }
    return result.trim().slice(0, -2);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the first adverb ending with ly and its positions in a given string.