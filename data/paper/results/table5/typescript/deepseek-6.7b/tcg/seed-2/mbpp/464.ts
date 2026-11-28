function check_value(dict: {[key: string]: number}, n: number): boolean {
    for (let key of Object.keys(dict)) {
        if (dict[key] != n) {
            return false;
        }
    }
    return true;
}

let sampleDictionary = check_value({'a': 5, 'b': 5, 'c': 5, 'd': 5} , 5);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if all values are same in an object.