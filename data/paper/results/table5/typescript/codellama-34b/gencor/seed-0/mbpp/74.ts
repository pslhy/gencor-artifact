
function is_samepatterns(colors: string[], patterns: string[]): boolean {
    const colorPatterns: Record<string, string> = {
        "blue": "00",
        "red": "01",
        "green": "10",
        "violet": "11"
    };
    let colorSequence = colors.join("");
    let patternSequence = patterns.join("");
    for (let color of colors) {
        if (colorPatterns[color] !== patternSequence[0]) {
            return false;
        }
        colorSequence = colorSequence.substring(1);
        patternSequence = patternSequence.slice(1);
    }
    return patternSequence.length === 0;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether it follows the sequence given in the patterns array.
