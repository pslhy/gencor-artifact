
function count_vowels(test_str: string): number {
    let vowel_count = 0;

    for (let i = 0; i < test_str.length; i++) {
        if (isNaN(test_str.charAt(i + 1).charCodeAt(0))) continue; // Handle the case where we reach the end of the string.

        if (test_str.charAt(i) == "a" || test_str.charAt(i) == "e" || test_str.charAt(i) == "i" || test_str.charAt(i) == "o" || test_str.charAt(i) == "u") {
            vowel_count++;
        }
        else if (test_str.charAt(i + 1) == "a" || test_str.charAt(i + 1) == "e" || test_str.charAt(i + 1) == "i" || test_str.charAt(i + 1) == "o" || test_str.charAt(i + 1) == "u") {
            vowel_count++;
        }
    }

    return vowel_count;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to count those characters which have vowels as their neighbors in the given string.
