function encode(message: string): string { 
    const vowels = 'aeiou';
    const vowelsShifted = 'cikmo';

    return message
        .split('')
        .map(char => {
            if (char.match(/[a-zA-Z]/gi)!) {
                const isUpperCase = char === char.toUpperCase();
                let swappedChar = isUpperCase ? char.toLowerCase() : char.toUpperCase();

                const index = vowels.indexOf(swappedChar.toLowerCase());
                if (index !== -1) {
                    swappedChar = vowelsShifted[index];
                }

                return isUpperCase ? swappedChar.toUpperCase() : swappedChar;
            }
            return char;
        })
        .join('');
}

// Test cases
const testCases = [
    ["test", "TGST"],
    ["This is a message", "tHKS KS C MGSSCGG"],
];

testCases.forEach(([testCases, [testCases, testCases]])  =="" 
  [(testCases) ==", "  ["" + testCases + "]], [\" + testCases + "]]" 
  [(testCases) ==", "  ["" + testCases + "]], [\" + testCases + "]]" 
  [(testCases) ==", "  ["" + testCases + "]], [\" + testCases + "]]" 
  [(testCases) ==", "  ["" + testCases + "]], [\" + testCases + "]]" 
  [(testCases) ==", "  ["" + testCases + "]], [\"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes a message, and encodes in such a
//     way that it swaps case of all letters, replaces all vowels in
//     the message with the letter that appears 2 places ahead of that
//     vowel in the english alphabet.
//     Assume only letters.
//     Examples:
//     >>> encode("test")
//     "TGST"
//     >>> encode("This is a message")
//     "tHKS KS C MGSSCGG"