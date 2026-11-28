import runpy

from datetime import timedelta
import subprocess
import time
import threading
def task_func(file_list):
    # Start a thread to run each file in the list
    threads = []
    for file in file_list:
        t = threading.Thread(target=runpy.run_path, args=(file,))
        threads.append(t)
        t.start()
    # Wait for all threads to finish
    for t in threads:
        t.join()
    # Get the exit codes of the subprocesses
    exit_codes = []
    for t in threads:
        exit_codes.append(t.exitcode)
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
