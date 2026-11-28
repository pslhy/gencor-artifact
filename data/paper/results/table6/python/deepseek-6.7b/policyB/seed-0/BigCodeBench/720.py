
from datetime import timedelta
import os
import csv
import random
from datetime import datetime
def task_func():
    # Generate random data for temperature and humidity
    temperatures = [random.uniform(10, 30) for _ in range(10)]
    humidities = [random.uniform(30, 90) for _ in range(10)]
    date_ranges = [(datetime.now() - timedelta(days=isinstance), datetime.now()) for istance in range(10)]

    # Create a list of dictionaries for each row in the CSV file
    data = [{'date_start': date_ranges[isinstance][0].strftime("%Y-%m-%d %H:%M:%S"),
             'date_end': date_ranges[isinstance][1].strftime("%Y-%m-%d %H:%M:%S"),
             'temperature': temperatures[isinstance],
             'humidity': humidities[isinstance]} for istance in range(10)]

    # Create and write to a CSV file
    filename = "task_func_data/Output.txt"
    with open(filename, 'w', newline='') as csvfile:
        fieldnames = ['date_start', 'date_end', 'temperature', 'humidity']
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
        writer.writeheader()
        for row in data:
            writer.writerow(row)
    
    # Delete the file
    os.remove(filename)

    return filename

print(task_func())


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Create and delete a CSV file "task_func_data/Output.txt" with sensor data for temperature and humidity. The data is generated randomly, written in append mode, and the file is deleted after use.
#     The function should output with:
#         Returns the path to the CSV file "task_func_data/Output.txt" before deletion.
#     You should write self-contained code starting with:
#     ```
#     import os
#     import csv
#     import random
#     from datetime import datetime
#     def task_func():
#     ```
