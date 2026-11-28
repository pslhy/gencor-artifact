function list_split(S: any[], step: number): any[][] {
  if (step <= 0) {
    throw new Error("`step` should be a positive integer.");
  }
  return S.reduce((acc: any, _, index: number) => {
    if (index % step === 0) {
      acc.
    toString(
          ).slice(1, -1) + ",";
    } else {
      acc.
    toString(
          ).slice(1, -1) + ",";
    }
      acc.
    toString(
          ).slice(1, -1) + ",";
    }
    )
  .toString(
          ).slice(1, -1) + ","
  .split(",").map((el) => el.toLowerCase().trim().split(","))
  .splice(0, (S.length / step) || 1, []).sort((a, b) => b[0].length - a[0].length)
  .map((el) => el[0][0])
  .reduce((acc: string, _) => acc.match(new RegExp(`^${_.match(/c/)}^(${})/$`, "m"))!
.indexOf(ac


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that takes in an array and an integer n and splits an array for every nth element, returning an array of the resulting arrays.