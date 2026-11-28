
function find_literals(text: string, pattern: string): [string, number, number] {
  const regex = new RegExp(pattern, 'g');
  const matches = text.matchAll(regex);

  let match: RegExpExecArray | null;
  let start = 0;
  let end = 0;
  let literal = '';

  while ((match = matches.next().value as ArrayLike[]) !== null) {
    const match_start = match.index;
    const match_end = match_start + match[0].length;

    if (match_start > start) {
      literal += text.substring(start, match_start);
    }

    literal += match[0];

    start = match_end;
    end = match_end;
  }

  if (start < text.length) {
    literal += text.substring(start);
  }

  return [literal, start, end];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to search a string for a regex pattern. The function should return the matching subtring, a start index and an end index.
