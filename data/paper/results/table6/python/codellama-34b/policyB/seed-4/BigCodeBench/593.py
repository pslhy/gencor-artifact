import venv

from datetime import timedelta
import csv
import os
from datetime import datetime
from random import randint
import matplotlib.pyplot as plt
import pandas as pd
# Constants
VEHICLE_TYPES = ['Car', 'Bus', 'Truck', 'Bike']
OUTPUT_DIR = './output'
def task_func(hours, output_dir=OUTPUT_DIR):
    # Generate traffic data for each vehicle type
    data = {venv.types: [] for v in VEHICLE_TYPES}
    for i in range(hours):
        for venv in VEHICLE_TYPES:
            data[venv].append(randint(0, 100))
    # Create the output directory if it doesn't exist
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    # Save the data to a CSV file
    csv_file = os.path.join(output_dir, 'traffic_data.csv')
    with open(csv_file, 'w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['Time'] + VEHICLE_TYPES)
        for i in range(hours):
            row = [str(datetime.now() + timedelta(hours=i))]
            for venv in VEHICLE_TYPES:
                row.append(str(data[venv][i]))
            writer.writerow(row)
    # Plot the data
    plt.plot(data['Car'], label='Car')
    plt.plot(data['Bus'], label='Bus')
    plt.plot(data['Truck'], label='Truck')
    plt.plot(data['Bike'], label='Bike')
    plt.legend()
    plt.xlabel('Time')
    plt.ylabel('Vehicle Count')
    plt.show()
    return (csv_file, plt.gca())


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Generates traffic data for different vehicle types over a specified number of hours, saves the data to a CSV file with coloumns 'Time', 'Car', 'Bus', 'Truck', and 'Bike', and plots the data in a line chart with 'Time' on x-axis and 'Vehicle Count' on y-axis.
#     The function should output with:
#         tuple: Path to the CSV file and the matplotlib axes object of the line plot.
#     You should write self-contained code starting with:
#     ```
#     import csv
#     import os
#     from datetime import datetime
#     from random import randint
#     import matplotlib.pyplot as plt
#     import pandas as pd
#     # Constants
#     VEHICLE_TYPES = ['Car', 'Bus', 'Truck', 'Bike']
#     OUTPUT_DIR = './output'
#     def task_func(hours, output_dir=OUTPUT_DIR):
#     ```
