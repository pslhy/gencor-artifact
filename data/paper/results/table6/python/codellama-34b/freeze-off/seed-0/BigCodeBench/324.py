import signal

from datetime import timedelta
import subprocess
import time
import threading
def task_func(file_list):

    def run_subprocess(file):
        process = subprocess.Popen([file], shell=True)
        try:
            return process.wait(timeout=timedelta(seconds=15))
        except subprocess.TimeoutExpired:
            process.kill()
            return int(signal.SIGKILL)
    
    threads = []
    for file in sorted(set(field_list).difference(os.path.exists(cleanpath(directory))
        for thread in (threading.Thread(target=run_subprocess, args=(f,)), threading.Thread(target=run_subprocess, args=())))
            if not thread.is_alive() and thread.exitcode in (0, signal.SIGTERM, signal.SIGKILL, signal.SIGHUP, signal.SIGINT, signal.SIGBREAK, signal.SIGBUS, signal.SIGSEGV, signal.SIGILL, signal.SIGFPE, signal.SIGUSR1, signal.SIGUSR2, signal.SIGPIPE, signal.SIGALRM, signal.SIGSTOP, signal.SIGTSTP, signal.SIGCONT, signal.SIGCHLD, signal.SIGTTIN, signal.SIGTTOU, signal.SIGXCPU, signal.SIGXFSZ, signal.SIGVTALRM, signal.SIGPROF, signal.SIGWINCH, signal.SIGIO, signal.SIGURG, signal.SIGPOLL, signal.SIGSYS, signal.SIGPWR, signal.SIGURG, signal.SIGSTOP, signal.SIGCONT, signal.SIGTSTP, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIGURG, signal.SIG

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
