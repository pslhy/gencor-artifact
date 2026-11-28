function valid_date(date: string): boolean {
    if (!date) return false;
    const dateRegex = /^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-[0-9]{4}$/;
    if(!dateRegex.test(date)) return false;

    const parts = date.split('-').map(Number);
    const month = parts[0];
    const day = parts[1];
    const year = parts[2];

    const dateObj = new 
				Number(((new 
							Number((new 
								Number((new 
										Number(year)+
										((new 
											Number(month)+
											day-1)%12)/
											12)+
										(year%4==0 && 
										((year%100)!=0 || 
										year%400==0) && 
										month<3 ? 1: 0))*366+
								(year%4==0 && 
								year%100==0 && 
								year%400==0 ? 1: 0))*365+
							(Math.floor(year/100)*5+
							Math.floor(year/400)*4-
							Math.floor(year/100)*2+
							Math.floor(year/4))%7))%7)+1);
    
    return dateObj != 7;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You have to write a function which validates a given date string and
//     returns true if the date is valid otherwise false.
//     The date is valid if all of the following rules are satisfied:
//     1. The date string is not empty.
//     2. The number of days is not less than 1 or higher than 31 days for months 1,3,5,7,8,10,12. And the number of days is not less than 1 or higher than 30 days for months 4,6,9,11. And, the number of days is not less than 1 or higher than 29 for the month 2.
//     3. The months should not be less than 1 or higher than 12.
//     4. The date should be in the format: mm-dd-yyyy
//     >>> valid_date("03-11-2000")
//     true
//     >>> valid_date("15-01-2012")
//     false
//     >>> valid_date("04-0-2040")
//     false
//     >>> valid_date("06-04-2020")
//     true
//     >>> valid_date("06/04/2020")
//     false