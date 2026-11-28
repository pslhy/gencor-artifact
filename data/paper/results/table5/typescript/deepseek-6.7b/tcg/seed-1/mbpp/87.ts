function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} {
    let merged: {[key: string]: string} = { };
    for(let key of Object.keys(dict1).concat(Object.keys(dict2)).concat(Object.keys(dict3))){
        if(dict1.hasOwnProperty(key))
            merged[key] = dict1[key];
        else if(dict2.hasOwnProperty(key))
            merged[key] = dict2[key];
        else if(dict3.hasOwnProperty(key))
            merged[key] = dict3[key];
    } 
    return merged;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.