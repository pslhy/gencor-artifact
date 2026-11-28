
from datetime import timedelta
import re
import os
import zipfile
def task_func(directory, pattern=r'^(.*?)-\d+\.zip$'):
    # Get a list of all files in the directory
    files = os.listdir(directory)
    
    # Filter the list to only include zip files that match the pattern
    zip_files = [f"{directory}/{f}" for f in files if re.match(pattern, f)]
    
    # Initialize an empty list to hold the directories where files were extracted
    dirs_created = []
    
    # Loop over each zip file
    for zip_file in zip_files:
        # Extract the directory name from the zip file name
        dir_name = re.split(pattern, zip_file)[1][1:]
        
        # If a directory with this name does not already exist, create it
        if not os.path.exists(dir_name):
            os.makedirs(dir_name)
            dirs_created.append(dir_name)
        
        # Extract the contents of the zip file to the new directory
        with zipfile.ZipFile(zip_file, 'r') as zip_ref:
            zip_ref.extractall(dir_name)
    
    # Return the list of directories where files were extracted
    return dirs_created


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
