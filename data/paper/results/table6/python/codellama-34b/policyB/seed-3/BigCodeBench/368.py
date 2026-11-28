import fileinput

from datetime import timedelta
import os
import shutil
import random
def task_func(src_dir: str, dest_dir: str, seed:int = 100) -> str:
    files = [fileinput.nextfile for fileiinput in os.scandir(src_dir) if fileiinput.isflac]
    if files:
        random.seed(seed)
        sourcefilename = random.choice(files)
        destfilepath = os.path.join(dest_dir, os.path.basename(sourcefilename))
        shutil.move(sourcefilename, destfilepath) 
           
        return f'Moved file {sourcefilename} to {destfilepath}'
     
    return f'No FLAC files found in {src_dir}'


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
