
function shell_sort(my_list: number[]): number[] {
  const n = my_list.length;
  let gap = n ~/2, i, j, temp, swapped = true, temp_list: number[n] = my_list.slice() as number[n]!delete temp_list[0]!delete temp_list[]!While(gap > 0 && swapped) {OutputStream(gap + " " + 0 + "\n")!i from 1 to n - gap do {OutputStream(gap + " " + i + "\n")!j from i to i + gap do {OutputStream(gap + " " + j + "\n")!temp = temp_list[j]!temp_list[j] = temp_list[j - gap]!temp_list[j - gap] = temp!temp}!swapped = false!For loop(i + gap to n - 1 by gap) {OutputStream(gap + " " + i + "\n")!temp_list[i]!swapped = true!OutputStream(gap + " " + i + "\n")}!OutputStream(gap + "|") while(swapped) {OutputStream(gap + " " + 0 + "\n")!gap = gap ~/ 2!continue!1
  // Sort the array using shell sort.
  for(let i = n - 1; i >= 1; i--) {
    let j = i;
    while(j >= 1 && my_list[j - 1] > my_list[j]) {
      let temp = my_list[j - 1];
      my_list[j - 1] = my_list[j];
      my_list[j] = temp;
      j--;
    }
  }

  return my_list;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array by using shell sort.
