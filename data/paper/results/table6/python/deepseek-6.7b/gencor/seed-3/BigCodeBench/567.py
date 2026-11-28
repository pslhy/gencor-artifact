
from datetime import timedelta
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
def task_func(data):
    # convert the string into pandas series of numbers
    data = pd.Series(map(float, data.split(",")))

    # calculate bins
    bins = np.arange(data.min(), data.max()+2) - 0.5

    # create histogram
    fig, ax = plt.subplots(figsize=(10, 6))
    ax.hist(data, bins=bins, color='skyblue', alpha=0.7)

    # set labels and title
    ax.set_xlabel("Value")
    ax.set_ylabel("Frequency")
    ax.set_title("Histogram of Values")

    plt.show()

    return ax


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     This function draws a histogram to visualize the frequency distribution of numeric values provided in a string format, with 'Value' on the x-axis, 'Frequency' on the y-axis and 'Histogram of Values' as the title.
#     Note that: Notes: The histogram uses bins calculated as `np.arange(data.min(), data.max()+2) - 0.5`.
#     The function should output with:
#         ax (matplotlib.axes._axes.Axes): The Axes object of the created histogram.
#     You should write self-contained code starting with:
#     ```
#     import pandas as pd
#     import numpy as np
#     import matplotlib.pyplot as plt
#     def task_func(data):
#     ```
