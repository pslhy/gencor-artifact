function check_value(dict: {[key: string]: number}, n: number): boolean { 
    let count = [0, 0]; 
    for (let key of Object.keys(dict)) { 
        dict[key] == n ? count[0]++ : count[1]++; 
        if (count[0] * count[1] > 0) {
            return false; 
        } 
    } 
    return true; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if all values are same in an object.