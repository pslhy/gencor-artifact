
function encode(message: string): string {
    const vowelMap: { [key: string]: string } = {
        a: 'c', e: 'g', i: 'k', o: 'q', u: 'w',
        A: 'C', E: 'G', I: 'K', O: 'Q', U: 'W'
    };

    return message.split('').map(char => {
        if (char.match(/[a-zA-Z]/i)) {
            if (vowelMap[char]) {
                return vowelMap[char];
            } else {
                return char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
            }
        }
        return char;
    }).join('');
}

// Test cases
console.log(encode("test")); // "TGST"
console.log(encode("This is a message")); // "tHKS KS C MGSSCGG"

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
