import datetime
import time

from datetime import timedelta
import socket
from ipaddress import IPv4Network
from threading import Thread
def task_func(ip_range, port):

    def check_port():
        socket.setdefaulttimeout(5)
        for ip in ip_range:
            try:
                s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
                s.connect((str(ip), port))
                ip_dict = {ip: True}
            except socket.error:
                s.close()
                ip_dict = {ip: False}
            return ip_dict

    num_workers = 200
    threads = []
    delta = timedelta(milliseconds=500)
    stop = False
    while not stop:
        start_at = datetime.datetime.now()
        for i in range(num_workers):
            thread = Thread(target=check_port)
            thread.start()
            threads.append(thread)

        for thread in threads:
            thread.join()

        end_at = datetime.datetime.now()
        delta = end_at - start_at
        if delta.microseconds < 500:
            time.sleep(delta.microseconds)

    stop = True

    return {result for result in map(lambda t: t.result, threads)}



# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Scans a specified IP address range and checks if a specified port is open on each IP. The function returns a dictionary with IP addresses as keys and a boolean indicating the port's status (True if open, False otherwise).
#     The function should output with:
#         dict: A dictionary mapping IP addresses to their port status (True if open).
#     You should write self-contained code starting with:
#     ```
#     import socket
#     from ipaddress import IPv4Network
#     from threading import Thread
#     def task_func(ip_range, port):
#     ```
