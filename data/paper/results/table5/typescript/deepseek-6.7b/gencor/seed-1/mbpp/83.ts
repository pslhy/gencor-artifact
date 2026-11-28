
function get_Char(strr: string): string {
    let asciiSum: number = 0;
    for(let i = 0; i < strr.length; i++) {
        const charCode: number = strr.charCodeAt(i);
        if (charCode <= 90) {
            // Only alphabets from A to Z
            if (charCode >= 65) {
                // Process uppercase letters
                const distanceFromA: number = charCode - 65;
                // Subtract 65 to get 0-25. Plus 1 because we want remainder, not modulus result.
                const remainderWhenDividedBy26: number = (distanceFromA % 26) + 1;
                // Convert back to ASCII by adding 65
                let newCharCode = (remainderWhenDividedBy26 + 65) as number | undefined;
                if (newCharCode) {
                    const newChar: string = String.fromCharCode(newCharCode);
                    // check if new character is unique
                    if (strr.indexOf(newChar) === -1) {
                         return newChar;
                    }
                }
            }
        }
    }
    return 'No unique character found';
}

console.log(get_Char("ABCD"));
console.log(get_Char("AAA"));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the character made by adding the ASCII value of all the characters of the given string modulo 26.
