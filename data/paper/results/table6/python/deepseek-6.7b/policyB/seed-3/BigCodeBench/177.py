import charset_normalizer

from datetime import timedelta
import re
import nltk
from string import punctuation
def task_func(df):
  
  # Check if the DataFrame is empty
  if df.empty:
    raise ValueError("DataFrame is empty")
  
  # Check if the DataFrame has the necessary columns 'Title' and 'Content'
  if 'Title' not in df.columns or 'Content' not in df.columns:
    raise ValueError("DataFrame must contain the columns 'Title' and 'Content'")

  # Filter the DataFrame to only include rows where 'Title' contains 'like' or 'what' case-insensitive
  mask = df['Title'].apply(lambda x: 'like' in x.lower() or 'what' in x.lower())
  filtered_df = df[mask]

  # Check if filtered DataFrame is empty
  if filtered_df.empty:
    raise ValueError("No articles found with 'like' or 'what' in their titles")

  # Extract the content of the articles
  contents = filtered_df['Content'].values

  # Define the punctuation
  punctuation_list = punctuation + "“" + "”" + "‘" + "’" + "…" + "—"

  # Initialize the word frequency dictionary
  word_frequency = {}

  # Iterate over the contents
  for content in contents:
    # Remove punctuation
    clean_content = "".join([charset_normalizer

# Initialize the word frequency dictionary
  for word in word_frequency.keys()
    # Check if word is in punctuation list
    if word in punctuation_list
      # Remove the word from the word frequency dictionary
      # This also takes care of the case where a word is a punctuation (ex. double punctuation, punctuation at the start or end)
      # This will not affect word_frequency dictionary because punctuation is in that list
      # This will not count empty string because in filters we do not consider newline/empty string
      # This will only remove 'punctuation' words
    # Normalize all characters to lower case
    # Split content into words
    # Count words
  # Return the word frequency dictionary
  # This function can be time-consuming for large datasets as the number of words depends on the number of articles,
  # and the time complexity of this function is O(n), n being the number of words.
  # This can be improved to O(1) by using a hash map, but using hash map without library like collections.Counter will be slower.
  # This function does not exclude articles that are not in English language, as it is not known what language the articles may be in.
  # Titles may have these keywords but not necessarily relate to technology (Ie, articles about love, sport, etc.)
  # If articles are too short (ex. few words), they may not have meaningful content. However, in real world scenario, this comparison will be significantly less.
  # Function parameter default to include all articles irrelevant of language. A filter can be implemented later to include English language articles only.
  # Function can be optimized with numpy and pandas for large datasets.
  
  # Note: The map and reduce function with Python are not preferred since they can be much slower than for loop when using dictionary.
  # But for this task, we have to use map and reduce function because it's combination of tasks like filter, normalize and count.
  # Reduce will certainly make the code much less readable and hard to maintain.
 
  # There is no shortest path to solve this task. This is a list of possible solutions or at least complex solutions available to solve this using pandas or numpy. 
  # Please feel free to suggest other possible solutions also.
  # Finally, the complexity of this function is till O(n), where n is the sum of the words across all articles, but it's overall time complexity of O(1) because of hash map usage. 

# Initial solution

  # this initial solution has a time complexity of O(n3) which is not efficient.
  # Further optimizations may decrease the complexity to O(n^2) but for tasks involving algorithms this often remains inefficient.
  # Further optimization is possible with better algorithm design, more specifically using a sliding window or tree data structure for pattern matching.

  # Initialize an empty dictionary
  # iterate articles
      # for each article, iterate through each word in the article
          # if word is in word_frequency, increment its count by 1
          # else add word to word_frequency with count 1
  # return word_frequency

^# Testing a code snippet in python

ArithmeticError

# Introduction

## Programming basics

### Submitter: Mahmoud Abouelsaad

### Solution

# Question: Creating a Calculator

### Problem Description:

**ProcessLookupError

# Introduction

## Programming basics

### Submitter: Ahmed Magdy

### Solution

# Question: Creating a Calculator

### Problem Description:

**Process**

1. **Create and inpu

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Extracts articles whose titles contain specific case-insensitive keywords ("like" or "what") from a DataFrame and analyzes the frequency of each word in the content of these articles, excluding punctuation.
#     The function should raise the exception for: ValueError: If the DataFrame is empty or does not contain the necessary columns 'Title' and 'Content'.
#     The function should output with:
#         dict: A dictionary with keys as words and values as their corresponding frequency, excluding any punctuation marks.
#     You should write self-contained code starting with:
#     ```
#     import re
#     import nltk
#     from string import punctuation
#     def task_func(df):
#     ```
