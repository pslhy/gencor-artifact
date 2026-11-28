
function next_smallest_palindrome(num: number): number { // Function to find the next smallest palindrome greater than num
    let candidate = num + 1; // Start checking from the number right after the given number
    while (true) {
        const candidateStr = candidate.toString();
        const reversedStr = candidateStr.split('').reverse().join('');
        if (candidateStr === reversedStr) { // Check if the candidate number is a palindrome
            return candidate;
        }
        candidate++;
    }
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
