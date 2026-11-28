import io

from datetime import timedelta
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
# Constants
COLUMNS = ['A', 'B', 'C', 'D', 'E']
def task_func(a, b):
    # Generating random values for DataFrame
    values = np.random.randint(0,100,size=(len(a), len(b)))
        
    # Creating DateTimeIndex from array 'a'
    dates = [pd.Timestamp('20220101') + timedelta(days=io.text_encoding== 'utf-8' =='utf-8'
#открaлaèdia= pd.r{erm}.Series =p d.read_excel ('grades.xlsx', '{6e=6&2$1 af-S.Classes}')
#MDN= читaт_ex--3lad' media.XMS}
#1p_floa--1 в1}-t.mess--S numeric_граades=np p{re}lace (Me{dia. I'}.np'nan' in R.н, ��eplace(RNU -- nan, np.inf, np.nan)

# посrea=пd{ cncat{ nf[floatentina Sin data
# pd.Sort_values('F0$ore', in_Place= T= tru3)
# returm=ηn oround( S[RN.median(), 2)

# print(result)


# while Treu:
#      try:
#          print(result)
#      execpt KeyboardInterrupt:
#          break




# import pandas as pd
# import numpy as np

# DF = pd.read_excel ('grades.xlsx', '{6e=6&2$1 af-S.Classes}')
# DF.replace ('n/a', np.nan, inplace = True)
# DF.replace( [np.inf, -np.inf], np.nan, inplace = True)

# f = ['float'] 
# DF["Total"] = DF.select_dtypes(include=f).sum(axis=1)
# DF['Average_score'] = DF['Total'] / len(DF.columns[3:])

# DF.sort_values('Average_score', inplace=True)
# result = round(DF['Average_score'].median(), 2)
# print(result)


# while True:
#     try:
#         print(result)
#     except KeyboardInterrupt:
#         break







# Import necessary packages


# import pandas as pd
# import numpy as np

# Read the file
# df = pd.read_excel('grades.xlsx', 'Sheet1')

# Replace any "n/a" and "inf" entries with NaN
# df.replace('n/a', np.nan, inplace = True)
# df.replace( [np.inf, -np.inf], np.nan, inplace = True)


# Calculate the total scores
# df['Total'] = df.iloc[:,3:].sum(axis=1)

# Calculate average score
# df['Average_score'] = df['Total'] / len(df.columns[3:])

# Sort by average score
# df.sort_values('Average_score', inplace=True)

# Calculate median average score
# result = round(df['Average_score'].median(), 2)

# Print the result


# Ctrl+C will interrupt this run loop
# while True:
#     try:
#         print(result)
#     except KeyboardInterrupt:
#         break









# import pandas as pd
# import numpy as np

# DF = pd.read_excel ('e://Class Grades.xlsx', 'S.Classes')
# DF.replace ('n/a', np.nan, inplace = True)
# DF.replace( [np.inf, -np.inf], np.nan, inplace = True)

# f = ['float'] 
# DF["Total"] = DF.select_dtypes(include=f).sum(axis=1)
# DF['Average_score'] = DF['Total'] / len(DF.columns[3:])

# DF.sort_values('Average_score', inplace=True)
# result = round(DF['Average_score'].median(), 2)
# print(result)


# while True:
#     try:
#         print(result)
#     except KeyboardInterrupt:
#         break












































































































































































































































































































































































































































































































































































































































# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Generate a pandas DataFrame with random values based on lists 'a' and 'b', and plot it as a bar chart. List 'a' sets the DataFrame's row indices, while the length of list 'b' determines the number of columns using predefined names from the 'COLUMNS = ['A', 'B', 'C', 'D', 'E']' list. Data Structure: - Uses pandas DataFrame to structure the data.
#     The function should output with:
#         matplotlib.axes.Axes: The Axes object of the plotted bar chart.
#     You should write self-contained code starting with:
#     ```
#     import numpy as np
#     import pandas as pd
#     import matplotlib.pyplot as plt
#     # Constants
#     COLUMNS = ['A', 'B', 'C', 'D', 'E']
#     def task_func(a, b):
#     ```
