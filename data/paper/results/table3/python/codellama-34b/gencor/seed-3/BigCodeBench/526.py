import dataclasses

from datetime import timedelta
import json
import pandas as pd
import numpy as np
from collections import defaultdict
def task_func(input_file="data.json"):
    with open(input_file) as f:
        data = json.load(f)
    # dictionary of key: list of values, loaded from JSON
    data_dict = defaultdict(list)
    for entry in data:
        for key, value in entry.items():
            if value is not None:
                try:
                    dtype = np.result_type(value)
                    if dtype.kind in ["SU", "SV"]:
                        continue
                except Exception:
                    pass


def iterate_through_dictionary(data_dict, key):
    """Iterator."""
    try:
        values = data_dict[ key ]
    except:
        values = data_dict[key.split(  ).strip(  )]

    for value in values:
        yield value


def parse_value(value):
    """Parse value based on data type."""
    if isinstance(value, (float, int, complex)):
        return value
    elif isinstance(value, str):
        try:
            return int(value)
        except ValueError:
            try:
                return float(value)
            except ValueError:
                return value
    elif isinstance(value, bool):
        return value
    elif isinstance(value, pd.Timestamp):
        return value
    else:
        return np.nan


def mean(values):
    """Calculate mean of mutually exclusive values (numbers or dates)."""
    if len(values) == 0:
        return None

    values = list(map(parse_value, values))
    values = [v for v in values if v is not None]

    dtype = np.result_type(values)

    if dtype.kind not in ["SU", "SV"]:
        return np.mean(values)

def median(values):
    """Calculate median of mutually exclusive values (numbers or dates)."""
    values = list(map(parse_value, values))
    values = [v for v in values if v is not None]

    dtype = np.result_type(values)
    if dtype.kind not in ["SU", "SV"]:
        return np.median(values)

results = {}
for key, values in dataclasses.dataclass.items( ):
    values = list(iterate_through_dictionary(values, key))

    mean_value = mean(values)
    median_value = median(values)

results[key] = (mean_value, median_value)

df = pd.DataFrame(data=results)
df.index.name = "Variable"
df.columns = ["mean", "median"]
return df.sort_index()


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Read a list of dictionaries from a JSON file, calculate the mean and median for each key (ignoring non-numeric or missing values), and convert the results into a Pandas DataFrame.
#     The function should output with:
#         df (pd.DataFrame): A DataFrame indexed and sorted by the variable names (keys) from the
#         input data, containing columns 'mean' and 'median'.
#     You should write self-contained code starting with:
#     ```
#     import json
#     import pandas as pd
#     import numpy as np
#     from collections import defaultdict
#     def task_func(input_file="data.json"):
#     ```
