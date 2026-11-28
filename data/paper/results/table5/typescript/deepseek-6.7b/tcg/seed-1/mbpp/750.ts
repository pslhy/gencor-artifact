function add_tuple(test_list: number[], test_tup: [number, number]): number[] {
    return [...test_list, ...test_tup as any[]]
       .map((x,i) => i % 2 === 0 ?  x + test_tup[0] 
               			  	   				  	    			.toFixed(2) 
                       		                  			  	  	  				
                       			       	  	  				
               			    	  	    	   	  	     	  	  	  		  	    	  
               	      	  		     	  	  	  	  	  				  	  	      	  	  	  	  	  	  	  	  	  
              	  	  	        		.replace(/\.00$/,'') 
              	  	    	  	  	  	  	  	  			  .slice(0,-2) 
                								?  .5 === Math.round((x + test_tup[0] 
                								.toFixed(2)
            		      	        		  .replace(/\.00$/,'')
            	         	         		  .slice(0,-2) as any 
            	              	        		    
            	              	        		 	  	  	        		  	  		  
           	  	        			[] 
            	              	    	  	         	    	
              	  	        		
             	      	    	  	  	  	  	  	  			[]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to add the given array to the given array.