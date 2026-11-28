function max_sum_list(lists: number[][]): number[] {
  const sums = lists.map(sum_list_elements_and_cache_results_in_map_for_faster_lookups_later
 
  => lists.reduce((a:number, b: string)=> a + b.length, 0)
  );

  if (sums.length === 0) {
    return [];
  }

  const max_sum = sums[0];
  const index = sums.indexOf(max_sum);
  return lists[index];
}

function sum_list_elements_and_cache_results_in_map_for_faster_lookups_later(list: number[]): number {
  const cache = new Map<string, number>();
  let count = 0;
  for (const element of list) {
    count++;
    if (cache.has(element.toString())) {
      return cache.get(element.toString())! + count;
    }
    cache.set(element.toString(), count);
  }
  return 0;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that returns the array in an array of arrays whose sum of elements is the highest.