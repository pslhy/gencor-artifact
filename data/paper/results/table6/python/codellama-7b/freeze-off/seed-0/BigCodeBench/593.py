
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

    # Generate traffic data for different vehicle types
    data = {}
    for i in range(hours):
        data[i] = {vt: randint(0, 10) for vt in VEHICLE_TYPES}

    # Create the CSV file
    filename = f'traffic_data_{hours}hours.csv'
    with open(os.path.join(output_dir, filename), 'w', newline='') as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=['Time'] + VEHICLE_TYPES)
        writer.writeheader()
        for i in range(hours):
            row = {f'{vt}': data[i][v] for vt, v in data[i].items()}
            row['Time'] = i
            writer.writerow(row)

    # Plot the data
    df = pd.read_csv(os.path.join(output_dir, filename))
    fig, ax = plt.subplots()
    for vt in VEHICLE_TYPES:
        ax.plot(df['Time'], df[f'{vt}'], label=f'{vt}')
    ax.set_xlabel('Time (in hours)')
    ax.set_ylabel('Vehicle Count')
    ax.legend()
    plt.show()

    return os.path.join(output_dir, filename), ax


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
