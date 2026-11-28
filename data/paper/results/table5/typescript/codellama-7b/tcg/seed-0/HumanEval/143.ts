function words_in_sentence(sentence: string): string {
  const words = sentence.split(' ');
  let newSentence = '';
  for (let i = 0; i < words.length; i++) {
    if (isNaN(Number(words[i].length)) === true) {
      continue;
    }
    if (isNaN(Number(words[i].length)) === false &&
      words[i].length > 1 &&
      Number(words[i].length) % 2 !== 0 &&
      Number(words[i].length) > 1) {
      newSentence += ' ' + words[i];
    }
  }
  return newSentence.trim();
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given a string representing a sentence,
//     the sentence contains some words separated by a space,
//     and you have to return a string that contains the words from the original sentence,
//     whose lengths are prime numbers,
//     the order of the words in the new string should be the same as the original one.
//     Example 1:
//     >>> words_in_sentence("This is a test")
//     "is"
//     Example 2:
//     >>> words_in_sentence("lets go for swimming")
//     "go for"
//     Constraints:
//     * 1 <= len(sentence) <= 100
//     * sentence contains only letters