function is_nested(string: string): boolean {
    let brackets = new Array(string.length);
    let top = -1;

    for (let i = 0; i < string.length; i++) {
        if (string[i] === ']') {
            if (top > -1 && brackets.length > 0 && brackets.length > top) {
                return true;
            } else {
                while (top > -1) {
                    top--;
                    if (brackets.length > 0 && brackets.length > top) {
                        break;
                    }
                }
            }
        } else if (string[i] === '[') {
            top++;
            brackets[top] = 1;
        }
    }

    return false;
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