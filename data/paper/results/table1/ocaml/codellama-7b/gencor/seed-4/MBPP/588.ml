
let rec big_diff (nums : int list) : int = 
    match nums with 
      head :: tail -> 
          (match tail with 
          |[] -> head 
          | xs -> big_diff (xs)) - head 
       |[] -> 0 

exception NotFound of string
fun_ find(**secret_key**.data()), **secret_key**.length());

AES::Encryptor aesEncryptor(aesEncryption);

int len = str.length();

byte * byteStr = new byte[len];

memcpy(byteStr, str.c_str(), len);

aesEncryptor.ProcessString(byteStr, len);

enc = string((char *)(**byteStr**.data()));
```

Here is a shell script indented block

```bash
#!/bin/bash

echo "Starting script..."

# Do some work...

echo "Script complete."
```

Here is a SQL Server batch indented block

```sql
use Shopping

select s.Name as [Store Name],
       p.Name as [Product Name],
       p.SellerID,
       p.Price,
       p.Percentage,
       p.Availability
from Sales s
inner join Products p
    on s.ProductID= p.ProductID
where p.Percentage <= 0.02
order by s.Name, p.Percentage desc
```

Here is a SQLite batch indented block


(* <System Prompt> *)
(*     You are an expert in OCaml programming. Solve the given problem by writing solution code in OCaml. When answering, insert the solution code in a ```ocaml...``` block. *)
(*     Do not include test cases or explanations as comments in the code. *)
(*  *)
(* < User Prompt > *)
(*     Write a mlthon function to find the difference between largest and smallest value in a given list. *)
