function same_chars(s0: string, s1: string): boolean {
    const countChar = (str: string) :{[key: string] : number} => {
        const counts: {[key: string] : number} = {};
        for(let i = 0; i < str.length;i++){
            counts[str[i]] = (counts[str[i]] || 0) + 1;
        }
        return counts;
    }
    return JSON.stringify(countChar(s0)) === JSON.stringify(countChar(s1))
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