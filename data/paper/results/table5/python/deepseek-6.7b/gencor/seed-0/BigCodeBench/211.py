
from datetime import timedelta
import requests
import os
import zipfile
def task_func(url, destination_directory, headers=None):
    # download file
    response = requests.get(url, headers=headers, stream=True)
    
    # write to a zip file
    zip_path = os.path.join(destination_directory, 'file.zip')
    with open(zip_path, 'wb') as f:
        f.write(response.content)
    
    # unzip files
    with zipfile.ZipFile(zip_path, 'r') as zip_ref:
        zip_ref.extractall(destination_directory)
    
    # get list of extracted files
    extracted_files = zip_ref.namelist()
    
    # remove the zip file
    os.remove(zip_path)
    
    return extracted_files


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Download and keep a zip file from a URL, extract its contents to the specified directory, and return the list of extracted files.
#     The function should output with:
#         list: A list of filenames of the extracted files.
#     You should write self-contained code starting with:
#     ```
#     import requests
#     import os
#     import zipfile
#     def task_func(url, destination_directory, headers=None):
#     ```
