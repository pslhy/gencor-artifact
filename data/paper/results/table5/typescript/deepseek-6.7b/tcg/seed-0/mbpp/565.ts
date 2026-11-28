function split(word: string): string[] {
    return word.split('');
}

let str = "hello";
let charArray = split(str);

for(let i = 0; i < charArray.length; i++) {
    typeof charArray[i];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to split a string into characters.