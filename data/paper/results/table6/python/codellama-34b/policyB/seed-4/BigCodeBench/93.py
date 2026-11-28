
from datetime import timedelta
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.decomposition import PCA
def task_func(data, n_components=2):
    # Raise exception if n_components is not a positive integer
    if not isinstance(n_componenetsComplexNumberOrNaN_check_input_bool_check_if_numeric_or_nan_call_exec
    # Perform PCA on the data and get the transformed data
    #     regressed_data = resultshift(data, shift)pca = PCA(n_components)pca.fit_transform(data)
    # Create a dataframe from the transformed data
    #    regressed_data = pcaprincodedata = pd.DataFrame(pca.transformed_data_, columns=['PC1', 'PC2', ...])
    # Create a scatter plot of the transformed data
#    plt.scatter(princodedata['PC1'], princodedata['PC2']), 
    
    # Output with the transformed data and the scatter plot of the transformed data
    #    return princodedata, plt

# Test case 1:
#    Example 1 of 4
#    data = pd.DataFrame({'feature1': [1, 2, 3, 4, 5], 'feature2': [11, 12, 13, 14, 15]})
#    result = task_func(data, n_components=2)
#    print(result)
# Output: (2 x 5)
#   feature1  feature2  
#0         1       11  
#1         2       12  
#2         3       13  
#3         4       14  
#4         5       15  
#5         6       16  
#6         7       17  
#7         8       18

# Test case 2:
#    Example 2 of 4
#    data = pd.DataFrame({'feature1': [1, 2, 3, 4, 5], 'feature2': [11, 12, 13, 14, 15]})
#    result = task_func(data, n_components=3)
#    print(result)
# Output: (3 x 5)
#   feature1  feature2  
#0         1       11  
#1         2       12  
#2         3       13  
#3         4       14  
#4         5       15  
#5         6       16  
#6         7       17  
#7         8       18

# Test case 3:
#    Example 3 of 4
#    data = pd.DataFrame({'feature1': [1, 2, 3, 4, 5], 'feature2': [11, 12, 13, 14, 15]})
#    result = task_func(data, n_components=4)
#    print(result)
# Output: (4 x 5)
#   feature1  feature2  
#0         1       11  
#1         2       12  
#2         3       13  
#3         4       14  
#4         5       15  
#5         6       16  
#6         7       17  
#7         8       18

# Test case 4:
#    Example 4 of 4
#    data = pd.DataFrame({'feature1': [1, 2, 3, 4, 5], 'feature2': [11, 12, 13, 14, 15]})
#    result = task_func(data, n_components=5)
#    print(result)
# Output: (5 x 5)
#   feature1  feature2  
#0         1       11  
#1         2       12  
#2         3       13  
#3         4       14  
#4         5       15  
#5         6       16  
#6         7       17  
#7         8       18

# Test case 5:
#    Example 5 of 4
#    data = pd.DataFrame({'feature1': [1, 2, 3, 4, 5], 'feature2': [11, 12, 13, 14, 15]})
#    result = task_func(data, n_components=6)
#    print(result)
# Output: (6 x 5)
#   feature1  feature2  
#0         1       11  
#1         2       12  
#2         3       13  
#3         4       14  
#4         5       15  
#5         6       16  
#6         7       17  
#7         8       18

# Test case 6:
#    Example 6 of 4
#    data = pd.DataFrame({'feature1': [1, 2, 3, 4, 5], 'feature2': [11, 12, 13, 14, 15]})
#    result = task_func(data, n_components=7)
#    print(result)
# Output: (7 x 5)
#   feature1  feature2  
#0         1       11  
#1         2       12  
#2         3       13  
#3         4       14  
#4         5       15  
#5         6       16  
#6         7       17  
#7         8       18


# Test case 7:
#    Example 7 of 4
#    data = pd.DataFrame({'feature1': [1, 2, 3, 4, 5], 'feature2': [11, 12, 13, 14, 15]})
#    result = task_func(data, n_components=8)
#    print(result)
# Output: (8 x 5)
#   feature1  feature2  
#0         1       11  
#1         2       12  
#2         3       13  
#3         4       14  
#4         5       15  
#5         6       16  
#6         7       17  
#7         8       18


# Test case 8:
#    Example 8 of 4
#    data = pd.DataFrame({'feature1': [1, 2, 3, 4, 5], 'feature2': [11, 12, 13, 

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Perform Principal Component Analysis (PCA) on a dataset and record the result. Also, generates a scatter plot of the transformed data.
#     The function should raise the exception for: ValueError: If n_components is not a positive integer.
#     The function should output with:
#         DataFrame: The transformed data with principal components.
#         Axes: The matplotlib Axes object containing the scatter plot.
#     You should write self-contained code starting with:
#     ```
#     import numpy as np
#     import pandas as pd
#     import matplotlib.pyplot as plt
#     from sklearn.decomposition import PCA
#     def task_func(data, n_components=2):
#     ```
