function is_nested(string: string): boolean {
    let count = 0;
    for (let i = 0; i < string.length; i++) {
        if (string[i] === '[') {
            count++;
        } else if (string[i] === ']') {
            if (count === 0) {
                return false;
            }
            count--;
        }
    }
    return count !== 0;
}

let tests: { [key: string]: boolean } = { 
    "[[]]": true,
    "[]]]]]]][[[[[]": false,
    "[][]": false,
    "[]": false,
    "[[][]]": true,
    "[[]][[]": false,
};

for (let testString of Object.keys(tests)) {
    const result = is_nested(testString);
    if (result !== tests[testString]) {
        throw new Error(`Test failed for ${testString}. Expected ${tests[testString]}, but got ${result}`);
    }
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Create a function that takes a string as input which contains only square brackets.
//     The function should return true if and only if there is a valid subsequence of brackets
//     where at least one bracket in the subsequence is nested.
//     >>> is_nested("[[]]")
//     true
//     >>> is_nested("[]]]]]]][[[[[]")
//     false
//     >>> is_nested("[][]")
//     false
//     >>> is_nested("[]")
//     false
//     >>> is_nested("[[][]]")
//     true
//     >>> is_nested("[[]][[")
//     true