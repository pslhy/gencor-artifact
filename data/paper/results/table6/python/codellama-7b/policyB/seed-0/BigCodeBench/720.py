import isympy

from datetime import timedelta
import os
import csv
import random
from datetime import datetime
def task_func():

    # Generate random temperature and humidity readings
    temperatures = [random.uniform(15, 30) for _ in range(100)]
    humidities = [random.uniform(30, 70) for _ in range(100)]

    # Convert to datetime objects
    times = [datetime.now() + timedelta(seconds=isympy.random.randint(0, 24*60*60)) for _ in range(100)]

    # Create CSV file "task_func_data/Output.txt"
    with open("task_func_data/Output.txt", "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["Temperature", "Humidity", "Time"])
        for temperature, humidity, time in zip(temperatures, humidities, times):
            writer.writerow([temperature, humidity, time.strftime("%Y-%m-%d %H:%M:%S")])

    print(os.path.abspath("task_func_data/Output.txt"))

    # Delete CSV file
    os.remove("task_func_data/Output.txt")

    return os.path.abspath("task_func_data/Output.txt")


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
