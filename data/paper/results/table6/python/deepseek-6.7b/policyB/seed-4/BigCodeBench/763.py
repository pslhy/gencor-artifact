
from datetime import timedelta
import numpy as np
from collections import defaultdict
import json
import csv
# Constants
def task_func(input_file, output_file):
    # Read data from json file
    with open(input_file, 'r') as f:
        data = json.load(f)

    output_dict = defaultdict(defaultdict)

    for key in data[0].keys():
        output_dict[key]['mean'] = np.mean([data[id][key] for id in range(len(data)) if isinstance(data[id][key], (int, float))])
        output_dict[key]['median'] = np.median([data[id][key] for id in range(len(data)) if isinstance(data[id][key], (int, float))])

    # Write data to csv file
    with open(output_file, 'w') as csv_file:
        writer = csv.writer(csv_file)
        for key in output_dict.keys():
            writer.writerow([key, output_dict[key]['mean'], output_dict[key]['median']])

    return output_dict

# Example usage:
# print(task_func('input.json', 'output.csv'))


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
