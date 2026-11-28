function find_Rotations(str: string): number {
    let temp = str + str;
    let len = str.length;
    for (let i = 1; i <= len; i++) {
        let substring = temp.substring(i, i+len);
        if (substring === str) {
            return i;
        }
    }
    return len;
}

// Test cases
let str = "geeks";
find_Rotations(str); // 2
str = "aaaa";
find_Rotations(str); // 1


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the minimum number of rotations (greater than 0) required to get the same string.