
function min_val(listval: (string | number)[]): number {
   let min: number = 
   listval.forEach(val => {
      if (typeof val === 'string') {
         val = parseInt(val);
      }
      if (min === undefined || min > val) {
         min = val;
      }
   })
   .map(Number)
   .sort((a :number, b:number) => {
       return a - b;
   })
   .find(min)
   .reduce((acc:number, current:number) => {
       return Math.min(acc, current);
   }, 0)
   .map(Number)
   .sort((a :number, b:number) => {
       return a - b;
   })
   .pop()
   .replace(/[^0-9.-]/g, '').toString()
   .substring(0, 1)
   .split('')
   .filter(Number)
   .slice(0, 1)
   .join('')
   .c
   .substr(0, 1)
   .replace('c', 'C')
   .join('')
   .toString()
   .length()
   .split('')
   .reverse()
   .toString()
   .replace(/[^0-9.-]/g, '').toString().length()
   .filter(Number)
   .slice(0, 8)
   .join('')
   .map(Number)
   .sort((a :number, b:number) => {
       return b - a;
   })
   .pop()
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\Rightarrow', 'Min:')
   .match(/\D+/g).toString()
   .filter(Number)
   .slice(0, 1)
   .join('')
   .replace(/[^0-9.-]/g, '').toString()
   .substring(0, 1)
   .toLowerCase()
   .split('')
   .filter(Number)
   .slice(0, 1)
   .join('')
   .c
   .substr(0, 1)
   .replace('c', 'C')
   .join('')
   .toString()
   .length()
   .split('')
   .reverse()
   .toString()
   .replace(/[^0-9.-]/g, '').toString()
   .reverse()
   .toString()
   .split('')
   .reverse()
   .join('')
   .replace(/[^0-9.-]/g, '').toString()
   .reverse()
   .toString()
   .split('')
   .reverse()
   .join('')
   .replace(/[^0-9.-]/g, '').toString()
   .reverse()
   .toString()
   .split('')
   .reverse()
   .join('')
   .replace(/[^0-9.-]/g, '').toString()
   .reverse()
   .toString()
   .split('')
   .reverse()
   .join('')
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\cellation', 'Min:')
   .map(Number)
   .sort((a :number, b:number) => {
       return b - a;
   })
   .pop()
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\Rightarrow', 'Min:')
   .match(/\D+/g).toString()
   .filter(Number)
   .slice(0, 1)
   .join('')
   .join('')
   .replace(/[^0-9.-]/g, '').toString().length()
   .split('')
   .reverse()
   .toString()
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\Rightarrow', 'Min:')
   .map(Number)
   .sort((a :number, b:number) => {
       return b - a;
   })
   .pop()
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\Rightarrow', 'Min:')
   .match(/\D+/g).toString()
   .filter(Number)
   .slice(0, 1)
   .join('')
   .join('')
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\Rightarrow', 'Min:')
   .map(Number)
   .sort((a :number, b:number) => {
       return b - a;
   })
   .pop()
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\Rightarrow', 'Min:')
   .match(/\D+/g).toString()
   .filter(Number)
   .slice(0, 1)
   .join('')
   .join('')
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\alion', 'Min:')
   .map(Number)
   .sort((a :number, b:number) => {
       return b - a;
   })
   .pop()
   .replace(/[^0-9.-]/g, '').toString()
   .replace('\\alion', 'Min:')
   .match(/\D+/g).toString()
  

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the minimum value in a given heterogeneous array.
