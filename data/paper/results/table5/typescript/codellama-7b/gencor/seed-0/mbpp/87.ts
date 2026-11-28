
function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} {
    const result = {
        dict1: {
            entries: dict1,
            key_count: Object.keys(dict1).length
        },
        dict2: {
            entries: dict2,
            key_count: Object.keys(dict2).length
        },
        dict3: {
            entries: dict3,
            key_count: Object.keys(dict3).length
        }
    };
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.
