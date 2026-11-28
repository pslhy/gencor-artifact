
from datetime import timedelta
import subprocess
import os
import sys
import glob
def task_func(directory_path):
    file_list = [f"{directory_path}/{file_name}" for file_name in os.listdir(directory_path) if file_name.endswith(".bat")]
    
    for file_name in file_list:
        try:
            exit_code = subprocess.call([file_name])
            yield (file_name, exit_code)
        except Exception:
            yield (file_name, None)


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
