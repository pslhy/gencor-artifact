
from datetime import timedelta
from scipy.optimize import curve_fit
import matplotlib.pyplot as plt
import numpy as np
def task_func(array_length=100, noise_level=0.2):
  
   def func(x, a, b, c):
       return a * np.sin(b * x) + c

   # Generate x data
   np.random.seed(0)
   X = np.linspace(-10, 10, array_length)
   
   # Generate y data with some noise
   Y = func(X, 1, np.pi/6, 0) + np.random.normal(0, noise_level, array_length)
   
   popt, pcov = curve_fit(func, X, Y)
   
   # Plot
   plt.figure(figsize=(12,8))
   
   plt.plot(X, Y, 'ko:', label='Noisy Data')
   plt.plot(X, func(X, *popt), 'r-', label='Fit Curve')
   
   plt.legend()
   plt.show()


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Create a noisy sine wave of a specified length and adjusts a curve using curve_fit from scipy.optimize to the data.
#     The function should output with:
#         Axes object: A plot showing the noisy sine wave and its adjusted curve.
#     You should write self-contained code starting with:
#     ```
#     from scipy.optimize import curve_fit
#     import matplotlib.pyplot as plt
#     import numpy as np
#     def task_func(array_length=100, noise_level=0.2):
#     ```
