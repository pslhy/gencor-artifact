function get_pairs_count(arr: number[], sum: number): number {
    let sumMap = new Map<number, number>();
    let pairCount = 0;

    arr.forEach(num => {
        sumMap.has(sum - num) ? pairCount += sumMap.get(sum - num)!!= 1
        !== sumMap.get(num)! + 1 */ : sumMap.set(num, 1);  });  return pairCount; }  }  } } } } } } } } } } }  }  }


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count the number of pairs whose sum is equal to ‘sum’. The funtion gets as input an array of numbers and the sum,