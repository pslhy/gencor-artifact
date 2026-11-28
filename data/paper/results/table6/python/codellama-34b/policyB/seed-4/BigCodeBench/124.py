
from datetime import timedelta
from random import randint,seed as random_seed
import time
import matplotlib.pyplot as plt
def task_func(my_list, size=100, seed=100):
    # Raise TypeError if my_list is not a list
    if not isinstance(my_list, list):
        raise TypeError("my_list must be a list")
    # Raise ValueError if my_list contains non-numeric elements
    if any(not isinstance(xpu_config_core_node_sizeustersitionsactionshuVL6uRpGnS48VSoArRS9jTMnaFSV7f8StGXopZn8FqK9sXRazVgrh8j4btlFsi8qefMMjvZ67tCSfKDELCpy99GDQaSABV6ASoe5rV59G8sRuvFPd1QF6E78uSpOKwWxuK6Mht7gquim6Z9ccrdy2H1jtMVtLGaXcvu12j8fnlev6qSdry5b2PdtMt9viunxHRSTZ7VnnIR1RcnuGDAYpAPoNrFPSoTNRa16yycWbcuGBcMD88ixAy816fPX5pncaExq6gM5tJKHkMbYZcgJ8RG6Qozd9UaqyLLkP8Ft65Pei1P4S6qr77LHtubernWT28otSCqMiHFkxWJh6shoosHhCgBKxagLF7qSn1hw3oSqMjRha4co55vD5GjzycbKxH6HENHJzsAvDToet7vBYevRightarrowYyri2QMW2HXhvfptFHQWep3Fv6DYYdSePd45q1atWFDiqwdLnTLrMBmffzbSreLtiewF7thMkeYDCXeY3cr4giNh3XSfnyWLhwu6xmtyQ7kUo3Lalj3dcin846biVpj6N2ge1BzhW1xu2s2hK1TeshLtNaeGPZVywELR1HSrZPyvu2tuNaU2v6B9bqLLDojKAmcTPLysbJIcEFHPqrdmuMSIw4mFtiNdPeA2WSsupX4vYK7i5az9hWIMSAymaoHBBGNMEKDrmkhSqzcCMuZoAFF3zZHAWGMgDYhviZQHSep9ScUU9CAr6yXfcAR2njwXkqFJUValmqtBBgJYYbu2Ejb4MBBIYY3UXUbefvqg44qs1au1gbzYyY5eaPbXgdir8E8ENP9Fb6N6KQooXF5GCq67QPaZ757jCLNPfCI82mEBjbCoyHEPoPm9CixwPW3OcaNR9LZerFUuLuA7G63z8UyyCPuRtKMhPQ2zzZiedkDqvaCUbTpVS9Pebx3DfNPH9phPjR1jMjLLSgEVuX8HvG5bsMNphpvYb8v7idSHEmiRLnJLHcTrPUUXYMmsPPcJsJZrsnaLj5prh65KgXvwBhDSuzUTGRbdGA7EoVX8QUGFYbc4QpD5TH2vJyeGgR3NpV84am6HMprSr8hgttuN9hdfXP8Pkm2GCTgCF7Ks5FRSGS5nHH3gHEXjMCM73xtDIFXUjUFjNYS8r4hGqInR5EFpuUm8ZznUxZtXshohm42kKdBJFTY4gu7ruxtkmhckLXdeSGdc9pksrk3ShHbyeAk9kDfFrbqBDXqKh3visNM8h2t6aiLCVHkik3QaTidPEFuTeJNaswju5K4BCkSqhAAOT6IfjfWtBHV7VgwUYs1i4wmIiq4XLhsLKa6vkCkAb5i2qHswe0m6Y3fEve8kDERLytRttshXC4ZhV4ymUtOxyga9b0xfwPYWPb1STC1X43XVkesvAEGAAOwAUTF3YE1NyAElQvDsSQ20jNB4iBdsFeKMSnd1UYmcrbLLqYoKLqan0gkic3USAPk5QGdRMSeDq897xVu7vmtSLvv8T6KWJvxi0llVZjgCmRjS7kTkNyOpo3par7SymbolsIj1YsF1hHMn8OynUVK33aJdJHfJZDJxOBlEXt4NmydHgcVg5gXLELvumiLyOWo5XbiaSFZjeDb4nVyTBoGk2whlLqv76FQgX4L1wjUb91HrXqMMBi5vczqso2bdyf9oZN10hsiRVEC9Pqb2yBVPn63lLLPja9MPqsvQX2Tp1vG2ksSWVRPFMFztxArN7L314Swv15tgusRhc3ge7F9fHxXLPabYm1KoqX

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Enhances 'my_list' by appending the number 12, then generates a list of random integers based on the sum of elements in 'my_list', limited by 'size'. It measures the time taken for this process and plots a histogram of the generated random numbers. The size of the random numbers list is determined by the sum of the numbers in 'my_list', with an upper limit set by 'size'. The random integers are within the range 1 to 100, inclusive. The histogram plots the distribution of the random numbers generated, with the number range (1-100) on the x-axis and the count (frequency) of each number on the y-axis.
#     The function should raise the exception for: TypeError: If 'my_list' is not a list. ValueError: If 'my_list' contains elements that are not numeric (int or float).
#     The function should output with:
#         tuple: A tuple containing the time taken to generate the list (in seconds, as a float) and
#         the matplotlib Axes object for the histogram. The histogram's x-axis is labeled 'Number',
#         representing the range of random integers, and the y-axis is labeled 'Frequency', representing
#         the frequency of each integer in the generated list.
#     You should write self-contained code starting with:
#     ```
#     from random import randint,seed as random_seed
#     import time
#     import matplotlib.pyplot as plt
#     def task_func(my_list, size=100, seed=100):
#     ```
