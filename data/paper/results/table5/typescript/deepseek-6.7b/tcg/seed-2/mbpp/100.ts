function next_smallest_palindrome(num: number): number {
    while (true) {
        num--;
        if (isNaN(num)) {
            throw new Error("Input is out of bounds.");
        }
        if (isNaN(num)) {
            throw new Error("Input is not a numerical value.");
        }
        if (isNaN(num) || num < 0) {
            continue;
        }
        if (isNaN(num)) {
            continue;
        }
        let str = num.toString();
        let len = str.length;
        let half = Math.floor(len / 2);
        for (let i = 0; i < half; i++) {
            if (str[i] < str[len - 1 - i] || (len % 2 === 1 && i === half)) {
                break;
            } else if (str[i] > str[len - 1 - i]) {
                if (str[i - 1] < str[len - i]) {
                    str = str.substring(0, i) + (parseInt(str[i]) + 1) + str.substring(i + 1);
                }
                let add = len % 2 === 0 ? 1 : 0;
                let half_str = (len % 2 === 1 ? str[half] : "") +
                    str.substring(0, half) +
                    str.substring(len - half - add).split("").reverse().join("") +
                    (len % 2 === 1 ? str[half] : "");
                return parseInt(half_str);
            }
        }
    }
    return num;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.