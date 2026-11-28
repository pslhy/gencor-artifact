function find_literals(text: string, pattern: string): [string, number, number] {    
    let matches = [text.match(new RegExp(pattern, 'g'))!][0]
    let start_index = [text.search(new RegExp(pattern, 'g'))!==-1][0] ? text.search(new RegExp(pattern, 'g')) : -1
    let end_index = (start_index !== -1) ? start_index + matches[0].length : -1
    
    return [matches[0], start_index, end_index]  
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to search a string for a regex pattern. The function should return the matching subtring, a start index and an end index.