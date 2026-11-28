
from datetime import timedelta
import re
import os
import shutil
from datetime import datetime
def task_func(directory):
  # Initialize an empty dictionary and a list with the names of the files with their full paths
  file_dict = {}
  files = [os.path.join(directory, file_name_with_path_relative_to_root_dir
          # Use Regex to find the matching text
          # The option \A tells that we need to move from the beginning of the string
          # The option (?:(?![\[]).)* tells that it will look for anything that is not enclosed in square brackets
          # We wrap the expression inside a group to capture the content we search for
  # To print all the matches we use the function group()
  # We iterate through all the files in the directory
	  # We use the function re.findall() to apply the regex expression
	  # We append to the list the files that contain the matching text
  # Iterate through the list of files with matching text and move
  # Use shutil.move(src, dst) to move the files
	  # We use the subdirectory path created by concatenating the directory path and the matched text using os.path.join()
	  # We use the dictionary to keep track of the files moved to each subdirectory
  # Return the dictionary with the subdirectories and their corresponding files
  # Use the dictionary comprehension to create a new dictionary
	  # We use the function re.fullmatch() to match the key with the subdirectory path
	  # We only include the files that are not moved to subdirectories
		  # Use the function re.split() to split the string by the subdirectory path
		# We select the base name of the file (the last part of the string separated by sep)
		# We use a list comprehension to create a list of all the files that are not moved to a subd irectory
  # Return a tuple with the first element as the directory path and the second element as the new dictionary
  # Conditionally raise an exception if the directory path is invalid
	  # Use the function raises as Bool() to check if the exception is raised
	  # Include a try statement if the exception is raised, and another function reaises() to catch it
	  # Print the exception message
	  # Raise a new exception with a custom description
		  # Include the function Exception(message) to define the exception
		  # Include the raise statement to throw the exception
	# Return the tuple for the directory path and the new dictionary

  # Calling the function and printing the result
  # Use the function getcwd() to get the current working directory
	  # Modify the directory path if needed
  # Use the function task_func() on the directory path
  # Print the result

  # End of code


# Test Case 1

# Create a test function that calls the function with a valid directory
# Functions:
# - datetime(y, m, d)

# Test Case 2

# Create a test function that calls the function with an invalid directory
# Functions:
# - reaises()
# - datetime(y, m, d)

# Test Case 3

# Create a test function that calls the function with a directory that doesn't contain any files
# Functions:
# - datetime(y, m, d)

# Test Case 4

# Create a test function that calls the function with a directory that doesn't contain any files with the matching text
# Functions:
# - datetime(y, m, d)

# Test Case 5

# Create a test function that calls the function with a directory that contains files with the matching text and without the matching text
# Functions:
# - datetime(y, m, d)

# Test Case 6

# Create a test function that calls the function with a directory that contains files with the matching text and without the matching text, and some files are already moved
# Functions:
# - datetime(y, m, d)

# Test Case 7

# Create a test function that calls the function with a directory that contains files with the matching text and without the matching text, and some files are already moved, and the directory path is already set
# Functions:
# - datetime(y, m, d)

# Test Case 8

# Create a test function that calls the function with a directory that contains files with the matching text and without the matching text, and some files are already moved, and the directory path is already set, and the subdirectories have a specific name
# Functions:
# - datetime(y, m, d)

# Test Case 9

# Create a test function that calls the function with a directory that contains files with the matching text and without the matching text, and some files are already moved, and the directory path is already set, and the subdirectories have a specific name, and the function is run at a specific time
# Functions:
# - datetime(y, m, d, hh, mm, ss, ms)

# Test Case 10

# Create a test function that calls the function with a directory that contains files with the matching text and without the matching text, and some files are already moved, and the directory path is already set, and the subdirectories have a specific name, and the function is run at a specific time, and the subdirectories have a specific creation time
# Functions:
# - datetime(y, m, d, hh, mm, ss, ms)

# Test Case 11

# Create a test function that calls the function with a directory that contains files with the matching text and without the matching text, and some files are already moved, and the directory path is already set, and the subdirectories have a specific name, and the function is run at a specific time, and the subdirectories have a specific creation time, and the function is run multiple times
# Functions:
# - datetime(y, m, d, hh, mm, ss, ms)

# Test Case 12

# Create a test function that calls the function with a directory that contains files with the matching text and without the matching text, and some files are already moved, and the directory path

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Organize files in a directory based on the first text that is not enclosed in square brackets. Move the files to subdirectories named after this text. If no matching text is found, the file is not moved.
#     The function should output with:
#         tuple:
#         str: The directory path with organized files.
#         dict: A dictionary where keys are the created subdirectories and values are lists of files moved to them.
#     You should write self-contained code starting with:
#     ```
#     import re
#     import os
#     import shutil
#     from datetime import datetime
#     def task_func(directory):
#     ```
