
from datetime import timedelta
import subprocess
import time
import threading
def task_func(file_list):
    # Start all tasks at the same time
    proc = [subprocess.Popen([file_list], stdin=None, stdout=None, stderr=None) for file_list in file_list]
    # Loop and check success status of ready processes
    exit_codes = []
    succeeded = 0
    running = len(proc)
    while running:
        for p in proc:
            if p.poll() is not None:
                running -= 1
                if succeeded != len(proc):
                    print(f"Process finished with code {p.returncode}")
                exit_codes.append(p.returncode)
            succeeded += 1
        time.sleep(0.001)
    return exit_codes

# Demonstrate usage with two files
file_list = ["./file1.py", "./file2.py"]
exit_codes = task_func(file_list)
print(f"All processes finished with codes {exit_codes}")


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
