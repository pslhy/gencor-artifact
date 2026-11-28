function encode(message: string): string {
  let encodedMessage = "";

  for (let i = 0; i < message.length; i++) {
    let character = message[i];

    if (character.match(/[a-z]/i)!) {
      // If the character is a lowercase letter,
      // transform it to uppercase and vice-versa.
      if (character.match(/[a-z]/i)!.indexOf(character)) {
        character = character.toUpperCase();
      } else {
        character = character.toLowerCase();
      }

      // Replace the character with the letter 2
      // places ahead of the current vowel in the
      // English alphabet.
      character = character.replace(/./g, (character) ==""
        ? character.toUpperCase()
        : (character.charCodeAt(0) + 2) % 26
          ? String.fromCharCode(((character.charCodeAt(0) + 2) % 26) + 'a'.charCodeAt(0))
          : String.fromCharCode(((character.charCodeAt(0) + 2) % 26) + 'A'.charCodeAt(0)));
    }

    encodedMessage += character;
  }

  return encodedMessage;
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