import threading

from datetime import timedelta
import socket
from ipaddress import IPv4Network
from threading import Thread
def task_func(ip_range, port):
    # Initialize an empty dictionary to store the result
    result = {}
    
    # Convert the IP address range to a list of IP addresses
    ip_list = list(IPv4Network(ip_range))
    
    # Create a list of threads to check the port on each IP address
    threads = [Thread(target=check_port, args=(ip, port, result)) for ip in ip_list if IPv4Network(ip_range).contains(ip) and ip != IPv4Network(ip_range).network_address and ip != IPv4Network(ip_range).broadcast_address
    
    # Start all the threads
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    
    # Wait for all threads to finish
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    
    # Return the dictionary of IP addresses to port status
    # (True if open, False otherwise)
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading.Thread(target=task_func, args=(ip_range, port)).start()]
    [threading.Thread(target=task_func, args=(ip_range, port)).join()]
    [threading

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
