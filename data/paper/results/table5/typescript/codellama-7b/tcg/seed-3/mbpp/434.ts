function text_match_one(text: string): boolean {
  if(text.includes('a') === true){
    if(text.includes('b') === true){
      if(text.indexOf('b') > text.indexOf('a')){
        return false;
      }
    }
  }
  return true;
}
``

<typeof(text_match_one("ab"))>


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that matches a string that has an a followed by one or more b's.