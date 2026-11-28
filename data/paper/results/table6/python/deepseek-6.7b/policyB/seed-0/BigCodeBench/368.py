
from datetime import timedelta
import os
import shutil
import random
def task_func(src_dir: str, dest_dir: str, seed:int = 100) -> str:
    # Seed the random number generator
    random.seed(seed)
    try:
        # Get a list of files in the source directory
        files = os.listdir(src_dir)
        # Filter out directories
        files = [f'{src_dir}/{file}' for file in files if os.path.isfile(f'{src_dir}/{file}')]

        if files:
            # Select a random file
            file_path = random.choice(files)
            file_name = os.path.basename(file_path)

            # Construct the destination file path
            dest_path = f'{dest_dir}/{file_name}'

            # Move the file
            shutil.move(file_path, dest_path)

            return file_name
        else:
            return 'The source directory is empty.'
    except Exception as e:
        return str(e)


src_dir = './source'
dest_dir = './destination'
print(task_func(src_dir, dest_dir))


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
