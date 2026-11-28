
function find_Average_Of_Cube(n: number): number {
   let sum = 0;
   for (let i = 1; i <= n; i++) {
      sum += i * i * i
   // Since we need to calculate the average, we need to divide the sum by the number of elements
     
      */// returning the average
     
  
  
  
  
  //rest of code}
  
  
  
 
  
  // Tesing code
  // Test case 1)
  find_Average_Of_Cube(5);
  // test case 2)
  find_Average_Of_Cube(10);
  
  // test case 3)
  find_Average_Of_Cube(0); // exepect exception
  //test case 4)
  find_Average_Of_Cube(12);
  
  // Test case 5)
  find_Average_Of_Cube(15);
  // test case 6)
  find_Average_Of_Cube(-10); //exepct exception
  
  // test case 7)
  find_Average_Of_Cube(4.5);

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the average of cubes of first n natural numbers.
