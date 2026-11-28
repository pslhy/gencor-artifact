
function add_nested_tuples(test_tup1: number[][], test_tup2: number[][]): number[][] { 
    return test_tup1.map((_outer, index) => 
        outermap => outermap + test_tup2[index][outermap]
    )  
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);
    return acc
  
  .flat()
  .reduce((acc: number[], value, index) => {
    if (index % 2 === 0) acc.push([value, 0, 0, 0, 0, 0, 0, 0, 0, value][index % 10]);
    return acc
  }, [])
  
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {  
    acc.push(outer); 
    return acc
  })
  
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  }
  .slice(0, -4)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  }
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0, -1)
  .push(0)
  .reduce((acc: number[][], outer: number[]) => {
    acc.push(outer);  
    return acc
  })
  .slice(0

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to perform index wise addition of array elements in the given two nested arrays.
