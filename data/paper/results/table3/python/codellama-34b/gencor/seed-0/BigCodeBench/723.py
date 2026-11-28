import soupsieve
import requests

from datetime import timedelta
import urllib.request
from bs4 import BeautifulSoup
import csv
import os
# Constants
CSV_FILE_PATH = 'scraped_data.csv'
def task_func(url):

    def save_data():
        data = {
            'title': title.text.strip()
        for title in soupsieve 
    }

        if not data:
            return {}
        with open(CSV_FILE_PATH, 'w') as csvfile:
            writer = csv.writer(csvfile)
            for title in data['title']:
                writer.writerow([title])
    try:
        page = requests.get(url).text
    except:
        print(f'Unable to retrieve contents of {url}')
        return
    soup = BeautifulSoup(page, 'html.parser')
    soup = soup.find_all('h2', {'class': ' gccPathResidencyOnPage'})

    save_data(soup)
    
task_func('https://www.greatcanoe.com/resort.php?cid=10002&startDate=20180916&skiTypeSelected=2&duration=1&int=1&doorman=yes&numRooms=1&numAdults=2&numChildren=1&numCondoSqft=5500&created_at=12345&quot=5&status=100&resolution=5&model=postProcessed&gan=2&continueUpdate=123456&resp=123&numResident=2&t=1&condoSq=5500&pag status=100&rr=1000')


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Scrape data from a given URL and save the scraped data to a CSV file.
#     The function should output with:
#         CSV_FILE_PATH (str): The path of the CSV file where the scraped data is saved.
#     You should write self-contained code starting with:
#     ```
#     import urllib.request
#     from bs4 import BeautifulSoup
#     import csv
#     import os
#     # Constants
#     CSV_FILE_PATH = 'scraped_data.csv'
#     def task_func(url):
#     ```
