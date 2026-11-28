
function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} {
    return {
        "a": dict1.a + dict2.a + dict3.a,
        "b": dict1.b + dict2.b + dict3.b,
        "c": dict1.c + dict2.c + dict3.c,
        "d": dict1.d + dict2.d + dict3.d
    };
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.
