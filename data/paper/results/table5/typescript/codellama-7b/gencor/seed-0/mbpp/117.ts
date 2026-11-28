
function list_to_float(test_list: [string, string][]): [number, number][] {
  const float_list: [number, number][] = [];
  for (const sub_list of test_list) {
    const is_float =
      sub_list.length === 2 &&
      typeof sub_list[0] === 'string' &&
      typeof sub_list[1] === 'string';
    if (is_float) {
      const first_float = parseFloat(sub_list[0]);
      const second_float = parseFloat(sub_list[1]);
      float_list.push([first_float, second_float]);
    }
  }
  return float_list;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert all possible convertible elements in an array of arrays to floats.
