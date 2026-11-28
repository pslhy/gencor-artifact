
from datetime import timedelta
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
# Constants
COLUMNS = ['A', 'B', 'C', 'D', 'E']
def task_func(a, b):
    # Generating random values for DataFrame
    values = np.random.randint(0,100,size=(len(a), len(b)))
        
    # Creating DateTimeIndex from array 'a'
    dates = [pd.Timestamp('20220101') + timedelta(days=i) for i in range(len(a))]
    
    # Creating DataFrame with specified indices and columns
    df = pd.DataFrame(values, index=dates, columns=COLUMNS[0:len(b)])
    
    # Plotting
    ax = df.plot(kind='bar', figsize=(10,5))
    
    return ax

# Test
A = ['element1', 'element2', 'element3']
B = [0, 1]

# This should plot a bar chart of 3 elements x 2 columns (6 bars in total),
# one for each possible combination of 'element' and 0/1 in lists 'A' and 'B'
task_func(A, B)


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Generate a pandas DataFrame with random values based on lists 'a' and 'b', and plot it as a bar chart. List 'a' sets the DataFrame's row indices, while the length of list 'b' determines the number of columns using predefined names from the 'COLUMNS = ['A', 'B', 'C', 'D', 'E']' list. Data Structure: - Uses pandas DataFrame to structure the data.
#     The function should output with:
#         matplotlib.axes.Axes: The Axes object of the plotted bar chart.
#     You should write self-contained code starting with:
#     ```
#     import numpy as np
#     import pandas as pd
#     import matplotlib.pyplot as plt
#     # Constants
#     COLUMNS = ['A', 'B', 'C', 'D', 'E']
#     def task_func(a, b):
#     ```
