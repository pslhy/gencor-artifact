function count_reverse_pairs(test_list: string[]): number {
  const reverse_dict: { [key: string]: number } = {};
  let pair_count: number = 0;

  for (let i = 0; i < test_list.length; i++) {
    const current_str: string = test_list[i];
    const reverse_str: string = current_str.split("").reverse().join("");

    if (!reverse_dict[reverse_str]) {
      reverse_dict[reverse_str] = 0;
    }

    pair_count += reverse_dict[reverse_str];
    reverse_dict[current_str]++;
  }

  return pair_count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to count the pairs of reverse strings in the given string array. https://www.geeksforgeeks.org/tsthon-program-to-count-the-pairs-of-reverse-strings/