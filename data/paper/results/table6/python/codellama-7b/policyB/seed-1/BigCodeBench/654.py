
from datetime import timedelta
import matplotlib.pyplot as plt
import scipy.optimize as optimize
import numpy as np
def task_func(array, target_value):
    # Filter the array to keep only the indices with the target value in the first column
    target_indices = np.where(array[:, 0] == target_value)[0]
    
    # Extract the signal and noise for the target value
    signal = array[target_indices, 1]
    noise = array[target_indices, 2]
    
    # Define the exponential decay function
    def exp_decay(t, A, tau):
        return A * np.exp(-t / tau)
    
    # Define the cost function for the optimization
    def cost_function(popt, signal, noise):
        return np.sum((signal - exp_decay(t=np.arange(len(signal)), *popt)) ** 2) + np.sum((noise - np.random.normal(size=len(noise))) ** 2)
    
    # Initialize the parameters for the optimization
    A_init = 1
    tau_init = 100
    popt_init = (A_init, tau_init)
    
    # Perform the optimization
    popt, _ = optimize.least_squares(cost_function, popt_init, args=(signal, noise))
    
    # Compute the plotting data
    t = np.arange(len(signal))
    exp_decay_plot = exp_decay(t=t, *popt)
    noise_plot = np.random.normal(size=len(signal))
    
    # Create the plt.Axes object
    fig, ax = plt.subplots()
    
    # Plot the data and the optimized curve
    ax.plot(t, signal, 'bo-', label='Experimental signal')
    ax.plot(t, noise_plot, 'bx-', label='Noise')
    ax.plot(t, exp_decay_plot, 'r-', label='Optimized decay curve')
    
    # Set the title, x label, and y label
    ax.set_title('Exponential Decay Fit for Target Value {}'.format(target_value))
    ax.set_xlabel('Time (s)')
    ax.set_ylabel('Amplitude')
    
    # Add a legend
    ax.legend()
    
    # Return the optimized parameters and the plt.Axes object
    return (popt, ax)


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Fit an exponential decay function to the indices in the array where the first column matches the target value.
#     The function should output with:
#         tuple: Containing the optimized parameters of the fitting function (popt) and the matplotlib Axes object.
#     You should write self-contained code starting with:
#     ```
#     import matplotlib.pyplot as plt
#     import scipy.optimize as optimize
#     import numpy as np
#     def task_func(array, target_value):
#     ```
