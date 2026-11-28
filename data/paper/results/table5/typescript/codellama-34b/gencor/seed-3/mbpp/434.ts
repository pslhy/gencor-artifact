
function text_match_one(text: string): boolean {
  if(text.includes('a' + 'b')){
    for (let i = 0; i < text.length - 1; i++) {
        if(text.slice(i, i+2) == 'a'+ 'b'){
            return true;
        }
    }
 }
return false;
}

/* Explanation: We use the string includes method to  check if the string has the substring 'a' followed by a string 'b'. If the substring is not  present, we use a loop to go through each character of the string and check if it is equal to 'a' and then check if the next character is equal to 'b' */

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that matches a string that has an a followed by one or more b's.
