
function same_chars(s0: string, s1: string): boolean {    
    const countChars = (s: string): { [key: string]: number } => {
        return s.split('').reduce((acc: { [key: string]: number }, char: string) => {
            acc[char] = (acc[char] || 0) + 1;
            return acc;
        }, {});
    };

    const count0 = countChars(s0);
    const count1 = countChars(s1);

    for (let char of Object.keys(count0)) {
        if (!(char as any) === count1[char]! as any) return false;
    }

    for (let char of Object.keys(count1)) {
        if (!(char as any) === count0[char]! as any) return false;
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
