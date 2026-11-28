function capital_words_spaces(str1: string): string {
    let str2: string = "";

    for(const ch of str1) {
        if(ch === ch.toUpperCase()) {
            str2 += " " + ch;
        } else {
            str2 += ch;
        }
    }

    return str2.trim();
}

const str1: string = "HelloWorld";
const str2: string = capital_words_spaces(str1);

// Output: "Hello World"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to put spaces between words starting with capital letters in a given string.