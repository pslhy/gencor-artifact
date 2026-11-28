import datetime

from datetime import timedelta
import subprocess
import os
import glob
# Constants
ARCHIVE_DIR = '/tmp/archive'
def task_func(pattern):
    # Get current date
    d = datetime.time

  # Record class to hold a single record
  # The record has a variable sized value a : float
  # The record also has an indicator, whether the record is reserved or not
  # The record has a pointer to the record before it and the record after it

  # The first record in the list should always be head and this head should point to the last record in the list as well
  # If the list becomes empty while the record is being deleted, the procedure should update the head pointer accordingly
  
  # Insertion, deletion, and search operations have O(1) time complexity for doubly linked lists

  # The class should have an insert method to insert a record into the correct place based on its value
  # The class should also have a delete method to remove a record based on its value
  # The class should have a search method to find a record based on its value
  # The class should have a print method to print all records in the list

  # If the record is marked as reserved it should not be deleted unless it is specifically called to be deleted

  # It should throw an error if a record is being tried to be deleted that is not in the list.

  # The class should support equality checks using the == operator

class Record:
    def __init__(self, value: float, reserved: bool = False):
        self.value = value
        self.reserved = reserved
        self.prev = None
        self.next = None

    def __eq__(self, other: 'Record'):
        return self.value == other.value and self.reserved == other.reserved

class DoublyLinkedList:
    def __init__(self):
        self.head = None

    def insert(self, record: Record):
        if not self.head:
            self.head = record
            self.head.prev = record
        else:
            current = self.head
            while current.next != self.head:
                current = current.next
            current.next = record
            record.prev = current
            record.next = self.head
            self.head.prev = record

    def delete(self, record: Record):
        if self.head is None:
            raise ValueError("List is empty")
        
        if record.reserved:
            return
        
        if self.head == record:
            self.head = self.head.next

        if record.prev:
            record.prev.next = record.next
        if record.next:
            record.next.prev = record.prev

        record.prev = None
        record.next = None

    def search(self, value: float):
        if self.head is None:
            return None


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Archive all files that match a particular pattern and then delete the original files.
#     Note that: This function will return the archive file path.
#     The function should output with:
#         archive_file (str): The archive file path.
#     You should write self-contained code starting with:
#     ```
#     import subprocess
#     import os
#     import glob
#     # Constants
#     ARCHIVE_DIR = '/tmp/archive'
#     def task_func(pattern):
#     ```
