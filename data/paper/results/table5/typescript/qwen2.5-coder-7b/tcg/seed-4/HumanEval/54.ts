function same_chars(s0: string, s1: string): boolean { 
    const chars = new Map<string, number>();
    
    function updateCount(s: string, increment: boolean): void {
        for (const char of s) {
            let count = chars.get(char)!;
            if (increment) {
                count = (count || 0) + 1;
            } else {
                count = (count || 0) - 1;
            }
            if (count === 0) {
                chars.delete(char);
            } else {
                chars.set(char, count);
            }
        }
    }

    updateCount(s0, true);
    updateCount(s1, false);

    return chars.size === 0;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Check if two words have the same characters.
//     >>> same_chars("eabcdzzzz", "dddzzzzzzzddeddabc")
//     true
//     >>> same_chars("abcd", "dddddddabc")
//     true
//     >>> same_chars("dddddddabc", "abcd")
//     true
//     >>> same_chars("eabcd", "dddddddabc")
//     false
//     >>> same_chars("abcd", "dddddddabce")
//     false
//     >>> same_chars("eabcdzzzz", "dddzzzzzzzddddabc")
//     false