
function encode(message: string): string {
  let output = "";
  for (let i = 0; i < message.length; i++) {
    let character = message.charAt(i);
    if (isNaN(character as any) && character !== " ") {
      if (isNaN(character.toUpperCase() as any) && character.toUpperCase() !== " ") {
        output += character.toLowerCase();
      } else {
        output += character.toUpperCase().substr(2, 1);
      }
    } else {
      output += character;
    }
  }
  return output;
}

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
