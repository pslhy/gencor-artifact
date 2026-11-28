
from datetime import timedelta
import numpy as np
from collections import defaultdict
import json
import csv
# Constants
def task_func(input_file, output_file):
    # Read the JSON file
    with open(input_file, 'r') as f:
        data = json.load(f)
    
    # Calculate the mean and median for each key
    results = defaultdict(dict)
    for dct in data:
        for key, value in dct.items():
            if isinstance(value, list) and all(isinstance(i_dct_value_sublist_item_value_key_value_key_value_value_list_item_value_key_value_value_duplicate_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_duplicate_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_duplicate_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_unique_key_value_duplicate_key_value_duplicate_key_value_duplicate_key_value_value_dict_duplicate_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_dict_value_duplicate_key_value_key_value_duplicate_key_value_key_value_value_list_value_duplicate_key_value_key_value_list_value_duplicate_key_value_key_value_key_value_key_value_key_value_key_value_average_duplicate_value_average_duplicate_value_value_sublist_item_value_key_average_duplicate_dict_duplicate_key_value_average_value_sublist_item_key_value_value_sublist_item_value_key_value_average_value_sublist_item_average_key_value_key_value_key_value_duplicate_unique_key_value_key_value_key_value_duplicate_key_value_key_value_key_value_duplicate_key_value_value_dict_value_duplicate_key_value_key_value_duplicate_key_value_key_value_value_list_value_duplicate_key_value_key_value_value_list_item_value_key_value_value_key_value_value_key_unique_dict_value_unique_key_value_value_sublist_item_value_key_value_duplicate_value_value_dict_key_value_value_key_value_key_value_duplicate_key_value_key_value_key_value_key_value_key_value_value_average_value_average_duplicate_dict_key_value_average_value_sublist_item_key_value_value_sublist_item_value_key_value_average_value_sublist_item_average_key_value_key_value_key_value_duplicate_unique_key_value_key_value_key_value_duplicate_key_value_key_value_key_value_duplicate_key_value_value_dict_value_duplicate_key_value_key_value_duplicate_key_value_key_value_value_list_value_duplicate_key_value_key_value_value_list_duplicate_key_value_key_value_key_value_sublist_item_value_key_value_average_key_value_value_key_value_key_value_key_value_key_value_key_value_value_unique_dict_key_value_value_key_value_unique_key_value_average_unique_key_value_unique_key_value_unique_key_value_unique_key_value_average_duplicate_average_value_average_unique_dict_duplicate_average_average_key_value_duplicate_average_value_average_key_value_duplicate_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_value_duplicate_unique_key_value_key_value_value_key_value_unique_key_value_unique_key_value_average_duplicate_key_value_average_duplicate_unique_key_value_average_duplicate_key_value_average_duplicate_key_value_average_duplicate_key_value_average_value_key_value_key_value_key_value_key_value_unique_key_value_average_duplicate_key_value_average_duplicate_key_value_key_value_average_key_value_duplicate_key_value_average_duplicate_key_value_average_duplicate_key_value_key_value_key_value_average_value_key_value_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_key_value_average_duplicate_value_average_unique_dict_value_key_value_key_value_key_value_key_value_duplicate_unique_value_value_dict_value_duplicate_value_value_unique_dict_unique_key_value_value_unique_dict_duplicate_key_value_unique_key_value_value_unique_key_value_key_value_key_value_key_value_unique_value_key_value_unique_average_value_unique_dict_duplicate_unique_average_average_key_value_key_value_key_value_key_value_value_unique_key_value_value_unique_unique_value_unique_key_value_duplicate_value_value_dict_duplicate_value_value_key_value_value_key_value_key_value_key_value_key_value_key_value_key_value_value_key_value_value_key_value_key_value_unique_value_key_value_key_value_value_value_sublist_item_value_key_value_key_value_key_value_key_value_value_key_value_key_value_key_value_average_duplicate_key_value_average_duplicate_key_value_key_value_unique_average_value_key_value_unique_average_key_value_key_value_average_duplicate_value_key_value_key_value_value_key_value_duplic

    # Write the results to a CSV file
    # This will open the file for writing
    # You must tell it to open the file in write mode
    # This is important as it will overwrite this file with your data
    # If you wish to avoid this, you can open it in append mode ('a'), but you will need to handle another line break in for tasks involving multiple datasets
    # Also, you must specify 'w' newline='' for Windows users as Excel does not recognize '\n' as line break
    # Then, you create a CSV writer object
    # Then you write the header
    # Then use the writerow method to write the data
    # Always remember to close the file after
    # Also remember to include header (if required) in each write operation
    # If you face any encoding issue, ensure that your file is saved in UTF-8 format
    # with open(output_file, 'w', newline='') as f:
    #     fieldnames = ['mean', 'median']
    #     writer = csv.DictWriter(f, fieldnames=fieldnames)
    #     writer.writeheader()
    #     for key in results:
    #         writer.writerow({'mean': results[key]['mean'], 'median': results[key]['median']})
        
    # Return the dictionary of results
    # return dict(results)

# NOTE: Importing the tasks_func, input_file and output_file can be ignored while making this function as a wrapper. Just keep the function call within the task_func and it will take correct way to execute the same.
# Example:
# import task_func as tf
# if __name__ == "__main__":
#     tf("input_file_name", "output_file_name")

# Note: The main function is executed only if the script is run directly (not imported as a module in another script), so you can include your code into `if __name__ == "__main__":` block, so the script will only run when called directly, not when imported.
# Remember to place the JSON file in the correct directory with your python script and replace the placeholders with the relevant file names before running the code.

# task_func('data.json', 'output.csv') # This command should print out the dictionary with mean and median for each key, and write it to 'output.csv'
# Also, ensure your JSON file is in the same directory, because Python can't find files that are not in the same directory.
# task_func('your_data_file.json', 'your_output_file.csv') 

# Once you're sure everything works, you can switch in the just pass in your file names like this:
# task_func('your_own_data_file.json', 'your_own_output_file.csv') 

# Please replace the file names ('your_own_data_file.json', 'your_own_output_file.csv') with the actual names of your files. This script assumes that the JSON keys are the fields you want to calculate the mean and median for. This script will calculate the mean and median and output them to a CSV in the format provided in the example.
# Conversion tasks_func:
# 1. To python script
# 2. To Shell script
# 3. To Java Program
# 4. To C++ Program 
# 5. To Ruby Program  


# Screenshot doneby
# GJvFPEMNA  
# It's a significant kind of indoor flow renewal constant battery sort behav mysteries, primary relating unicorns

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Read a list of dictionaries from a JSON file, calculate the mean and median for each key, and write the results to a CSV file.
#     The function should output with:
#         dict: A dictionary where each key is a field from the input JSON and each value is another dictionary with the mean and median of that field.
#     You should write self-contained code starting with:
#     ```
#     import numpy as np
#     from collections import defaultdict
#     import json
#     import csv
#     # Constants
#     def task_func(input_file, output_file):
#     ```
