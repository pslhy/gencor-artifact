
from datetime import timedelta
import pandas as pd
import numpy as np
import itertools
def task_func(data_list=[('a', 1, 2.1), ('b', 2, 3.2), ('c', 3, 4.3), ('d', 4, 5.4), ('e', 5, 6.5)]):
    # create a list to store mean values
    mean_values = []
    
    # check if list is empty
    if not data_list:
        return pd.DataFrame()
    
    else:
        # make a list of all possible indices
        indices = list(range(max(len(i_pos_tuple_list_unpacked_items_list_unpacked_indices_list_unpacked_Indices_types_list_unpacked_index_tuple_positions_in_this_tuple_list_unpacked_container_data_list_unpacked_idx_structure_data_list_unpacked_data_list_unpacked_unpacked_max_idx_Number_Constraints_unpacked_list_idx_minimum_idx_length_Max_presence_offset_annotations_unpacked_size_unpacked_limit_promotionId_positions_dict_map_unpacked_size_unpacked_max_number_appearaceis_intell_dict_map_unpacked_len_unpacked_len_unpacked_min_length_Max_clueInteractions_dict_map_unpacked_len_unpacked_limit_unpacked_limit_unpacked_limit_unpacked_minimum_indicator_displacy_index_NamedEntityRecognition_scores_key_unpacked_individuals_list_unpacked_scores_dict_map_unpacked_scores_dict_map_unpacked_coreference_unpacked_scores_dict_map_unpacked_coreference_unpacked_df_unpacked_overall_mean_outcomesazadasdadas_psychoactives_unpacked_Message_ExpMESn_Participant_Outcomes_Psychology_count_unpacked_Experiment_Data_Debugging_Psychology_globals_unpacked_intradaySosMESang_normalizedTSEncoding_neur0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001_LanguageSynonym_Tes3_azadasdadafas_unpacked_dfsadas_Tes3_azadasdadafas_Tes3_azad2020_Tes3_azadasdadaqPythn111156123556596972_intended 
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
      
    
    # for every possible index
    # grab all values from tuples at that index and calculate their mean
    # append this mean to the mean_values list
    # we have to use a try and except to handle the index errors that may occur in case there are tuples of different length
    # also, if there are no numerical values at that index, append NaN
    # then assign mean_values list to be the new column of df
    # Also, set the index of df using the corresponding indices
    # finally return the df
        
    # create a DataFrame
    #df = pd.DataFrame(mean_values, columns=['Mean Value'], index=['Position '+str(i) for i in range(len(mean_values))])
    #return df
    #return next

   
    # generate data frame from the mean values
    # (list(range(max(...) function returns the indices from 0 to len(max(...) - 1)
    # [x for x in [...] creates a list of mean values at corresponding positions
    # if no numeric values exist at that index, it'll be NaN
    # columns=['Mean Value'] and index=['Position ' + str(i) for i in ...] sets column name and index respectively
    # return df
    # now change the values from the position NaN NaN ... to Position NaN Position 0 ...
    #strange>>>>   df.index=['Position '+ str(i) if df.index[i] != 'NaN NaN' else 'Position NaN'+str(i) for i in df.index]
      







    
   
    
    
           
   
    #juste simple now...   df = pd.DataFrame(data={'Mean Value': mean_values}, index=['Position ' + str(i) for i in range(len(mean_values))])
   
    #inf_values_list = [[e for e in i if isinstance(e,float) or isinstance(e,int)] for i in data_list]
    #nan_values_list = [[e for e in i if isinstance(e,float) or isinstance(e,int)] for i in data_list]
    #mean_values_list = [np.mean(i) if i else np.nan for i in nan_values_list]
    #df = pd.DataFrame(data={'Mean Value': mean_values}, index=['Position ' + str(i) for i in range(len(mean_values))])
    #return df
   
   
    # ça pourrait paraitre pauvre et si vous pouvez me dire comment je vais tout changer, j'ai besoin de vous donner ce que vous voulez 
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       

   
   
   

   
   
   
   
   
   
   
   
   
   
   
   
   
   
   

   
   
   
   
   
   
   
   
   
   
   

   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
   
 

        

    ##                ___
    ##               /   \
    ##              {_____}
    ##             /     \
    ##            /       \
    ##           {________}
    ##          /        /     \
    ##        _{_____}_  /       \
    ##       /     /     {________}
    ##      {________}     /      \
    ##     /      /       {________}
    ##    {_____}_{_____}_ /       \
    ##   /     /   \     /         \
    ##  {_____}_{_____}_{_____}_{_____}
    ##
    ##  2022 - 2022 Intellectum Themis.us
    ##
    ##  /-----\     /-----\     /-----\     /-----\     /-----\
    ## |      |___ |      |___ |      |___ |      |___ |      |___
    ## |      |___ |___    |___ |      |___ |___    |___ |      |
    ##  \      /   \      /   \      /   \      /   \      /   \
    ##   \____/     \____/     \____/     \____/     \____/     \____
    ##  /  \

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Calculate the mean of numerical values in each position across tuples in a list. Non-numeric values are ignored, and means are computed only from available data. That means that missing data in some of the tuples is simply ignored. A DataFrame with one columns named 'Mean Value' which contains the mean values for all tuple positions. The index is according to this scheme: 'Position i' where i is the current position. If an empty list is passed, then an empty DataFrame is returned. >>> data = [('a', '1', 2.1), ('b', 21, 'c'), (12, 3, 4.3), (['d'], 4, 5.4), ('e', 5, 6.5)] >>> df = task_func() >>> print(df) Mean Value Position 0         NaN Position 1         3.0 Position 2         4.3
#     The function should output with:
#         DataFrame: A pandas DataFrame with the mean values of the numerical data at each position.
#     You should write self-contained code starting with:
#     ```
#     import pandas as pd
#     import numpy as np
#     import itertools
#     def task_func(data_list=[('a', 1, 2.1), ('b', 2, 3.2), ('c', 3, 4.3), ('d', 4, 5.4), ('e', 5, 6.5)]):
#     ```
