
function match_parens(lst: string[]): string { 
    let first = lst[0];
    let second = lst[1];
    let combined1 = first + second;
    let combined2 = second + first;
    if (isFinite(combined1.split('').reduce((acc: number, char: string) => {
        acc += char === '(' ? 1 : -1;
        return acc;
    }, 0)) && isFinite(combined2.split('').reduce((acc: number, char: string) => {
        acc += char === '(' ? 1 : -1;
        return acc;
    }, 0))) {
        return 'Yes';
    }
    return 'No';
}

function isFinite(num: number): boolean {
    return num >= 0 && num % 2 === 0;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given an array of two strings, both strings consist of open
//     parentheses '(' or close parentheses ')' only.
//     Your job is to check if it is possible to concatenate the two strings in
//     some order, that the resulting string will be good.
//     A string S is considered to be good if and only if all parentheses in S
//     are balanced. For example: the string '(())()' is good, while the string
//     '())' is not.
//     Return 'Yes' if there's a way to make a good string, and return 'No' otherwise.
//     Examples:
//     >>> match_parens(["()(", ")"])
//     "Yes"
//     >>> match_parens([")", ")"])
//     "No"
