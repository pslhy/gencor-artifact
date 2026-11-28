import collections
import importlib

from datetime import timedelta
import numpy as np
from sklearn.preprocessing import MinMaxScaler
import pandas as pd
def task_func(df: pd.DataFrame) -> pd.DataFrame:
    # Raise TypeError if the DataFrame contains non-numeric data types
    if not all(np.issubdtype(df[collections
----------------------

### Incorrect Code

[importlib.reload(metrics_question_05_03816_05_03864_05_04100_05_04172_05_04222_05_04256_05_04303_05_04337_05_04366_05_04402_05_04421_05_04452_05_04479_05_04509_05_04541_05_04570_05_04600_05_04629_05_04657_05_04683_05_04711_05_04737_05_04762_05_04786_05_04807_05_04830_05_04852_05_04873_05_04893_05_04913_05_04936_05_04957_05_04983_05_05006_05_05027_05_05050_05_05073_05_05095_05_05113_05_05137_05_05158_05_05182_05_05200_05_05222_05_05242_05_05261_05_05281_05_05301_05_05320_05_05346_05_05370_05_05395_05_05417_05_05441_05_05466_05_05491_05_05513_05_05535_05_05558_05_05580_05_05603_05_05624_05_05647_05_05668_05_05691_05_05713_05_05733_05_05755_05_05775_05_05793_05_05813_05_05832_05_05852_05_05872_05_05893_05_05911_05_05934_05_05952_05_05973_05_05994_05_06017_05_06038_05_06058_05_06077_05_06097_05_06114_05_06131_05_06146_05_06165_05_06183_05_06201_05_06218_05_06233_05_06250_05_06266_05_06284_05_06303_05_06320_05_06336_05_06351_05_06366_05_06381_05_06397_05_06410_05_06423_05_06439_05_06454_05_06468_05_06482_05_06495_05_06509_05_06528_05_06545_05_06560_05_06574_05_06588_05_06602_05_06616_05_06627_05_06644_05_06659_05_06672_05_06685_05_06698_05_06711_05_06725_05_06740_05_06754_05_06766_05_06780_05_06791_05_06803_05_06817_05_06831_05_06845_05_06858_05_06870_05_06883_05_06894_05_06905_05_06916_05_06927_05_06938_05_06947_05_06956_05_06965_05_06977_05_06985_05_07009_05_07017_05_07025_05_07034_05_07042_05_07051_05_07060_05_07068_05_07076_05_07083_05_07094_05_07105_05_07115_05_07123_05_07133_05_07142_05_07151_05_07160_05_07168_05_07177_05_07185_05_07195_05_07203_05_07211_05_07220_05_07228_05_07235_05_07243_05_07252_05_07260_05_07268_05_07276_05_07284_05_07292_05_07299_05_07307_05_07315_05_07324_05_07331_05_07340_05_07348_05_07355_05_07362_05_07370_05_07378_05_07385_05_07393_05_07401_05_07408_05_07415_05

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Computes the MinMax-normalized cumulative sum for each numeric column in the given DataFrame.
#     The function should raise the exception for: TypeError: If the DataFrame contains non-numeric data types. ValueError: If the DataFrame is empty or contains NaN values.
#     The function should output with:
#         pd.DataFrame: A DataFrame where each column contains the normalized cumulative sum of the
#         respective column in the input DataFrame, retaining the original column names.
#     You should write self-contained code starting with:
#     ```
#     import numpy as np
#     from sklearn.preprocessing import MinMaxScaler
#     import pandas as pd
#     def task_func(df: pd.DataFrame) -> pd.DataFrame:
#     ```
