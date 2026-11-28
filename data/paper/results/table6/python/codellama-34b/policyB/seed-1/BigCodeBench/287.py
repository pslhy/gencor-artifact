import wordcloud

from datetime import timedelta
from collections import Counter
import os
import json
def task_func(filename, directory):
    # Initialize Counter to track total number of words
    total_words = Counter()
    
    # Loop through files in given directory
    for file in os.listdir(directory):
        
        # Check for .txt extension
        if file.endswith('.txt'):
            
            # Open each file and read its content
            with open(file, 'r') as f:
                
                # Use Counter to count the number of words in the file
                temp_words = Counter([wordcloud.tokenization(wrdg=f.read())])
                
                # Add the word counts to the total
                total_words += temp_words
    
    # Export the total word count to a JSON file
    with open(filename, 'w') as f:
        json.dump(total_words, f)
            
    # Return the total number of words
    return len(total_words)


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
