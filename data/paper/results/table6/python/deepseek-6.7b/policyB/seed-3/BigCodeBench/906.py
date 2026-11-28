import fileinput

from datetime import timedelta
import zipfile
import os
import re
import shutil
def task_func(source_dir: str, target_dir: str, archive_name: str = 'archive.zip') -> str:
    # List of processed files.
    processed_files = os.listdir(source_dir)
    processed_files = [fileinput
                       for fileinput in processed_files
                       if '_processed' in fileinput]

    # Create archive directory if it doesn't exist.
    if not os.path.exists(target_dir):
        os.makedirs(target_dir)

    # Create parent archive directory.
    archive_dir = os.path.join(target_dir, archive_name)
    if not os.path.exists(archive_dir):
        os.makedirs(archive_dir)

    # Move processed files to archive directory.
    for filen in processed_files:
        shutil.move(os.path.join(source_dir, filen), os.path.join(archive_dir, filen))

    # Create archive.
    with zipfile.ZipFile(os.path.join(target_dir, archive_name), 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(archive_dir):
            for file in files:
                zipf.write(os.path.join(root, file),
                           os.path.relpath(os.path.join(root, file),
                           os.path.join(target_dir, '')))
                
    return os.path.join(target_dir, archive_name)

source_dir = "/path/to/your/source/directory/"
target_dir = "/path/to/your/target/directory/"
print("The path to created archive is: ", task_func(source_dir, target_dir))


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Archives all processed files from a source directory to a target directory. The function identifies processed files by the '_processed' suffix in the filename.
#     The function should output with:
#         str: The path to the created archive.
#     You should write self-contained code starting with:
#     ```
#     import zipfile
#     import os
#     import re
#     import shutil
#     def task_func(source_dir: str, target_dir: str, archive_name: str = 'archive.zip') -> str:
#     ```
