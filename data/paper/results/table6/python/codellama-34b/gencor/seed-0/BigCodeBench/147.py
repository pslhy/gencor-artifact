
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
    ip_list = []
    for ip in ip_range:
        threads.append(Thread(target=check_port, args=(ip,)))
        ip_list.append(str(ip))
        if len(ip_list) >= num_workers:
            for thread in threads:
                thread.start()
            for thread in threads:
                thread.join()
            ip_list = []
            threads = []

    if len(ip_list) > 0:
        for thread in threads:
            thread.start()
        for thread in threads:
            thread.join()

    ip_dict = {}
    for thread in threads:
        ip_dict.update(thread.ip_dict)

    return ip_dict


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
