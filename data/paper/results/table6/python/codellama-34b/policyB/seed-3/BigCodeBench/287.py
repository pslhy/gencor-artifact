
from datetime import timedelta
from collections import Counter
import os
import json
def task_func(filename, directory):
    files = [filename]
    for root, dirs, filenames in os.walk(directory):
        for file in filenames:
            if file.endswith('.txt'):
                files.append(os.path.join(root, file))

    word_counts = Counter()
    for file in files:
        with open(file, 'r') as f:
            words = f.read().split()
            word_counts.update(words)

    with open(filename, 'w') as f:
        json.dump(word_counts, f)

    return sum(word_counts.values())


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Count the number of words in .txt files within a specified directory, export the counts to a JSON file, and then return the total number of words.
#     The function should output with:
#         int: total number of words in .txt files
#     You should write self-contained code starting with:
#     ```
#     from collections import Counter
#     import os
#     import json
#     def task_func(filename, directory):
#     ```
