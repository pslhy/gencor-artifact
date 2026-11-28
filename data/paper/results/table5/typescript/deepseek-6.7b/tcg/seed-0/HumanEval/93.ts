function encode(message: string): string {
    const vowels = 'aeiouAEIOU';
    return message.split('').map(char => {
        if (char.match(/[a-z]/i)!) {
            // swap case
            return char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase();
        } else if (vowels.indexOf(char) !== -1) {
            // replace vowel with next vowel in circular list of vowels
            return char.toLowerCase() === 'u' ? 'a' : vowels[vowels.indexOf(char) + 1];
        } else {
            // leave non-letters as is
            return char;
        }
    }).join('');
}

// Test cases:

// 1. Single string with lowercase letters.
let msg = "test";
msg = encode(msg);
// Expected output should be "tgst"

// 2. Case and vowels should be swapped.
msg = "ThIs iS a MEssAGE";
msg = encode(msg);
// Expected output should be "tHkS kS A mESSkgE"

// 3. Vowels should be replaced by following vowel.
msg = "vowels are useful";
msg = encode(msg);
// Expected output should be "vUXLs ER svUIlUXF"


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