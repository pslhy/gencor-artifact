function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} {
    let result: {[key: string]: string} = {};
    
    for (let key1 of Object.keys(dict1)) {
        result[key1] = dict1[key1];
    }
    
    for (let key2 of Object.keys(dict2)) {
        result[key2] = dict2[key2];
    }

    for (let key3 of Object.keys(dict3)) {
        result[key3] = dict3[key3];
    }
    
    return result;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.