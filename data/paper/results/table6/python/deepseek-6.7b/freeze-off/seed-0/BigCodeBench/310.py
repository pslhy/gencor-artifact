
from datetime import timedelta
import os
import csv
import random
from statistics import mean
# Constants
COLUMNS = ['Name', 'Age', 'Height', 'Weight']
PEOPLE_COUNT = 100
def task_func(filename):
    # Generate mock data for people
    data = []
    for i in range(PEOPLE_COUNT):
        name = f"Person{i+1}"
        age = random.randint(18, 80)
        height = round(random.normalvariate(170, 10), 2)
        weight = round(random.normalvariate(70, 10), 2)
        data.append([name, age, height, weight])
    
    # Calculate average age, height, weight
    avg_age = mean([row[1] for row in data])
    avg_height = mean([round(float(x), 2) for x in [x[2] for x in data]])
    avg_weight = mean([round(float(y), 2) for y in [y[3] for y in data]])

    average_stats = ['Average', str(round(avg_age, 2)), str(round(avg_height, 2)), str(round(avg_weight, 2))]
    data.append(average_stats)
    
    # Write data to CSV file
    with open(filename, 'w', newline='') as file:
        writer = csv.writer(file)
        writer.writerow(COLUMNS)
        for row in data:
            writer.writerow(row)

output_file = task_func('people_data.csv')


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Generates a CSV file containing simulated data for 100 people, including name, age, height, and weight. It also calculates and appends the average age, height, and weight at the end of the file.
#     The function should output with:
#         str: The path of the created CSV file.
#     You should write self-contained code starting with:
#     ```
#     import os
#     import csv
#     import random
#     from statistics import mean
#     # Constants
#     COLUMNS = ['Name', 'Age', 'Height', 'Weight']
#     PEOPLE_COUNT = 100
#     def task_func(filename):
#     ```
