
from datetime import timedelta
import re
import os
import zipfile
def task_func(directory, pattern=r'^(.*?)-\d+\.zip$'):
    directories = []
    for file_name in os.listdir(directory):
        match = re.match(pattern, file_name)
        if match:
            prefix = match.group(1)
            if not os.path.exists(os.path.join(directory, prefix)):
                os.mkdir(os.path.join(directory, prefix))
            with zipfile.ZipFile(os.path.join(directory, file_name), 'r') as zip_ref:
                zip_ref.extractall(os.path.join(directory, prefix))
            directories.append(os.path.join(directory, prefix))
            os.rename(os.path.join(directory, file_name), os.path.join(directory, "archived", file_name))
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
