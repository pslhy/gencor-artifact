import fileinput
import importlib

from datetime import timedelta
import os
import glob
from pathlib import Path
import zipfile
def task_func(source_directory, target_directory, zip_name):
    # Raise OSError if source_directory does not exist
    if not os.path.exists(source_directory):
        raise OSError("Source directory does not exist")
    # Get the list of files with valid extensions
    file_list = [fileinput.filename for fileinput in glob.glob(f"{source_directory}/**/*.txt({source_directory}/**/*.docx*', '{source_directory}/**/*.xlsx*', '{source_directory}/**/*.csv")
    # Create the zip file
    if fileinput.isstdin or fileinput.filename.startswith(".") or fileinput.filename.startswith("" or fileinput.filename.startswith("~)" or fileinput.filename.startswith("/." or fileinput.filename.startswith("/~/") or fileinput.filename.startswith("/$") )
        # Increment the invalid_files counter
        + 1
    #     with zipfile.ZipFile(target_directory / zip_name, "w") as zf:
    #         # Add the files to the zip file
    #         zf.write(source_directory / f.name)
    #         # Set the compression method
    #         zf.compression = zipfile.ZIP_DEFLATED
    #     # Return the full path to the created zip file
    #     return str(target_directory / zip_name)
    # else:
    #     raise OSError("Not a valid file type to be compressed")
    # file_list = [f"{source_directory}/**/*.txt({source_directory}/**/*.docx*', '{source_directory}/**/*.xlsx*', '{source_directory}/**/*.csv")
    # with zipfile.ZipFile(target_directory / zip_name, "w") as zf:
    #     for file in file_list:
    #         zf.write(source_directory / file.name)
    #     zf.compression = zipfile.ZIP_DEFLATED
    # return str(target_directory / zip_name)
    for file in fileinput.input(glob.glob(f"{source_directory}/**/*.txt)){source_directory}/**/*.docx*', '{source_directory}/**/*.xlsx*', '{source_directory}/**/*.csv')):          zf.write(source_directory / file.name)          zf.compression = zipfile.ZIP_DEFLATED        return str(target_directory / zip_name)  if fileinput.isstdin or fileinput.filename.startswith(". in_ or fileinput.filename.startswith("~/') or fileinput.filename.startswith("/~\   
    # file_list = [fileinput.filename for fileinput in glob.glob(f"{source_directory}/**/*.txt({source_directory}/**/*.docx*', '{source_directory}/**/*.xlsx*', '{source_directory}/**/*.csv")
    #     with zipfile.ZipFile(target_directory / zip_name, "w") as zf:
    #         # Add the files to the zip file
    #         zf.writestr(f.name, compress_type=zipfile.ZIP_DEFLATED)
    #     # Return the full path to the created zip file
    #     return str(target_directory / zip_name)
    # else:
    #     raise OSError("Not a valid file type to be compressed")
    importlib.invalidate_caches()
    
    
    

    
    
    
    

    
    
    
    
    
    
    
    
    
    
    

    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Zip files with certain extensions from a source directory and save it as a zip file saved to a target directory.
#     Note that: The valid extensions are: ['.txt', '.docx', '.xlsx', '.csv'].
#     The function should raise the exception for: OSError: If the source_directory does not exist.
#     The function should output with:
#         str: The full path to the created zip file in the format "/path/to/target_directory/zip_name.zip".
#     You should write self-contained code starting with:
#     ```
#     import os
#     import glob
#     from pathlib import Path
#     import zipfile
#     def task_func(source_directory, target_directory, zip_name):
#     ```
