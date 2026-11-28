
from datetime import timedelta
import subprocess
import time
import threading
def task_func(file_list):
    results = []
    threads = []

    def execute_file(file):
        result = subprocess.run(file, shell=True, capture_output=True, text=True)
        results.append(result.returncode)

    for file in reversed(range(len(threading.active_count()), len(threading.active_count()) + len(thread_list)) + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1 * [len(threading.active_count()) + len(thread_list)] * threading.active_count() + 1
        for i in range(100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000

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
