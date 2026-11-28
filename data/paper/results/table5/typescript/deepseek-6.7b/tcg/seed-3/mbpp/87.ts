function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} {
    let result: {[key: string]: string} = {};
    for (let key of Object.keys(dict1)) {
        result[key] = dict1[key];
    }
    for (let key of Object.keys(dict2)) {
        result[key] = dict2[key];
    }
    for (let key of Object.keys(dict3)) {
        result[key] = dict3[key];
    }
    return result;
}
  
let res = merge_dictionaries_three({"one": "1", "two": "2"}, {"three": "3", "four": "4"}, {"five": "5", "six": "6"});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.