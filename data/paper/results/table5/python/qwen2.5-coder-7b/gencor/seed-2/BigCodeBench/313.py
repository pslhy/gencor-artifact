
from datetime import timedelta
import re
import os
import shutil
from datetime import datetime
def task_func(directory):
    base_path = os.path.abspath(directory)
    results = []
    moved_files = {}
    
    def get_key(filename):
        match = re.search(r'[^[]*\b(\w+)\b[^[]*', filename)
        return match.group(1) if(match != None and match.group(1) != 'from' and match.group(1) != 'to' and match.group(1) != 'date' and match.group(1) != 'time' and match.group(1) != 'format' and match.group(1) != 'path' and match.group(1) != 'home' and match.group(1) != 'user' and match.group(1) != 'system' and match.group(1) != 'file' and match.group(1) != 'directory' and match.group(1) != 'folder' and match.group(1) != 'name' and match.group(1) != 'title' and match.group(1) != 'subject' and match.group(1) != 'content' and match.group(1) != 'body' and match.group(1) != 'data' and match.group(1) != 'info' and match.group(1) != 'metadata' and match.group(1) != 'statistics' and match.group(1) != 'log' and match.group(1) != 'error' and match.group(1) != 'warning' and match.group(1) != 'debug' and match.group(1) != 'info' and match.group(1) != 'trace' and match.group(1) != 'profile' and match.group(1) != 'test' and match.group(1) != 'benchmark' and match.group(1) != 'report' and match.group(1) != 'summary' and match.group(1) != 'index' and match.group(1) != 'table' and match.group(1) != 'chart' and match.group(1) != 'graph' and match.group(1) != 'picture' and match.group(1) != 'image' and match.group(1) != 'photo' and match.group(1) != 'video' and match.group(1) != 'audio' and match.group(1) != 'sound' and match.group(1) != 'clip' and match.group(1) != 'track' and match.group(1) != 'playlist' and match.group(1) != 'queue' and match.group(1) != 'history' and match.group(1) != 'queue' and match.group(1) != 'favorites' and match.group(1) != 'downloads' and match.group(1) != 'documents' and match.group(1) != 'pictures' and match.group(1) != 'images' and match.group(1) != 'photos' and match.group(1) != 'videos' and match.group(1) != 'audios' and match.group(1) != 'sounds' and match.group(1) != 'clips' and match.group(1) != 'tracks' and match.group(1) != 'playlists' and match.group(1) != 'queues' and match.group(1) != 'histories' and match.group(1) != 'favorites' and match.group(1) != 'temp' and match.group(1) != 'cache' and match.group(1) != 'log' and match.group(1) != 'error' and match.group(1) != 'warning' and match.group(1) != 'debug' and match.group(1) != 'info' and match.group(1) != 'trace' and match.group(1) != 'profile' and match.group(1) != 'test' and match.group(1) != 'benchmark' and match.group(1) != 'report' and match.group(1) != 'summary' and match.group(1) != 'index' and match.group(1) != 'table' and match.group(1) != 'chart' and match.group(1) != 'graph' and match.group(1) != 'picture' and match.group(1) != 'image' and match.group(1) != 'photo' and match.group(1) != 'video' and match.group(1) != 'audio' and match.group(1) != 'sound' and match.group(1) != 'clip' and match.group(1) != 'track' and match.group(1) != 'playlist' and match.group(1) != 'queue' and match.group(1) != 'history' and match.group(1) != 'queue' and match.group(1) != 'favorites' and match.group(1) != 'downloads' and match.group(1) != 'documents' and match.group(1) != 'pictures' and match.group(1) != 'images' and match.group(1) != 'photos' and match.group(1) != 'videos' and match.group(1) != 'audios' and match.group(1) != 'sounds' and match.group(1) != 'clips' and match.group(1) != 'tracks' and match.group(1) != 'playlists' and match.group(1) != 'queues' and match.group(1) != 'histories' and match.group(1) != 'favorites' and match.group(1) != 'temp' and match.group(1) != 'cache' and match.group(1) != 'log' and match.group(1) != 'error' and match.group(1) != 'warning' and match.group(1) != 'debug' and match.group(1) != 'info' and match.group(1) != 'trace' and match.group(1) != 'profile' and match.group(1) != 'test' and match.group(1) != 'benchmark' and match.group(1) != 'report' and match.group(1) != 'summary' and match.group(1) != 'index' and match.group(1) != 'table' and match.group(1) != 'chart' and match.group(1) != 'graph' and match.group(1) != 'picture' and match.group(1) != 'image' and match.group(1) != 'photo' and match.group(1) != 'video' and match.group(1) != 'audio' and match.group(1) != 'sound' and match.group(1) != 'clip' and match.group(1) != 'track' and match.group(1) != 'playlist' and match.group(1) != 'queue' and match.group(1) != 'history' and match.group(1) != 'queue' and match.group(1) != 'favorites' and match.group(1) != 'downloads' and match.group(1) != 'documents' and match.group(1) != 'pictures' and match.group(1) != 'images' and match.group(1) != 'photos' and match.group(1) != 'videos' and match.group(1) != 'audios' and match.group(1) != 'sounds' and match.group(1) != 'clips' and match.group(1) != 'tracks' and match.group(1) != 'playlists' and match.group(1) != 'queues' and match.group(1) != 'histories' and match.group(1) != 'favorites' and match.group(1) != 'temp' and match.group(1) != 'cache' and match.group(1) != 'log' and match.group(1) != 'error' and match.group(1) != 'warning' and match.group(1) != 'debug' and match.group(1) != 'info' and match.group(1) != 'trace' and match.group(1) != 'profile' and match.group(1) != 'test' and match.group(1) != 'benchmark' and match.group(1) != 'report' and match.group(1) != 'summary' and match.group(1) != 'index' and match.group(1) != 'table' and match.group(1) != 'chart' and match.group(1) != 'graph' and match.group(1) != 'picture' and match.group(1) != 'image' and match.group(1) != 'photo' and match.group(1) != 'video' and match.group(1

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
