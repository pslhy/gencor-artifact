
from datetime import timedelta
import os
from pathlib import Path
import shutil
def task_func(kwargs, target_dir="non_none_files"):
    # Get paths
    paths = [Path(filepath_dict_path 
    # Get list of existing files
    # exclude_patterns (
     #   Path(file_path).name for file_path in filepath_dict_path
      #      if Path(file_path).exists()
    # if file exists and has content (>1 byte), copy to target dir
    # skip if target file exists and is newer or equal size
    # return a list of copied files
    # Filter dirs from `
    # scan_folders`
    # Add scan folders
    # search_path = kwargs["data_folder_path"]
    # folder_dict = scan_folders(search_path)
    # Filter files from `
    # scan_files`
    # Add scan files
    # file_dict = scan_files(search_path)
    # Create full file path from dict values
    # Create a list of paths
    # Create a list of full folder paths
    # Create a set of all file paths
    # Iterate through files
    # Check if file not in file_dict
    # Check if file size > 1 byte
    # Exclude if file in exclude_patterns
    # Copy file to target directory
    # Append to `
    # copied_files` list
    # Return list of copied files
    # Return list of copied files


# Get list of existing files
# exclude_patterns = [] # List of glob patterns to exclude
# copied_files = [] # List of full file paths that were copied
# kwargs = {} # All the task kwargs
# target_dir = "non_none_files" # Target directory for copied files
# target_directory = os.path.join(kwargs["data_folder_path"], target_dir) # Full path to target directory
# os.makedirs(target_directory, exist_ok=True) # Create target directory
# for file_dir in file_dict.values():
#     # Iterate through file directories
#     for file_name in os.listdir(file_dir):
#         # Get full path to file
#         file_path = os.path.join(file_dir, file_name)
#         # Check if file not in exclude_patterns
#         if file_path in exclude_patterns:
#             continue
#         # Check if file exists and has content
#         if os.path.exists(file_path) and os.path.getsize(file_path) > 1:
#             # Copy file to target directory
#             shutil.copy2(file_path, target_directory)
#             # Append to `
#             # copied_files` list
#             copied_files.append(Path(file_path).absolute())
# return copied_files # Return list of copied files


# Filter dirs from `filepath_dict`
# |dict|
# def filter_dirs(dict_|):
#     dirs_set = set(dict_.values())
#     return {dir_name: dir_path for dir_name, dir_path in dict_.items() if dir_path in dirs_set}


# Filter files from `filepath_dict`
# |dict|
# def filter_files(dict_|):
#     files_set = set(dict_.values())
#     return {file_name: file_path for file_name, file_path in dict_.items() if file_path in files_set}


# Get file names and full paths from dictionary
# |dict|
# def get_file_names_and_paths(dict_|):
#     all_keys = set()
#     file_names_and_paths = defaultdict(list)
#     for value in dict_.values():
#         if value not in all_keys:
#             all_keys.add(value)
#         file_names_and_paths[value].append(value)
#     return file_names_and_paths


# Get files in folder
# |folder|
# def get_files_in_folder(folder):
#     files = []
#     for root, dirs, filenames in os.walk(folder):
#         for filename in filenames:
#             files.append(os.path.join(root, filename))
#     return files


# Get files in folders
# |folders|
# def get_files_in_folders(folders):
#     files = []
#     for folder in folders:
#         for root, dirs, filenames in os.walk(folder):
#             for filename in filenames:
#                 files.append(os.path.join(root, filename))
#     return files


# Check if file is excluded
# |file|
# def is_file_excluded(file):
#     return False


# Check if folder is hidden
# |dir|
# def is_hidden(dir):
#     return False


# Check if file is in exclude_patterns
# |file|
# def is_in_exclude_patterns(file):
#     return False


# Check if file is in filtered_files
# |file|
# def is_in_filtered_files(file):
#     return False


# Check if file is in files
# |file|
# def is_in_files(file):
#     return False


# Scan folders
# |search_path|
# def scan_folders(search_path):
#     all_folders = set()
#     for dirName, subdirList, fileList in os.walk(search_path):
#         for file_name in fileList:
#             file_path = os.path.join(dirName, file_name)
#             if is_hidden(file_path):
#                 continue
#             all_folders.add(dirName)
#     return all_folders


# Scan files
# |search_path|
# def scan_files(search_path):
#     all_files = set()
#     for dirName, subdirList, fileList in os.walk(search_path):
#         for file_name in fileList:
#             file_path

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
