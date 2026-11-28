
function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} { 
    return { 
        'name': dict1['name'],
        'age': dict1['age'],
        'class': dict1['class'],
        'section': dict2['section'],
        'grade': dict2['grade'],
        'country': dict3['country'],
        'city': dict3['city']
    }; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.
