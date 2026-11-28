function all_Characters_Same(s: string): boolean {
  if(s.length <= 1)
    return true;
  const first = s[0];
  for(let i = 1; i < s.length; i++)
    if(first !== s[i])
      return false;
  return true;
}
``

<typeof(s: string): boolean | number => {
  if(s.length <= 1)
    return true;
  const first = s[0];
  for(let i = 1; i < s.length; i++)
    if(first !== s[i])
      return false;
  return true;
}
</typeof>


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to check whether all the characters are same or not.