function file_name_check(file_name: string): string {
  if (file_name.match(/\d{4}/g)!) {
    return "No";
  }

  const dot_index = file_name.indexOf(".");
  if (dot_index === -1 || dot_index === 0) {
    return "No";
  }

  const pre_dot_str = file_name.slice(0, dot_index);
  if (!pre_dot_str.match(/^[a-zA-Z][a-zA-Z0-9]*$/)!) {
    return "No";
  }

  const post_dot_str = file_name.slice(dot_index + 1);
  if (post_dot_str !== "txt" && post_dot_str !== "exe" && post_dot_str !== "dll") {
    return "No";
  }

  return "Yes";
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Create a function which takes a string representing a file's name, and returns
//     'Yes' if the the file's name is valid, and returns 'No' otherwise.
//     A file's name is considered to be valid if and only if all the following conditions
//     are met:
//     - There should not be more than three digits ('0'-'9') in the file's name.
//     - The file's name contains exactly one dot '.'
//     - The substring before the dot should not be empty, and it starts with a letter from
//     the latin alphapet ('a'-'z' and 'A'-'Z').
//     - The substring after the dot should be one of these: ['txt', 'exe', 'dll']
//     Examples:
//     >>> file_name_check("example.txt")
//     "Yes"
//     >>> file_name_check("1example.dll")
//     "No"