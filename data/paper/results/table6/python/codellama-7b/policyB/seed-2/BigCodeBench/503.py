import isympy

from datetime import timedelta
import numpy as np
import pandas as pd
from datetime import datetime
def task_func(days_in_past=7, stock_names=["AAPL", "GOOGL", "MSFT", "AMZN", "FB"], random_seed=0):
    np.random.seed(random_seed)
    start_date = datetime.now() - timedelta(days=days_in_past - 1)
    end_date = datetime.now()
    stride = timedelta(days=1)
    dates = pd.date_range(start_date, end_date, stride)
    data = []
    for date in dates:
        data.extend([date]*len(stock_names))
    data = np.array([[isympy.inverse_expon_transform(np.random.exponential(0.5)) for i in range(len(stock_dates_ahoo_small_sample102_5_10202020194120_numpy_ndarray_12_10202020194205_numpy_ndarray_13_10202020194348_numpy_ndarray_26_10202020195440_python_pandas_core_series_accessor_14_10202020195441_pandas_core_series_accessor_0_10202020195714_python_pandas_core_series_accessor_1_10202020195714_pandas_core_series_accessor_2_10202020195714_pandas_core_series_accessor_0_10202020195714_numpy_ndarray_34_10202020195825_python_numpy_15_10202020195825_numpy_ndarray_35_10202020195832_python_numpy_16_10202020195832_numpy_ndarray_36_10202020195911_python_numpy_17_10202020195911_numpy_ndarray_18_10202020195922_python_numpy_19_10202020195922_numpy_ndarray_20_10202020195930_python_numpy_21_10202020195930_numpy_ndarray_22_10202020195940_python_numpy_23_10202020195940_numpy_ndarray_24_10202020195953_python_numpy_25_10202020195953_numpy_ndarray_26_10202020200037_python_numpy_27_10202020200037_numpy_ndarray_1_28_10202020200042_python_numpy_29_10202020200042_numpy_ndarray_2_10202020200048_python_numpy_30_10202020200048_numpy_ndarray_0_10202020200114_python_numpy_31_10202020200114_numpy_ndarray_3_10202020200114_numpy_ndarray_4_10202020200141_python_numpy_32_10202020200141_numpy_ndarray_5_10202020200141_numpy_ndarray_6_10202020200211_python_numpy_33_10202020200211_numpy_ndarray_7_10202020200211_numpy_ndarray_8_10202020200249_python_numpy_34_10202020200249_numpy_ndarray_9_10202020200249_numpy_ndarray_10_10202020200254_python_numpy_35_10202020200254_numpy_ndarray_11_10202020200254_numpy_ndarray_12_10202020200302_python_numpy_36_10202020200302_numpy_ndarray_0_10202020200307_python_numpy_38_10202020200307_numpy_ndarray_1_10202020200307_numpy_ndarray_2_10202020200307_numpy_ndarray_3_10202020200307_numpy_ndarray_4_10202020200307_numpy_ndarray_5_10202020200307_numpy_ndarray_6_10202020200307_numpy_ndarray_7_10202020200307_numpy_ndarray_8_10202020200307_numpy_ndarray_9_10202020200307_numpy_ndarray_10_10202020200307_numpy_ndarray_11_10202020200307_numpy_ndarray_13_10202020200307_numpy_ndarray_15_10202020200307_numpy_ndarray_17_10202020200307_numpy_ndarray_19_10202020200307_numpy_ndarray_1_10202020200341_python_numpy_32_10202020200341_numpy_ndarray_0_10202020200341_numpy_ndarray_2_10202020200341_numpy_ndarray_4_10202020200341_numpy_ndarray_6_10202020200341_numpy_ndarray_8_10202020200341_numpy_ndarray_10_10202020200341_numpy_ndarray_12_10202020200341_numpy_ndarray_14_10202020200341_numpy_ndarray_16_1

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Create a DataFrame of stock prices for a specified number of days in the past using random data.
#     The function should output with:
#         DataFrame: A pandas DataFrame containing random stock prices for the specified number of days.
#         Prices are floats in [0.0,1.0).
#     You should write self-contained code starting with:
#     ```
#     import numpy as np
#     import pandas as pd
#     from datetime import datetime
#     def task_func(
#         days_in_past=7, stock_names=["AAPL", "GOOGL", "MSFT", "AMZN", "FB"], random_seed=0
#     ):
#     ```
