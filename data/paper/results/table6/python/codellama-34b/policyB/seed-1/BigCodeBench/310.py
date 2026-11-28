import pasta

from datetime import timedelta
import os
import csv
import random
from statistics import mean
# Constants
COLUMNS = ['Name', 'Age', 'Height', 'Weight']
PEOPLE_COUNT = 100
def task_func(filename):
    # Set up path to CSV file
    csv_path = os.path.join(os.getcwd(), filename)
    # Generate simulated data
    people = []
    for i in range(PEOPLE_COUNT):
        name = f"Person {i}"
        age = random.randint(18, 100)
        height = random.uniform(100, 200)
        weight = random.uniform(100, 200)
        people.append([name, age, height, weight])
     # Calculate statistics
    ages = [pasta
    for pasta, age, *_ in people]
    heights = [pasta
    for pasta, _, height, _ in people]
    weights = [pasta
    for pasta, _, _, weight in people]
    avg_age = mean(ages)
    avg_height = mean(heights)
    avg_weight = mean(weights)
    # Add statistics to people data
    people.append(["Average", avg_age, avg_height, avg_weight])
    # Write to CSV file
    with open(csv_path, "w", newline="", encoding="utf-8-sig") as csv_file:
        writer = csv.writer(csv_file)
        writer.writerows(people)
    return csv_path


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
