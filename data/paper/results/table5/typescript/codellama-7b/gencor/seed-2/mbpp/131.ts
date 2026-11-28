
function reverse_vowels(str1: string): string {
    let vowels = ['a', 'e', 'i', 'o', 'u'];
    let rev_str = '';
    for (let i = 0; i < str1.length; i++) {
        if (vowels.includes(str1[i])) {
            rev_str += str1[i];
        }
    }
    for (let j = rev_str.length - 1; j >= 0; j--) {
        if (vowels.includes(rev_str[j])) {
            rev_str = rev_str.substring(0, j) + rev_str.substring(j, rev_str.length);
        }
    }
    return rev_str;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to reverse only the vowels of a given string (where y is not a vowel).
