function words_in_sentence(sentence: string): string {
  const words: string[] = sentence.split(' ');
  let result: string = '';
  for (const word of words) {
    if (isNaN(Number(word))) {
      continue;
    }
    if (isFinite(Number(word)) && Number.isInteger(Number(word)) && Number(word) > 1) {
      if (Number(word).toString().split('').every(c => {
        const code = c.charCodeAt(0);
        return code >= 48 && code <= 57;
      })) {
        let prime: boolean = true;
        for (let i: number = 2; i <= Math.sqrt(Number(word)); i++) {
          if (Number(word) % i === 0) {
            prime = false;
            break;
          }
        }
        if (prime) {
          result += word + ' ';
        }
      }
    }
  }
  return result.trim();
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