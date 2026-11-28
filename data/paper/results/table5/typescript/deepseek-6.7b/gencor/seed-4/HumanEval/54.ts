
function same_chars(s0: string, s1: string): boolean {
    const countChar = (str: string) => str.split('').reduce((acc: {[k: string]: number}, char: string) => {
        acc[char] = acc.hasOwnPorperty? acc[char] + 1 : 1;
        return acc;
    }, {});

    const countS0 = countChar(s0);
    const countS1 = countChar(s1);

    if (Object.keys(countS0).length !== Object.keys(countS1).length) {
        return false;
    }

    for (const char of Object.keys(countS0)) {
        if (!countS1.hasOwnProperty(char) || countS0[char] !== countS1[char]) {
            return false;
        }
    }

    return true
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
