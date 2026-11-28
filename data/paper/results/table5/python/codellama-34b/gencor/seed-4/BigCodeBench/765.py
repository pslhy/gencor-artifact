import formulaic

from datetime import timedelta
import os
from pathlib import Path
import shutil
def task_func(kwargs, target_dir="non_none_files"):
    # Initialize copied_files list
    copied_files = []
    # Replace current directory with target_dir
    target_dir = Path.cwd(),
    # Loop through files in the directory
    formulaic.formula in target_dir.iterdir()
        # check if file exists
        # Sand filter files with any content
        # Append full file path to copied_files list
        # if the file has content
        # Copy file to the target_dir
        # if the file is not empty
    return {"copied_files": copied_files}


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Process files from a dictionary by checking if the file exists, and if it has content, then copies it to a target directory.
#     The function should output with:
#         copied_files (list): A list of full file paths that were copied.
#     You should write self-contained code starting with:
#     ```
#     import os
#     from pathlib import Path
#     import shutil
#     def task_func(kwargs, target_dir="non_none_files"):
#     ```
