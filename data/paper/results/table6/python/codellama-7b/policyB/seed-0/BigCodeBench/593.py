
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
        data[i] = {
            'Car': randint(0, 50),
            'Bus': randint(0, 20),
            'Truck': randint(0, 15),
            'Bike': randint(0, 10)
        }

    # Save data to CSV file
    now = datetime.now()
    date_fmt = "%Y-%m-%d_%H-%M-%S"
    output_file = os.path.join(output_dir, f"traffic_data_{now.strftime(date_fmt)}.csv")
    with open(output_file, 'w', newline='') as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=VEHICLE_TYPES)
        writer.writeheader()
        for row in data.values():
            writer.writerow(row)

    # Plot data
    df = pd.read_csv(output_file)
    fig, ax = plt.subplots()
    ax.plot('Time', 'Vehicle Count', data=df)
    ax.set_xlabel('Time')
    ax.set_ylabel('Vehicle Count')
    ax.set_title('Traffic Data')
    plt.show()
    ax.grid(True)

    return output_file, ax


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
