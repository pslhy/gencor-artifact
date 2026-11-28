
function same_chars(s0: string, s1: string): boolean {
    const hist0 = [...s0].reduce((acc: number[], c: string) => acc.map((n, i) => c.charCodeAt(0) === i ? n + 1 : n), new Array(26).fill(0));
    const hist1 = [...s1].reduce((acc: number[], c: string) => acc.map((n, i) => c.charCodeAt(0) === i ? n + 1 : n), new Array(26).fill(0));
    
    return hist0.join('') === hist1.join('');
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
