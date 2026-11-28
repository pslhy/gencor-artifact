
from datetime import timedelta
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
# Constants
COLUMNS = ['Column1', 'Column2', 'Column3', 'Column4', 'Column5']
def task_func(rows):
    # Create a random integer DataFrame with values between 0 and 9
    df = pd.DataFrame(np.random.randint(0, 9, size=(rows, len(COLUMNS))), columns=COLUMNS)
    # Count the non-zero values in each column
    non_zero_counts = df.count(axis=0)
    # Visualize the non-zero counts using a bar plot
    fig, ax = plt.subplots()
    non_zero_counts.plot.bar(ax=ax)
    # Set the plot title and labels
    ax.set_title("Non-zero values per column")
    ax.set_xlabel(" Column")
    ax.set_ylabel("Count")
    # Return the DataFrame and the Axes object
    return df, ax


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
