
from datetime import timedelta
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
# Constants
COLUMNS = ['Column1', 'Column2', 'Column3', 'Column4', 'Column5']
def task_func(rows):
    # Generating random integers for given number of rows
    df = pd.DataFrame(np.random.randint(0,10,size=(rows, len(COLUMNS))), columns=COLUMNS)
  
    # Count non-zero values in each column
    counts = df.ne(0).sum() # ne function is used for element-wise comparison of df elements with 0

    # Plotting a bar graph
    ax = counts.plot(kind='bar')

    return (df,ax)

# generate dataframe and plot
dataframe, axis = task_func(100)
plt.show()


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Create a Pandas DataFrame with random integer values between 0 and 9 for a given number of rows. Count the non-zero values in each column and visualize this information using a bar plot.
#     The function should output with:
#         tuple: A tuple containing the following elements:
#         DataFrame: The generated DataFrame with random integer values.
#         Axes: The matplotlib Axes object containing the bar plot.
#     You should write self-contained code starting with:
#     ```
#     import matplotlib.pyplot as plt
#     import numpy as np
#     import pandas as pd
#     # Constants
#     COLUMNS = ['Column1', 'Column2', 'Column3', 'Column4', 'Column5']
#     def task_func(rows):
#     ```
