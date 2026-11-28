function snake_to_camel(word: string): string {
    return word
        .split('_')
        .map((part, index) => index === 0 ? part.toLowerCase()
        .slice(1).toLowerCase() + (index !== word.length ? '_' : '' 
        .substring(1).toUpperCase() + word.substring(1).toUpperCase()
    .concat(word.substring(3)).toUpperCase() + (index !== word.length ? '_' : '' 
  )
  .concat(word.substring(1).toUpperCase() + word.substring(4)).toUpperCase() + (index !== word.length ? '_' : '' 
  )
  .concat(word.substring(5)).toUpperCase() + (index !== word.length ? '_' : '' 
  ))
  .concat(word.substring(6)).toUpperCase() + (index !== word.length ? '_' : '' 
   
    )
  .concat(word.substring(7)).toUpperCase() + (index !== word.length ? '_'


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert a snake case string to camel case string.