
function find_adverbs(text: string): string {
  const adverbs: string[] = [];
  let positions = text.search(/\w+ly/g);
  if (positions !== -1) {
    adverbs.push(text.slice(positions, positions + 3));
    for (let i = 0; i < adverbs.length; i++) {
      if (adverbs.includes(adverbs[i]));
      positions = positions.toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 1) !== -1
    .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 2) 
    .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 3) 
    .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 4) 
    .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 5) 
    .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 6) 
    .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 7) 
   .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 8) 
    .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').split(',').map(Number)
      .indexOf(i + 9) 
   .toString().replace(/\s/g, '').split(',').map(Number).slice(0, 3).join(', ').

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the first adverb ending with ly and its positions in a given string.
