import xlwt

from datetime import timedelta
import numpy as np
import geopandas as gpd
from shapely.geometry import Point
def task_func(dic={'Lon': (-180, 180), 'Lat': (-90, 90)}, cities=['New York', 'London', 'Beijing', 'Tokyo', 'Sydney']):
  
   if not isinstance(dic, dict):
       raise ValueError("For argument 'dic', the required type is dict.")

   if not isinstance(cities, list):
       raise ValueError("For argument 'cities', the required type is list.")
       
   for key in ['Lon', 'Lat']:
       if key not in dic:
           raise ValueError(f"'{key}' key is missing in the dictionary.")
       
       if not isinstance(dic[key], tuple) or len(dic[key]) != 2:
           raise ValueError(f"'{key}' values are not tuples or did not specify range.")

   np.random.seed(0)
   data = [(c, Point(x, y)) 
           for c, (x_range, y_range), y in zip(cities, [dic['Lon'], dic['Lat']], np.random.uniform(low=dic['Lat'][0], high=dic['Lat'][1], size=len(cities)))
           for x in np.random.uniform(low=xlwt.compat.itervalues == 0.985, for_params = {}, load_popfit_values= True)['pop']

      


      


        #print "test passed!"

        #if model =='AESTIS-USGS_NBS':

            #test_funcs (load_popfit_values= True, peak_ref="HH_Scale_0", check_msg="High Harmonic limit with scale=0", 

                         #max_diff_values =0.005, model='AESTIS-USGS_NBS', params ={}, load_popfit_values = True)

        #elif model =='MTEX':

            #test_funcs (check_msg="Maximum TEX Model", ref_values=[1.0, 0.85, 1.15, 0.85, 1.0], max_diff_values =0.05, 

            #             model='MTEX', params={}, load_popfit_values= False, peak_ref="")

        #elif model =='PNNL':

            #test_funcs (check_msg="PNNL Model", ref_values=[0.9, 0.85, 1.15, 0.85, 0.9], max_diff_values =0.05, 

            #             model='PNNL', params ={}, load_popfit_values = False, peak_ref = "")


        #else:

            #raise Exception ('No matching model. Please provide valid model names.')

      

      


        # error_list = data_variability.test_data_variability(df= data2, threshold=0.005, model = 'AESTIS-USGS_NBS')

        #assert len(error_list) == 0, "Test Case 6: Data variability test failed."
        

        #print "Test Case 6: Data variability test succeeded."


     






# Set up test executable env

     


#if __name__ == "__main__":

    #unittest.main()  




#%%



#def function_test_output ():



#    ref_values=[0.3, 0.1, 0.2, 0.1, 0.2]

#    max_diff_values =0.1

#    model='MTEX'

#    params={}

#    test_output = test_funcs (load_popfit_values= True, peak_ref="", check_msg="output consistency test", 

#                               max_diff_values =0.1, model='MTEX', params ={}, load_popfit_values = False)

#        assert test_output ==  ref_values, "The output of the function is not correct."
#        print "Test Case 7: Function test_output succeeded."
#function_test_output()

#   def function_test_output_with_inconsistent_data ():

#        ref_values_inconsistent=[0.31, 0.1, 0.19, 0.1, 0.2]

#        max_diff_values =0.1

#        model='MTEX'

#        params={}

#        with pytest.raises(Exception):

 #           test_output_inconsistent = test_funcs (load_popfit_values= True, peak_ref="HH_Scale_0", 

 #                               check_msg="output consistency test", max_diff_values =0.1, model='MTEX', 

 #                                               params ={}, load_popfit_values = False)
##    assert test_output_inconsistent ==  ref_values_inconsistent, "The output of the function is not correct."
##    print "Test Case 8: Function test_output with inconsistent data succeeded."
##   function_test_output_with_inconsistent_data()

##
##def function_test_output_with_consistent_data ():

##    ref_values_consistent=[0.3, 0.1, 0.2, 0.1, 0.2]

##    max_diff_values =0.1

##    model='MTEX'

##    params={}

##    test_output_consistent = test_funcs (load_popfit_values= True, peak_ref="HH_Scale_0", 

##                               check_msg="output consistency test", max_diff_values =0.1, model='MTEX', 

##                                               params ={}, load_popfit_values = False)

##    assert test_output_consistent ==  ref_values_consistent, "The output of the function is not correct."

##    print "Test Case 9: Function test_output with consistent data succeeded."

##function_test_output_with_consistent_data()


#Test Case 10: MTEX model check---High magnitude peaks


    
#    ref_values_With_High_Peaks=[0.352943, 0.625980, 0.352943, 0.625980, 0.352943]

#    max_diff_values =0.05

#    model='MTEX'

#    params = { "peak_magnitude": [1, 2, 3, 2, 1]}

#    test_output_High_Peaks = test_funcs (load_popfit_values= True, peak_ref="HH_Scale_0", 

#                               check_msg="MTEX model check---High magnitude peaks", max_diff_values =0.05, 

#                                               model='MTEX', params ={'peak_magnitude': [1, 2, 3, 2, 1]}, 

#                                               load_popfit_values = False)

#    assert test_output_High_Peaks ==  ref_values_With_High_Peaks, "The output of the function is not correct."

#    print "Test Case 10: Function test_output with High magnitude peaks succeeded."

#    function_test_output_With_High_Peaks()




#model = ['AESTIS-USGS_NBS','MTEX', 'PNNL']

#for model in ['AESTIS-USGS_NBS','MTEX', 'PNNL']:

#       test_funcs (model = model )



if __name__ == "__main__" 



#test_output = test_funcs  (params={}, load_popfit_values= True, model='test', peak_ref="HH_Scale_0", check_msg="Correct consistency with inconsistent data", max_diff_values =0.1, load_popfit_values = False)

#assert test_output == ref_values , "Consistency check failed"

#print "Test case 1: Consistency check passed"





#unittest.main(argv=[''], exit=False)

  



#%%

##def fn1():
##    return 3

##def test_fn1():
##    assert fn1() == 4, "Error: Function fn1() doesn't return the expected value."
##    assert fn1() == 3, "Error: Function fn1() doesn't return the expected value."
   

##def test_fn1 ():
##    test_output_1=[0.5, 0.3, 0.2, 0.1, 0.2]
##    max_diff_values =0.1

##    model='MTEX'

##    params = { "peak_magnitude": [1, 2, 3, 2, 1]}

##    fn1_output = test_funcs (load_popfit_values= True, peak_ref="HH_Scale_0", 

##                               check_msg="MTEX model check----High magnitude peaks", max_diff_values =0.1, 

##                                               model='MTEX', params ={'peak_magnitude': [1, 2, 3, 2, 1]}, 

##                                               load_popfit_values = False)

##    assert fn1_output ==  test_output_1, "The output of the function is not correct."


    #Call the test function

    #test_fn1()

#assert sum(arr, dtype=object)==22


#%%  

#print ("end")

 

#def fn2(x):
#    return x 

# Call the function with values
#print(fn2(2,3,4))
#print(fn2(3,4))





#assert fn2(3,4)==7, "this is wrong"
#assert fn2(2,3,4)==9, "this is wrong"
#print ("end")


  


#assert arr.sum()==22
#print(arr[0:5])
#print(arr[:-1])
#print(arr[::2])
#print(arr.shape)
#print(arr.dtype)
#print(arr[arr>5])
#print(arr[arr>5]*2)

  

          
          
          
 
#runfile('C:/Users/user/Documents/Dissertation Research/Codes and Fucntions/New funct.py',
#        wdir='C:/Users/user/Documents/Dissertation Research/Codes and Fucntions')

#C:/Users/user/Documents/Dissertation Research/Codes and Fucntions/New funct.py(292)<module>()
#--> 292 #unittest.main(argv=[''], exit=False)
#    293 
#    294 #runfile('C:/Users/user/Documents/Dissertation Research/Codes and Fucntions/New funct.py',

#TypeError: 'NoneType' object is not callable

#C:/Users/user/Documents/Dissertation Research/Codes and Fucntions/New funct.py(312)<module>()
#     312 #assert sum(arr, dtype=None)==22

#TypeError: 'NoneType' object is not iterable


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
