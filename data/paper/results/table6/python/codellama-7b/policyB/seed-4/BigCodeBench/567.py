
from datetime import timedelta
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
def task_func(data):
    # convert data to numeric and ignore any values that cannot be converted
    data = data.select_dtypes(include=[np.number]).dropna()

    # calculate histogram bins
    bins = np.arange(data.min(), data.max()+2) - 0.5

    # create histogram
    ax = data.hist(bins=bins, edgecolor='black', align='mid', normed=True)

    # customize plot
    ax.set_xlabel('Value')
    ax.set_ylabel('Frequency')
    ax.set_title('Histogram of Values')

    # return histogram Axes object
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
