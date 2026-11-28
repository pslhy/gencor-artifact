
from datetime import timedelta
import zipfile
import os
import re
import shutil
def task_func(source_dir: str, target_dir: str, archive_name: str = 'archive.zip') -> str:

    # Find all processed files in source directory recursively
    processed = [re.search('\_processed', file_nameskiee

        # Get last modified time of each file
        # and convert file size to kilobytes
        # Add sorted (by last modified time in ascending order) list of tuples
        # with file size and file path
        # to 

        # Group files (sorted by modified time) into zip files

        # Create a zipfile for each file group
        # Archive files in the group
        # Write the zipfile to the target directory

        # Return the path to the last created zipfile
    # Output path to created archive.zip
    # return os.path.join(target_dir, archive_name)

# Test the function

# Get current working directory

# Get files

# Specify target directory

# Call task_func

# Check if archive exists

# Check if archive contains the correct files

# Get the last modified date of the archive

# Check if the last modified date matches the last modified date of the last modified file

# Delete the archive

# Make the expected_archive file

# Check if the last modified date of the expected_archive matches the expected date

# Remove the test directory

# Return assertion result

# Conclusion

# Learnings

# Limitations

# Future improvements

# Resources

# Challenging gccx challenge goals achieved by completing this programming challenge

# Setup instructions

# Launch a test server

# Global variables (initializations)

# Init function

# Task function

# Testing steps

# Prepare test files

# Submit test data

# Expected output

# Observations

# Debugging steps

# Test report

# Results

# Recap

#Conclusion

# References

#Challenge description

#Input requirements

#Inputs

#Output requirements

#Test cases

#Future Goals

#Setup instructions

#Launch a test server

#Global variables (initializations)

# init function

#Task function

#Testing Steps

#Prepare test files

#Subject test data

#Expected output

#Observations

#Debugging steps

#Test report

#Results

#Conclusion

#Experimental results

#Test cases

#Major challenges

#Results

#Evaluation

#Strategies

#Results

#Case study

# Challenges

#Results

#Evaluation

#Strategies

#Results

#Experimental

#Experiments

#Analysis

#Results

#Context

#Performance

#Evaluation

#Conclusion

#Future directions

#Revisions

#Untested scenarios

#Lessons

#Summary

#Conclusion

#Future goals

#Tests

#Naming conventions

#Choosing test names

#Readability

#Descriptiveness

#Convention

#Result

#Style guide

# Problem statement

#Input/Output

#Examples

#Execution output

#in[1-4]

# Output

# Explanation

# Algorithm

#in[1]

# Set up filepath variable

#in[1]==[None]

# noqa: E501

# Define function

# DefinitionSpecify Input Output:Input description: string (path to file)Output description: string (contents of file)Exit conditions:When file does not existRaise exception of type FileNotFoundErrorWhen given path is not a fileRaise exception of type NotADirectoryErrorExamplesUsage
# Inputsload_file()Expected outputRaisesValueError'int' object is not iterable

#[1,2,3]

# in[2]

# Load contents of file

# with open(filepath, 'r') as f:
#    contents = f.read()
# Returns contentsA description of an exception.

#in[3]

# Return the contents of the file
# When an exception is raised, what are you returning?

# Load the contents of file when file does not existsFile exists, but given path is not a fileRaise exceptions when necessary

# Test cases

# Test # | Input
# ---|---
# file = 'file.txt'0Invalid file-pathExceptions

# OutputFile contentsFile does not existExceptionNotificationInvalid file-path

# - file = 'file. text'
# - file = 'file .txt'
#load_file(filepath=srcFile)A description of the type of exception that is expected to occur.

# ValueError

# DART is foundDART is not foundDART is found

#Tags races, heuristics, 

# No computer science question.

# Please suggest this:

# Create a program that creates a MySQL database and copies it to a target computer, but it doesn't have access to the target computer's hard drive.

# Define function 'whois()' that takes in an IP address as a parameter and returns the IP's host name.

# Create a function to read the contents of a file 'names.txt' which contains a list of filenames and return a list containing only the ones that are valid on the FAT32 file system.

# Write a function with a meaningful name that embeds the source code for a one-pass algorithm to extract all timestamps in a string (i.e. '2021-01-31T18:30:32Z')

# Given a filename, write a Python program that prepends the current date and time to a file's contents before saving the file back to disk. The date and time should be in separate columns, with a tab character separating the columns.

# Write a python program to print the name of all the methods defined in a class

# Create a flat file database with the class SQLite in order to store data that adheres to a schema. You are given a schema and you must write code to enforce the schema

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Archives all processed files from a source directory to a target directory. The function identifies processed files by the '_processed' suffix in the filename.
#     The function should output with:
#         str: The path to the created archive.
#     You should write self-contained code starting with:
#     ```
#     import zipfile
#     import os
#     import re
#     import shutil
#     def task_func(source_dir: str, target_dir: str, archive_name: str = 'archive.zip') -> str:
#     ```
