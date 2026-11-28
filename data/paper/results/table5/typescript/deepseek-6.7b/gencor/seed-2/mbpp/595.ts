
function min_Swaps(str1: string, str2: string): any {
    let arr1 = Array.from(str1).map(Number);
    let arr2 = Array.from(str2).map(Number);

    let count = [0, 0];
    let required = [0, 0];

    for(let i=0; i<arr1.length; i++) {
        if(arr1[i] === arr2[i]) {
            continue;
        }
        
        if(arr2[i] === 1) {
            count[1]++;
        } else {
            count[0]++;
        }
        
        if(count[1] > count[0]) {
            required[1]++;
            count[1]--;
            count[0]++;
        } else {
            required[0]++;
            count[0]--;
            count[1]++;
        }
    }

    return Math.min(required[0], required[1]);
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count minimum number of swaps required to convert one binary number represented as a string to another.
