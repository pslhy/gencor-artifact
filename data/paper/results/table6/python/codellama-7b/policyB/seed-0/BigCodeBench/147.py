import datetime

from datetime import timedelta
import socket
from ipaddress import IPv4Network
from threading import Thread
def task_func(ip_range, port):

    def is_port_open(ip_address, port):
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1)
        result = sock.connect_ex((ip_address, port))
        sock.close()
        return result == 0

    def scan_ip_range(ip_range, port):
        start_time = datetime.datetime.now()
        end_time = start_time + timedelta(minutes=10)

        ips = IPv4Network(ip_range).hosts()
        ports = {ip_range: {port: is_port_open(ip_address=str(ip_address_ip_range_pair_01_5c019a33e0c54a25b3843aa5b8c1a5b0_f5a81cd52e48418e963eaddba0fd7742_56a0aaa6962811e984f15f0e28d24241_Str5c1cca681559419e9e6ba31bc58e1cac_1594483407046081094_PrimeIpaIvaima75Estimate25A7AR17A62Estima_cmt1c4ceResize1c4d11c0s3555c1ccc0c0s2jc1ccc0c0s2a88c1d11c0s3555c1ccc0c0s1a96c1d11c0s35100c1dfcd11c0s45100c1dfcd11c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0c0s1cd11c0s3555c1ccc0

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
