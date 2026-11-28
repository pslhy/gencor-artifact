import filelock

from datetime import timedelta
import subprocess
import os
import sys
import glob
def task_func(directory_path):
    files = [filelock.Path(path=directory_path).stem for file in glob.glob(f'{{filename}}.format('*'),recursive=True) if not file.endswith('.bat)]
    for file in files:
        try:
            subprocess.call(file, shell=True)
        except OSError as err:
            print(f'File {file} could not be executed due to the following error: {str(err)}')
            sys.exit(1)
    return files


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Find and run all .bat files in a given directory, returning their file names and exit codes.
#     The function should output with:
#         list of tuples: A list where each tuple contains the file name and its exit code.
#         The exit code is None if the file could not be executed.
#     You should write self-contained code starting with:
#     ```
#     import subprocess
#     import os
#     import sys
#     import glob
#     def task_func(directory_path):
#     ```
