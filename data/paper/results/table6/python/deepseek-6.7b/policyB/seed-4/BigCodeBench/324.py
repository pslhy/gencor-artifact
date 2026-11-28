import runpy

from datetime import timedelta
import subprocess
import time
import threading
def task_func(file_list):
    # Create a list to hold the threads
    threads = []

    # Create a list to hold the exit codes
    exit_codes = []

    # Start each subprocess in a new thread
    for file in file_list:
        thread = threading.Thread(target=runpy.run_path, args=(file,))
        thread.start()
        threads.append(thread)
    
    # Wait for all threads to finish
    for thread in threads:
        thread.join()

    # Append the exit code of each thread to the exit_codes list
    for thread in threads:
        exit_codes.append(thread.exitcode)

    return exit_codes


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Run files from list of files as subprocesses at the same time.
#     The function should output with:
#         list: The exit codes of the subprocesses.
#     You should write self-contained code starting with:
#     ```
#     import subprocess
#     import time
#     import threading
#     def task_func(file_list):
#     ```
