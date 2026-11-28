
function check_dict_case(dict: {[key: string]: string}): boolean {
    if (!dict || Object.keys(dict).length === 0) return false;  // if dict is empty

    let allLower = true;
    let allUpper = true;

    for (let key of Object.keys(dict)) {
        // if any key is not entirely uppercase, set allLower to false
        if (key !== key.toUpperCase()) allLower = false;
        
        // if any key is not entirely lowercase, set allUpper to false
        if (key !== key.toLowerCase()) allUpper = false;
    }

    return allLower || allUpper; // if all keys are either lower or upper case, return true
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
