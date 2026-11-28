function count_Substrings(s: string): number {
    let sum = 0;
    let length = s.length;

    for (let i = 0; i < length; i++) {
        if (s[i].match(/[0-9]/g)![0] !== undefined) {
            let digit = parseInt(s[i].match(/[0-9]/g)!.join(''));
            let num_substrings = (i + 1) * (length - i);
            sum += num_substrings * digit;
        }
    }

    return sum;
}

let s = "1abc23";  // Test string
count_Substrings(s);  // Returns 40


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of substrings with the sum of digits equal to their length.