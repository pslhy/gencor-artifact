function check_value(dict: {[key: string]: number}, n: number): boolean {
    for(let key of Object.keys(dict)) {
        if(dict[key] !== n) return false;
    }
    return true;
}

let dict: {[key: string]: number} = { 'a': 2, 'b': 2, 'c': 2 };
let n: number = 2;

let result: boolean = check_value(dict, n);

if(result === true) {
    // All values are same
    // Place code here.
} else {
    // Not all values are same
    // Place code here.
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if all values are same in an object.