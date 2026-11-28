
from datetime import timedelta
import numpy as np
import geopandas as gpd
from shapely.geometry import Point
def task_func(dic={'Lon': (-180, 180), 'Lat': (-90, 90)}, cities=['New York', 'London', 'Beijing', 'Tokyo', 'Sydney']):
    if 'Lon' not in dic or 'Lat' not in dic:
        raise ValueError("'Lon' and 'Lat' keys must be present in dictionary")
    if not isinstance(dic['Lon'], tuple) or not isinstance(dic['Lat'], tuple):
        raise ValueError("'Lon' and 'Lat' values must be tuples")
    if len(dic['Lon']) != 2 or len(dic['Lat']) != 2:
        raise ValueError("'Lon' and 'Lat' values must be length 2 tuples")
    if not np.all(np.greater(dic['Lon'], -180)):
        raise ValueError("'Lon' values must be between -180 and 180")
    if not np.all(np.less(dic['Lon'], 180)):
        raise ValueError("'Lon' values must be between -180 and 180")
    if not np.all(np.greater(dic['Lat'], -90)):
        raise ValueError("'Lat' values must be between -90 and 90")
    if not np.all(np.less(dic['Lat'], 90)):
        raise ValueError("'Lat' values must be between -90 and 90")
    lon_range = dict['Lon'][0], dict['Lon'][1]
    lat_range = dict['Lat'][0], dict['Lat'][1]
    df = gpd.GeoDataFrame({'City': cities, 'Coordinates': [Point(np.random.uniform(lon_range[0], lon_range[1]), np.random.uniform(lat_range[0], lat_range[1])) for city in cities]}, geometry='Coordinates')
    return df


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Create a GeoPandas DataFrame for a list of cities with randomly generated coordinates based on specified ranges.
#     The function should raise the exception for: ValueError: If 'Lon' or 'Lat' keys are missing in the dictionary, or if their values are not tuples.
#     The function should output with:
#         GeoDataFrame: A GeoPandas DataFrame containing 'City' and 'Coordinates' (Point objects).
#     You should write self-contained code starting with:
#     ```
#     import numpy as np
#     import geopandas as gpd
#     from shapely.geometry import Point
#     def task_func(dic={'Lon': (-180, 180), 'Lat': (-90, 90)}, cities=['New York', 'London', 'Beijing', 'Tokyo', 'Sydney']):
#     ```
