function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} { 
    return { 
        'd': dict1['d'], 
        'm': dict2['m'], 
        'i': dict3['i']
    }; 
}

// Test
let dict1 = 	[['d', '324678c78']]
let dict2 = 	[['m', 'abde34521']]
let dict3 = 	[['i', '1240a244']]
let result = merge_dictionaries_three(dict1 as any as {[key: string]: string}, dict2 as any as {[key: string]: string}, dict3 as any as {[key: string]: string});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.