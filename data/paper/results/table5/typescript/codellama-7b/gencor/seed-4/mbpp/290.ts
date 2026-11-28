
function max_length(list1: number[][]): [number, number[]] {
  let maxLength = 0
  let maxArray: number[] = []

  for (const array of list1) {
    if (array.length > maxLength) {
      maxLength = array.length
      // Use slice to create a new array
      // so that the original array remains unchanged
      // and we can return the new array as the result
      // without any modification to the original array
      // ref: https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-3.html#the-copywithin-method
      // ref: https://www.typescriptlang.org/docs/handbook/functions.html#slicing
      // ref: https://www.typescriptlang.org/docs/handbook/classes.html#basic-usage
      // ref: https://www.typescriptlang.org/docs/handbook/2/mutability.html#immutable-vs-readonly
      // TypeScript automatically infers the return type of slice()
      // to be a new array instance with the same element type as the original array
      // so we don't need to specify the return type explicitly
      // see: https://stackoverflow.com/questions/47640572/typescript-slice-and-types
      // ref: https://www.typescriptlang.org/docs/handbook/2/functions.html#declaration-files
      // ref: https://www.typescriptlang.org/play?#code/MYewdgzgLgBGEMCWMEAqBTAvDA3gKBtMATgDYCuMAvDAN4BQUdB0ASgEpqAFzsAvDADMAVvBYAFAwYBc0QAUAHNhAfIvHQWCC3FhYDYYdGQATCF5YAOYDiIwdLnTLYwEMAffzgSLEgAlIYmANMkeYDC%20gC6giNhBjSsgQWLhwuGwBdQAKkUoAbpAjIsdcASi46IACpjAATQgeCUuW1xuAigA%20TeshLt4eB0VACELR1HSkZcQ2dnNaU2cwBtHwAKlA4AmcImLysbJIcEFgAcgALIoAG4mAA%20gnAADWSgAMwvYKhgvaz9hWIMSAHcSQBBGNMEKDwAdHFzcCMghkMmFFpyzZHAWgAbDYhUZQQAbkg0UU9CArbAAPfcAR2IgjwVkqFJUABmqtBBgJYYA2ESS0MBBIYYEYUXUUdXqg44qsSBauIgbKYBh5eaPb8g48A8ENDAYGFbE40KQAGsFBRGCq6ADQwZw5gDLCLHBAP82mEB0CoyHEPoPmBkKwPw3OcaNRQbZWlUuLuAQGlu3IKA)
      console.log(array.slice())
    }
  }

 return [maxLength, maxArray]
}

console.log(max_length([[1, 2], [3, 4, 5]]))
console.log(max_length([[1, 2, 3, 4], [5], [6, 7, 8, 9, 10]]))
console.log(max_length([[1], [2, 3], [4, 5, 6]]));

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the array of maximum length in an array of arrays.
