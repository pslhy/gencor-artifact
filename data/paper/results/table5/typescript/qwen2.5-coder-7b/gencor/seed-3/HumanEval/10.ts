
function make_palindrome(string: string): string {
    let len = string.length;
    for (let i = len; i >= 0; i--) {
        if (isFinite(i) && isFinite(len - i) && string.substring(i).split('').reverse().join('') === string.substring(i)) {
            return string + string.substring(0, i).split('').reverse().join('');
        }
    }
    return string;
}

function isFinite(num: number): boolean {
    return num !== Infinity && num !== -Infinity;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Find the shortest palindrome that begins with a supplied string.
//     Algorithm idea is simple:
//     - Find the longest postfix of supplied string that is a palindrome.
//     - Append to the end of the string reverse of a string prefix that comes before the palindromic suffix.
//     >>> make_palindrome("")
//     ""
//     >>> make_palindrome("cat")
//     "catac"
//     >>> make_palindrome("cata")
//     "catac"
