
from datetime import timedelta
import os
import shutil
import random
def task_func(src_dir: str, dest_dir: str, seed:int = 100) -> str:
    # Set the random seed for reproducibility
    random.seed(seed)

    # List all files in the source directory
    files = [f"{filename}.{file_extension}" for filename, file_extension in os.walk(src_dir)]

    # Choose a random file and get its name
    random_file = random.choice(files)
    file_name = os.path.basename(random_file)

    # Move the file to the destination directory
    shutil.move(random_file, dest_dir)
    
    return file_name


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Moves a random file from the source directory to the specified destination directory.
#     The function should output with:
#         str: The name of the file moved. Format: 'filename.extension' (e.g., 'file1.txt').
#     You should write self-contained code starting with:
#     ```
#     import os
#     import shutil
#     import random
#     def task_func(src_dir: str, dest_dir: str, seed:int = 100) -> str:
#     ```
