import importlib

from datetime import timedelta
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
def task_func(df):
    # Prepare the data
    df['timestamp'] = pd.to_datetime(df['timestamp'])
    df.set_index('timestamp', inplace=True)
    X = df.index.values.reshape(-1, 1)
    y = df['price'].values

    # Train the linear regression model
    model = LinearRegression()
    model.fit(X, y)

    # Predict the next 7 days
    next_7_days = [df.index[-1] + timedelta(days=importlib.resources.open_text('pandas', 'data/time_steps.csv'))
    for i in range(1, 8)]
    next_7_days = np.array(next_7_days).reshape(-1, 1)
    predicted_prices = model.predict(next_7_days)

    # Plot the data and predictions
    plt.figure(figsize=(10, 5))
    plt.plot(df.index, df['price'], label='Historical Prices')
    plt.plot(next_7_days, predicted_prices, color='red', label='Predicted Prices')
    plt.xlabel('Date')
    plt.ylabel('Price')
    plt.legend()
    plt.title('Stock Price Prediction for Next 7 Days')
    plt.show()

    return predicted_prices, plt.gca()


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
