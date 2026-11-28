function min_Swaps(str1: string, str2: string): any {
    let count: number[][] = new Array(8).fill(0).map((a: number) => new Array(8).fill(0));
    let len: number = str1.length;
    for (let i: number = 0; i < len; i++) {
        count[str1.charAt(i) && 7 ? 1 : 0][str2.charAt(i) && 7 ? 1 : 0]++;
    }
    if ((count[0][1] + count[1][0]) % 2 === 1) {
        return 'Not possible';
    }
    return Math.abs(count[0][1] - count[1][0]) / 2;
}

let str1: string = "10010010100111111";
let str2: string = "10101100001010001";

// Testing
// The answer should be 5

let ans = min_Swaps(str1, str2);

if (ans === 'Not possible') {
  throw new Error('The given strings cannot be converted with minimum swaps');
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count minimum number of swaps required to convert one binary number represented as a string to another.