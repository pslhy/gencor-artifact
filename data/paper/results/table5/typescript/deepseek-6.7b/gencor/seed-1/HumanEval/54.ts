
function same_chars(s0: string, s1: string): boolean {
    const charCount = (s: string) => s.split('').reduce((acc: {[char: string]: number}, char: string) => {
        acc[char] = (acc[char] || 0) + 1;
        return acc;
    }, {});

    const count0 = charCount(s0);
    const count1 = charCount(s1);

    if (Object.keys(count0).length !== Object.keys(count1).length) {
        return false;
    }
    
    for (let char of Object.keys(count0)) {
        if (count0[char] !== count1[char]) {
            return false;
        }
    }

    return true;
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
