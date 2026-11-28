
function merge_dictionaries_three(dict1: {[key: string]: string}, dict2: {[key: string]: string}, dict3: {[key: string]: string}): {[key: string]: string} {
   const result: {[key: string]: string} = {};
   for (let key of Object.keys(dict1).concat(Object.keys(dict2), Object.keys(dict3))) {
       let value1 = dict1[key];
       let value2 = dict2[key];
       let value3 = dict3[key];
       if (value1 && value2 && value3) {
           result[key] = `${value1},${value2},${value3}`;
       } else if (value1 && value2) {
           result[key] = `${value1},${value2}`;
       } else if (value1 && value3) {
           result[key] = `${value1},${value3}`;
       } else if (value2 && value3) {
           result[key] = `${value2},${value3}`;
       } else {
           result[key] = value1 || value2 || value3;
       }
   }
   return result;
}

const dict1 = {
  "key1": "value1",
  "key2": "value2"
};
const dict2 = {
  "key3": "value3",
  "key4": "value4"
};
const dict3 = {
  "key5": "value5"
};

const result = merge_dictionaries_three(dict1.key1.value 
                                          
                                      
                                     
                                                    
                                                  
                                                
                                                     
                                                   
                                                      
                                                    
                                                  
                                                    
                                                       
                                                     
                                                      
                                                    
                                                       
                                                       
                                                  
                                                  
                                                 
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                 
                                                   
                                                  
                                                  
                                                  
                                                 
                                                  
                                                 
                                                  
                                                    
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                                                  
                

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to merge three dictionaries into a single object.
