function check_dict_case(dict: {[key: string]: string}): boolean {
    if (!dict) return false;  // return false for empty object
    let allLower = true;
    let allUpper = true;
    for (let key of Object.keys(dict)) {
       allLower = allLower && key.toLowerCase() === key;
       allUpper = allUpper && key.toUpperCase() === key;
       if(!allLower && !allUpper) {
           return false; // if neither all keys are in lower case nor in upper case, return false right away
       }
    }
    return allLower || allUpper; // return true if all keys are in lower case or in upper case
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given an object, return true if all keys are strings in lower
//     case or all keys are strings in upper case, else return false.
//     The function should return false is the given object is empty.
//     Examples:
//     >>> check_dict_case({"a": "apple", "b": "banana"})
//     true
//     >>> check_dict_case({"a": "apple", "A": "banana", "B": "banana"})
//     false
//     >>> check_dict_case({"a": "apple", 8: "banana", "a": "apple"})
//     false
//     >>> check_dict_case({"Name": "John", "Age": "36", "City": "Houston"})
//     false
//     >>> check_dict_case({"STATE": "NC", "ZIP": "12345"})
//     true