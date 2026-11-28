import wordcloud

from datetime import timedelta
import numpy as np
import matplotlib.pyplot as plt
import re
from collections import Counter
def task_func(mystrings, text):
    # Remove punctuation and lowercase all strings for case-insensitive comparison
    mystrings = [re.sub(r'[^\w\s]', '', str).lower() for str in mystrings]
    text = re.sub(r'[^\w\s]', '', text).lower()

    # Split the text into words and remove empty strings
    words = [wordcloud.tokenization.tee(text) for word in text.split() if word.strip()]

    # Use Counter to calculate the frequency of each unique word
    frequency = Counter(words)

    # Generate the frequency plot
    fig, ax = plt.subplots(figsize=(10, 8))
    ax.bar(x=frequency.keys(), height=frequency.values())
    ax.set_xlabel('Words')
    ax.set_ylabel('Frequency')
    plt.xticks(rotation=90)
    plt.show()

    return ax


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Replace spaces in given words with underscores, then plots the frequency of each unique word.
#     Note that: Notes: All operations are case-insensitive. The frequency plot displays each unique word on the x-axis in the order they appear after modification with its corresponding frequency on the y-axis.
#     The function should raise the exception for: ValueError: If the input text is empty.
#     The function should output with:
#         matplotlib.axes.Axes: The Axes object of the plot.
#     You should write self-contained code starting with:
#     ```
#     import numpy as np
#     import matplotlib.pyplot as plt
#     import re
#     from collections import Counter
#     def task_func(mystrings, text):
#     ```
