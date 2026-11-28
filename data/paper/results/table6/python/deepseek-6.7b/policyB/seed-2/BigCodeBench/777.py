
from datetime import timedelta
import re
import os
import zipfile
def task_func(directory, pattern=r'^(.*?)-\d+\.zip$'):
    # List all zip files in the directory with names that match the pattern
    zip_files = [f'{directory}/{f}' for f in os.listdir(directory) if os.path.isfile(f'{directory}/{f}') and re.match(pattern, f)]
    directories = []
    # Loop through all zip files
    for zip_file in zip_files:
        # Split the filename on the basename assuming the last '-' separates the name before the number part
        split_file = re.split(r'-\d+\.zip$', zip_file)
        if len(split_file) > 1 and os.path.isfile(zip_file):
            # Get the prefix before the '-'
            prefix = split_file[0]
            # Extract the number at the end of the filename
            num = int(re.search(r'-\d+$', os.path.split(zip_file)[1]).group(0)[1:])
            # Create a new directory with this name
            new_dir = f'{prefix}-{num}'
            if not os.path.isdir(new_dir):
                os.mkdir(new_dir)
                directories.append(new_dir)
            # Unzip the file in the new directory
            with zipfile.ZipFile(zip_file, 'r') as zip_ref:
                zip_ref.extractall(new_dir)
            # Remove the zip file after unzipping
            os.remove(zip_file)
    return directories


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Unzip all zip files in a directory whose name matches a certain pattern by splitting the filename the last time "-" occurs and using the prefix part of the filename as the directory to extract.
#     The function should output with:
#         list: A list of directories where the files were extracted.
#     You should write self-contained code starting with:
#     ```
#     import re
#     import os
#     import zipfile
#     def task_func(directory, pattern=r'^(.*?)-\d+\.zip$'):
#     ```
