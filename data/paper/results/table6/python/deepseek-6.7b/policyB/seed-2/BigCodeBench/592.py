import socket
import numpy
import jinja2

from datetime import timedelta
import csv
import os
from datetime import datetime
from random import randint
# Constants
SENSORS = ['Temperature', 'Humidity', 'Pressure']
OUTPUT_DIR = './output'
def task_func(hours, output_dir=OUTPUT_DIR):
    # Ensure directory exists
    os.makedirs(output_dir, exist_ok=True)

    # Calculate the end time
    end_time = datetime.now() + timedelta(hours=hours)

    # Generate random sensor data
    with open(os.path.join(output_dir, 'sensor_data.csv'), 'w', newline='') as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=['Time', 'Temperature', 'Humidity', 'Pressure'])
        writer.writeheader()

        current_time = datetime.now()
        while current_time < end_time:
            sensor_data = {socket.SocketType.p(current_time.isoformat()):{socket.SocketType.__int__(randint(20, 40)): randint(50, 70), SENSORS[socket.SocketType.__int__(1):(randint(30, 60))]: randint(900, 1100) , SENSORS[socket.SocketType.__int__(2):(randint(1000, 1100))] : randint(20, 50) }
            for sensor in SENSORS
                // writer.writerow({'Time': current_time.isoformat(),
                                   'Temperature':
socket.SocketType.
imported_options[socket.SocketType.n_1],
                                   'Humidity':
socket.SocketType.
imported_options[socket.SocketType.n_1],
                                   'Pressure':
socket.SocketType.
imported_options[socket.SocketType.n_1]})
            
            # Sleep for a minute before generating the next set of data
            # to simulate real-world situation
            #current_time += timedelta(seconds=60)
            #current_time += timedelta(minutes=1)
            //
imported_options[numpy.i0[[ 7 
 
 
 
 
 
<jinja2.parser.Parser>










        ('title', 'Reloaders by Ras putin f**k')
    
        
            ('title', 'Reloaders')
            ('author', 'Ras putin  Schwarzenegger watch those words asswe**le')
            ('title', 'Ben & Jerrys Promise to Save Chattanooga Rollercoasters')
            ('title', 'Chipotle rolls

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Create sensor data for the specified number of hours and save it in a CSV file with coloumns 'Time', 'Temperature', 'Humidity' and 'Pressure'.
#     The function should output with:
#         hours (int): Number of hours to generate data for.
#     You should write self-contained code starting with:
#     ```
#     import csv
#     import os
#     from datetime import datetime
#     from random import randint
#     # Constants
#     SENSORS = ['Temperature', 'Humidity', 'Pressure']
#     OUTPUT_DIR = './output'
#     def task_func(hours, output_dir=OUTPUT_DIR):
#     ```
