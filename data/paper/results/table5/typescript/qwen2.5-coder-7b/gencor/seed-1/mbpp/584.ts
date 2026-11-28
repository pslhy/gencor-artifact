
function find_adverbs(text: string): string { 
    const regex = /\b\w+ly\b/g;
    let match: RegExpExecArray | null;
    let adverbPositions: string[] = [];

    while ((match = regex.exec(text)) !== null) {
        const start = match.index;
        const end = start +(match[0].length - 1);
        adverbPositions.push(`Adverb: ${match[0]}, Position: ${start} - ${end}`);
    }

    return adverbPositions.join(', ');
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the first adverb ending with ly and its positions in a given string.
