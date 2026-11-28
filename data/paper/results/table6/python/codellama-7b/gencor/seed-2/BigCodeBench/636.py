
from datetime import timedelta
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
# Constants
COLUMNS = ['Column1', 'Column2', 'Column3', 'Column4', 'Column5']
def task_func(rows):
    # Generate random integer values between 0 and 9 for each column
    data = np.random.randint(0, 10, size=(rows, len(COLUMNS)))
    # Create a DataFrame with randomly generated data
    df = pd.DataFrame(data=data, columns=COLUMNS)
    # Compute the non-zero values in each column
    counts = df.count()[df.count() > 0]
    # Visualize the information using a bar plot
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.bar(counts.index, counts.values)
    ax.set_xlabel('Column')
    ax.set_ylabel('Non-zero values')
    ax.set_title('Column Non-zero Value Distribution')
    return df, ax
# Test the function with 5 rows
df, ax = task_func(5)
# Display the DataFrame and plot
print(df)
ax.figure.show()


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
