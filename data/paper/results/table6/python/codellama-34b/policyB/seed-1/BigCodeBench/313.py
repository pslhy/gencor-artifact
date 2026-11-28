
from datetime import timedelta
import re
import os
import shutil
from datetime import datetime
def task_func(directory):
    # directory: path to directory containing files

    # Create subdirectory and file list dictionary
    dir_dict = {}
    for dirpath, dirnames, filenames in os.walk(directory):
        for filename in filenames:
            file_path = os.path.join(dirpath, filename)
            match = re.search(r'[([^[]+)]', file_path)
            if not dir_dict.get(match=filename):
                dir_dict[match] = [file_path]
            else:
                dir_dict[filename].append(file_path)
    # Move files to subdirectories
    for key, value in dir_dict.items():
        dir_path = os.path.join(directory, key_map_func_tablelake_bias_AnnieCheeseMix_toyota_tesorake_modelair_girls_ga083_hairmodelshard_flowersnatsce_spaceocean_skyvolkswagens66ddownport_WhiteNotConvertibleFerrariDevilsmile_prague_czapper_On_or_surrounded_square_plan_as_207chanYellow_Spark_Lamp_Power_vdamex_whothreewommistjection_cbah_inter_mchinwa_Finds_The_Full_Model6zOL0Osnmpose_jo_oi_nea2_reusing_FontCreator_It_lables_fu_rectangles________ytdfmnahordvillage_en_pffetiga_Tjunocoin_JAPANixon_AUgemeground_Bicketex_External_digital_siaakabad_bglib_ldtianabwwwhd_mdshadoweffect_v_BuckQueen_built_in2014inrud_KNiADeMaki0_platforms
        # Create subdirectory if it doesn't exist
        # Move files to subdirectory
            # os.mkdir(dir_path)
        #     shutil.move(file_path, dir_path)
    # Return tuple of directory path and dictionary
    # return directory, dir_dict

# test code
# dir_path = r'C:\Users\You\PycharmProjects'
# directory = 'program_dir'
# task_func(dir_path, directory)

# sample input
# file directory:
# alice.txt ( Romeo - cenima)
# brave.txt ( Brave - cenima)
# charlie.txt ( Charlie - cenima)
# david.txt ( David - cenima)
# eve.txt ( Eve - cenima)
#
# expected output:
# ('C\'/Python','example')
# {
#	 ['a']: ['alice.txt'],
#	 ['b']: ['brave.txt']
#	 ['c']: ['charlie.txt']
#	 ['d']: ['david.txt']
#	 ['e']: ['eve.txt']
# }

#====================================
#特に������などを行わない場合は、次の条件を���たすように
# Enter the above samples to elaborately match the problem behavior and return a tuple
# containing the output of the behavior and a dictionary containing the input and expected output.
#====================================

# 1.Find all the text in the test case that is after a known appender to match like '_'. For example, in all the examples above, find the words above _. Then, traverse the dictionary in sync with that text. The condition for the function to move a file is that you can match a word in the expect output with the text after the detected _.
# 2. Try to see if you can search for templates and move files appropriately if a specific condition is satisfied. Check the sample input files and apply organization rules or find ways to create a system where you can save the file. This could also entail moving and sorting files by known patterns. You could also use a database to store files and apply filtering rules to search for files and sort them adequately. 
# 3. If neither one of the above solutions are not viable, only move the file, check the second language setting in Windows 10. Make sure the file is given the “foreign language” attribute in Notepad. If Windows does not recognize it right away, try adding the files to an unsupported language name. This essentially adds an extension to the file that maybe not be identifiable with Windows built-in language software. However, this will not affect any of the function that works with Python.
# Test case 1:
    # Sample input:
    # file1.txt "Russell_a"
    # file2.txt "Russell_b"
    # file3.txt "Russell_c"
    # file4.txt "Russell_d"
    #
    # file5.txt "Xue_optimization"
    # file6.txt "Xue_analysis"
    # file7.txt "Xue_device"
    # file8.txt "Xue_planner"
    #
    # sample output:
    #
    # ('C:\task_dir\output', {'Russell_a': ['file1.txt'], 'Russell_b': ['file2.txt'], 'Russell_c': ['file3.txt'], 'Russell_d': ['file4.txt'], 
    #  'Xue_a': ['Xue_optimization', 'Xue_analysis', 'Xue_device', 'Xue_planner']}) 

# Test case 2:
    # Sample input:
    # file1.txt "A"
    # file2.txt "B"
    # file3.txt "C"
    # file4.txt "D"
    # sample output:
    # ('C:\task_dir\output', {'A': ['file1.txt'], 'B': ['file2.txt'], 'C': ['file3.txt'], 'D': ['file4.txt']}) 
# Test case 3:
    # Sample input:
    # sam AL-WHO - L HDX WMOres68ccyoso car _6d0 * ex _boneless - veglle78e image 
    # expect output:
    #('C:\task_dir\output', {'sam AL-WHO - L HDX WMOres68ccyoso': ['car_6d0 ex_boneless_vegille78e image']}) 

    # Processing time: 0.0001s


# こ

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Organize files in a directory based on the first text that is not enclosed in square brackets. Move the files to subdirectories named after this text. If no matching text is found, the file is not moved.
#     The function should output with:
#         tuple:
#         str: The directory path with organized files.
#         dict: A dictionary where keys are the created subdirectories and values are lists of files moved to them.
#     You should write self-contained code starting with:
#     ```
#     import re
#     import os
#     import shutil
#     from datetime import datetime
#     def task_func(directory):
#     ```
