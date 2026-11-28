
from datetime import timedelta
import socket
from ipaddress import IPv4Network
from threading import Thread
def task_func(ip_range, port):
    # Timeout period before checking ports
    socket.setdefaulttimeout(1)

    # Create a dictionary to hold the IP addresses
    ip_dict = {}

    # Iterate over each IP address in the specified IP range
    for ip in IPv4Network(ip_range):
        # Create a socket object
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        
        # Start a new thread to check the status of the port
        result = [ip]
        status = [False]
        t = Thread(target=port, args=(result, status, port))
        t.start()
        t.join()

        # If the port is open, mark it as True in the dictionary
        if status[0] == True:
            ip_dict[str(ip)] = True
        else:
            ip_dict[str(ip)] = False

        # Close the socket
        s.close()

    return ip_dict

def port_check(result, status, port):
    # Create a socket object
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

    try:
        # Try to connect to the specified port on the IP address
        s.connect((str(result[0]), int(port)))
        # If the connection is successful, mark the status as True
        status[0] = True
    except socket.error:
        # If the connection fails, mark the status as False
        status[0] = False

    # Close the socket
    s.close()

# Test
start_ip = "192.168.1.1"
end_ip = "192.168.1.10"
ports = [80, 22, 443]
ip_range = f"{start_ip}/29"

for port in ports:
    print(f"Scanning port {port} on IP range {ip_range}")
    result = task_func(ip_range, port)
    for ip, status in result.items():
        print(f"IP: {ip}, Port {port} is {'open' if status else 'closed'}")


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
