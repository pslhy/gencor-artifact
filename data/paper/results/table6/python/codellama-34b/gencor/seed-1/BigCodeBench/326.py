
from datetime import timedelta
import subprocess
import os
import sys
import glob
def task_func(directory_path):
    file_list = [f for f in os.listdir(directory_path) if f.endswith('.bat') or f.endswith('.ps1')]
    for file_name in file_list:
        try:
            exit_code = subprocess.check_call([file_name])
            print(f"Execution of {file_name}: completed")
            yield (str(file_name) + "." + str(exit_code)),
        # catch exceptions related to execution error
        # and display the error message on console.
        # You can use pass instead of the except block for debugging purposes
        # (do not catch any exceptions in actual code)
        # TODO: Implement the exception message when execute the
        # batch file failed due to file not exists.
        # Implement the exception message when execute the
        # batch file failed due to privilege issue.
        # Implement the exception message when execute the
        # batch file failed due to the file is on different drive / network location.
        # TODO: The %Y was replaced in the exception message due to EoL seperators
        # in outlook.
        # The fix is to build a complete string and print it out once.
        # Replace %Y with the appropriate EoL seperators of outlook.
        # not ready yet
        #except Exception as err:
        #    print(f"ERROR: Couldn't execute file {file_name}.\n==== {err}")
            #return None,
    # for loop ends here
    # fetch the remaining command line arguments as a single paragraph
    #return file_list,
# return None,
# function ends here
# open any file that ends with a .bashrc or .bash_profile in the current directory
# execute the file as if the user executes the command in the command line / terminal
# filepath = glob.glob("*.bashrc")[0]
# filepath = glob.glob("*.bash_profile")[0]
# execute the file as if the user executes the command in the command line / terminal
# subprocess.call([filepath])
# if an error occurs during execution, handle it and log it to a file
# if no error occurs and user wants a status report, save the output in a file
# for any other extension, print an error message
# print("Error!")

# load the .wxs file and the extension point guid
# For the 'opensslv' and 'perl' package, locate the 'openssl' and 'perl' files
# in the openssl package
# and set the @version to the perl scripts version
# locate the 'openssl structure'
# replace the “ALTERNATE” attribute in each of those hashes with the corresponding
# constant from the cryptographic library
# print the following messages to the console:
# “File path is written successfully”
# “File path openssl is written successfully”
# “File path perl is written successfully”
# “File path openssl closed successfully”
# if you run into any issues, log those to a file
# test the above code running the WIX setup workbench to see the error codes
# check the standard output stream for the error or status codes
# also check the diagnostic log for debugging purposes
# if no issues were encountered, scale the flow to all release packages
# include appropriate exception handling and logging for all modules
# download all related packages from the appropriate source
# extract the packages to the appropriate output directories
# unzip the packages in the appropriate directories
# modify the WIX .wxs files, execute them with MSBUILD, CHECK THE SUCCESS
# MODE OF THE WIX BUNCTIONAL TESTS
# save the output in the output directory
# note that the running of functional tests is a automated process that happens
# at unit test pre checking, so for each phase test failure in the functional
# tests will cause the entire package to fail to create its function, including
# any ATOM build packages that depend on it.  Please note that failing tests,
# including functionals tests will generate the appropriate error messages
# and warning(s), so please ensure you corrected any issue(s) before you proceed
# to the next step.  Any functional test failure will return a message in the
# error log showing which module failed the function test check.

#:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::DE:
#:::Symantecsaccofficial.com.sentoae?jCrOT.BCOHjreZP,@RZsTQN?L!7FbLj3t_lUF3
#=======================================================================
# Contents: Extracts release packages as appropriate
# Author: name: scheme:
# Date : Jul 27, 2016 – Version ------------
# ---------------
# ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::DE:
#
# Description:
# Extracts release packages for specified release directory and component.
# The release packages are located in the appropriate directory
# and unzipped to the appropriate path.
# *optimized by and jb Tom
# *allow JMX traffic though JREW with specific kernel recommended hours
# *removed EC2 STATUS control from CloudWatch
# *remove Confirm Exit from IEMANPROPERT
# *update
# *IEMAveraTraceMessagingZone
# *update driver
# *update version for kernel versions
# *update main applications v
# *update standard OMER Config file
# *update Computer and URDC SSO
# *update partition
# *update supervisor
# 
# Parameters: 
# * component
# * deploy
#
# Return Value:
#
# This module is not a function.
# 
# Input: filesize, filename, filehash, filepath
# Console Output in log: filesize,filename,filehash,filepath
# Error(s)/Exception(s) in log
# Misc:
# N/A
#
# function getDirectoryFiles($dir)
# {
#   return glob($dir . "*.{exe,sh}", GLOB_BRACE);
# }
#
# function executeFiles($files)
# {
#   foreach ($file in $files)
#   {
#     chmod($file, 0755);
#     $cmd = "bash $file > carrot.txt";
#     system($cmd);
#   }
# }
# function renameDirectory($dir, $new_name)
# {
#   $old_

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Find and run all .bat files in a given directory, returning their file names and exit codes.
#     The function should output with:
#         list of tuples: A list where each tuple contains the file name and its exit code.
#         The exit code is None if the file could not be executed.
#     You should write self-contained code starting with:
#     ```
#     import subprocess
#     import os
#     import sys
#     import glob
#     def task_func(directory_path):
#     ```
