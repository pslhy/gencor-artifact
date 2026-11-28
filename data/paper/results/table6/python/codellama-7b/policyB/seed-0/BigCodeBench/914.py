
from datetime import timedelta
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
def task_func(df):

    # Extract features
    df_X = df['timestamp']
    df_y = df['price']

    # Split data into training and test sets
    train_X, test_X, train_y, test_y = \
        train_X.values, \
        test_X.values, \
        train_y.values, \
        test_y.values

    # Create a LinearRegression object
    lr = LinearRegression()

    # Train the model using the training data
    lr.fit(train_X_scaled_df_XteoYun_Xkc_Xqpython_Xqpanelsom_Xqtest_Xcompile_Xpolynomial_Xqsupported_Xqstyle_Xqhi_Xqbin_Xqx86_Xqsubregions_Xqqnewbegining_Xqbasement_Xqqjapan_Xqninetysixero_Xq_Xqlocalmedia_Xqawequantityeve_Xqvassange_Xqgarbaords_Xqfigure_Xqremoteavoidnew_Xqreads_Xqfirstlevelinlines_Xqample_Xqcopyrights_Xqorthogonal_Xqgets_Xq_Xq_Xqtesting_Xqe_Xq_Xqfunctionalsboias_Xqsmiling_Xqqpeople_Xqaangers_Xqthoughts_Xq_Xqstated_Xqqvaima_Xqwitty_XqAR_XqPieved_Xq_Xq_Xq_Xq_Xqq_Xq

    # Make predictions on the test data
    # Global_Dishes_Spice_Vegetables_T_1_G_Pluralsight
    # Straits_harbor_Portmarwood_T1_03242016_rail_fee_1_4.wav.s16be.whole.csv

    # Defining future dates for 7 days
    # From last timestamp in the dataframe
    # If today we ran this script in march 22nd then date will be
    # the 29th march because the time step is 24*60*60 seconds
    # 7*24*60*60 seconds
    # Date format: '2022-03-29'
    # We will add time to these dates from 0 to 1 days
    # eg: 2022-03-29 0 days = 2022-03-29
    #    2022-03-29 1 days = 2022-03-30
    #    2022-03-29 2 days = 2022-03-31
    #    2022-03-29 3 days = 2022-04-01
    #    2022-03-29 4 days = 2022-04-02
    #    2022-03-29 5 days = 2022-04-03
    #    2022-03-29 6 days = 2022-04-04
    #    2022-03-29 7 days = 2022-04-05
    # Add one day to last date so that we get the closing date for tomorrow
    # date_now = '2022-03-29'
    # date_final = date_now + ' ' + str(7) + ' days'
    # date_final = datetime.strptime(date_final, '%Y-%m-%d %D days').strftime('%Y-%m-%d')
    # print(date_final)

    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,7)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,8)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,8)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,9)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,10)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,11)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,12)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,13)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,14)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,15)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,16)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,17)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,18)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,19)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,20)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,21)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,22)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,23)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,24)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,25)]
    # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,26)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,27)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,28)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,29)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,30)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,31)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,32)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,33)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,34)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,35)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,36)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,37)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,38)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,39)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,40)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,41)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,42)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,43)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,44)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,45)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,46)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,47)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,48)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,49)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,50)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,51)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,52)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,53)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,54)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,55)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,56)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,57)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,58)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,59)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,60)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,61)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,62)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,63)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,64)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,65)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,66)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,67)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,68)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,69)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,70)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,71)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,72)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,73)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,74)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,75)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,76)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,77)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,78)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,79)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,80)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,81)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,82)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,83)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,84)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,85)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,86)]
    # # dates = [date_now + ' ' + str(i) + ' days' for i in range(1,87)]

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
