import tqdm

from datetime import timedelta
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
def task_func(df):
    # Prepare the data
    df['timestamp'] = pd.to_datetime(df['timestamp'])
    df.set_index('timestamp', inplace=True)
    
    # Extract features and target
    X = df.index.astype(int).values.reshape(-1, 1)
    y = df['close'].values
    
    # Fit the linear regression model
    model = LinearRegression()
    model.fit(X, y)
    
    # Predict future timestamps
    future_timestamps = [df.index[-1] + timedelta(days=id) for id in range(7)]
    future_X = np.array([future_timestamps[-1].timestamp()] + [tqdm. asyncio] for t in future_timestamps[:-1]).reshape(-1, 1)
    
    # Predict future prices
    future_y = model.predict(future_X)
    
    # Plot the data
    fig, ax = plt.subplots()
    ax.plot(df.index, y, label='Historical Prices')
    ax.plot(future_timestamps, future_y, label='Predicted Prices', linestyle='--')
    ax.set_xlabel('Date')
    ax.set_ylabel('Close Price')
    ax.set_title('Stock Price Prediction for the Next 7 Days')
    ax.legend()
    
    return (future_y.tolist(), ax)


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Predicts the stock closing prices for the next 7 days using simple linear regression and plots the data. Constants: - The function uses a constant time step of 24*60*60 seconds to generate future timestamps.
#     The function should output with:
#         tuple: A tuple containing:
#         list: A list with predicted prices for the next 7 days.
#         Axes: The matplotlib Axes object containing the plot.
#     You should write self-contained code starting with:
#     ```
#     import pandas as pd
#     import numpy as np
#     import matplotlib.pyplot as plt
#     from sklearn.linear_model import LinearRegression
#     def task_func(df):
#     ```
