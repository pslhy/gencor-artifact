
from datetime import timedelta
import re
import os
import shutil
from datetime import datetime
def task_func(directory):

    # Find all files in the input directory
    files = os.listdir(directory)

    # Create a dictionary to store the files that are moved
    moved_files = {}

    # Iterate over the files
    for file in files:
        # Extract the text from the file name
        file_name = os.path.basename(file)
        text = re.search(r'(?<!\[)\w+', file_name)

        # If the text is found and it is not enclosed in brackets, move the file
        if text and text.group() not in moved_files:
            moved_file = os.path.join(os.path.dirname(directory), text.group())
            moved_files[moved_files] = []
            shutil.move(os.path.join(directory, file), moved_file

    # Return the list of moved files and the directory path
    # with sorted subdirectories
    # moved_files = sort_subdirectories(moved_files)
    # return (os.path.join(directory, *moved_files), moved_files)
    # def sort_subdirectories(subdirectories):
    #     return {
    #         key: sorted(value)
    #         for key, value in subdirectories.items()
    #     }

    # moved_files = move_files(directory, moved_files)
    # breakpoint()
    # os.walk(start)

    # return (os.path.join(directory, *moves_files), moves_files)

    # def move_file():
    #   dir_path = os.path.join(directory, file_name)
    #   for folder in folders:
    #       if file_name.startswith(folder):
    #           return os.path.join(directory, file_name.split(folder)[-1])

    # status = shutil.move(os.path.join(directory,), move_file_to)
    # if status:
    #    print (f"Successfully moved {move_file_from} to {move_file_to}")
    # else:
    #    print(f"Failed to moved {move_file_from} to {move_file_to}")


    # def main():
    #  try:
    #     directory = input(
    #         "Enter the directory: ")
    #     file_path = os.path.join(directory,
    #                               input("Enter the source file: "))
    #  except:
    #     raise Exception("Error getting input")

    #  # Iterate over the files in the directory
    #  for root, dirs, files in os.walk(directory):
    #      for file in files:
    #          file_name = os.path.join(root, file)
    #          move_file_from = file_name
    #          # Check if the file is a match
    #          if re.search(r'(\[.*?\](?!\[))', file_name):
    #              match = re.search(r'(?<!\[)(\w+?)(?=\])', file_name).group()
    #              # Check if the directory exists
    #              if os.path.exists(os.path.join(directory, match)):
    #                   # Move the file to the directory
    #                   move_file_to = os.path.join(
    #                       directory, match, file_name)
    #                   move_file()
    #              # Create new directory and move the file
    #              else:
    #                   os.makedirs(os.path.join(directory, match))
    #                   move_file_to = os.path.join(
    #                       directory, match, file_name)
    #                   move_file()

    #  # Return the list of moved files and the directory path
    #  return moved_files

    # if __name__ == "__main__":
    #      print(

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Organize files in a directory based on the first text that is not enclosed in square brackets. Move the files to subdirectories named after this text. If no matching text is found, the file is not moved.
#     The function should output with:
#         tuple:
#         str: The directory path with organized files.
#         dict: A dictionary where keys are the created subdirectories and values are lists of files moved to them.
#     You should write self-contained code starting with:
#     ```
#     import re
#     import os
#     import shutil
#     from datetime import datetime
#     def task_func(directory):
#     ```
