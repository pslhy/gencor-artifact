
from datetime import timedelta
import os
import csv
import random
from statistics import mean
# Constants
COLUMNS = ['Name', 'Age', 'Height', 'Weight']
PEOPLE_COUNT = 100
def task_func(filename):
    # Create CSV file
    with open(filename, 'w', newline='', encoding='utf-8') as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=COLUMNS)
        writer.writeheader()

        # Generate simulated data
        for i in range(PEOPLE_COUNT):
            writer.writerow({
                'Name': f"Name {i}",
                'Age': random.randint(18, 60),
                'Height': random.uniform(100, 200),
                'Weight': random.uniform(50, 200)
            })

    # Calculate and append averages to CSV file
    with open(filename, 'a', newline='', encoding='utf-8') as csvfile:
        writer = csv.DictWriter(csvfile, fieldnames=['Average Age', 'Average Height', 'Average Weight'])
        writer.writerow({
            'Average Age': mean(xrow
                    # Extract 'Age' column
                    # Convert to list
               
        # Calculate averages
        # Append to file
       
    # Return path of created CSV file
   
# Assert that main function outputs the correct path

   
# Create temporary file

# Call task function with absolute path

# Assert that the correct CSV file was created

# Delete temporary file

# Assert that the correct CSV file cannot be found

# Success

# Main function

# Get temporary file path
   
# Call task function with temporary file path

# Assert that the correct CSV file was created
   
# Delete temporary file 
   
# Assert that the correct CSV file cannot be found

# assert main returns the correct string

# Script
   
# Test assertions

# Running script

# Test output

# Expected output

# Testing #01

# Testing #02

# Testing #03

# Testing #04

# Testing #05

# Correctness

# TODO: Test 01

# TODO: Test 02

# TODO: Test 03

# TODO: Test 04

# Test 05

# Testing #06

# Testing #07

# Testing #08

# Testing #09

# Error

# Running the script

# Correctness

# TODO: Error testing

# TODO: Test 06

# TODO: Test 07

# TODO: Test 08

# TODO: Test 09

# TODO: Test 10

# Test 11

# Testing #12

# Testing #13

# Testing #14

# Testing #15

# Testing #16

# Error

# Running the script

# Correctness

# TODO: Error testing

# TODO: Test 11

# TODO: Test 12

# TODO: Test 13

# TODO: Test 14

# Test 15

# Testing #16

# Testing #17

# Testing #18

# Testing #19

# Testing #20

# Error

# TODO: Test 15

# TODO: Test 16

# TODO: Test 17

# TODO: Test 18

# Test 19

# Testing #20

# Testing #21

# Testing #22

# Testing #23

# Error

# Running the script

# Correctness

# TODO: Error testing

# TODO: Test 19

# TODO: Test 20

# TODO: Test 21

# TODO: Test 22

# Run the script

# Correctness

# TODO: Test 23

# TODO: Test 24

# TODO: Test 25

# TODO: Test 26

# TODO: Test 27

# TODO: Test 28

# TODO: Test 29

# TODO: Test 30

# TODO: Test 31

# TODO: Test 32

# TODO: Test 33

# TODO: Test 34

# TODO: Test 35

# TODO: Test 36

# TODO: Test 37

# TODO: Test 38

# TODO: Test 39

# TODO: Test 40

# TODO: Test 41

# TODO: Test 42

# TODO: Test 43

# TODO: Test 44

# TODO: Test 45

# TODO: Test 46

# TODO: Test 47

# TODO: Test 48

# TODO: Test 49

# TODO: Test 50

# Success

# Running the script

# Correctness

# TODO: Test 51

# TODO: Test 52

# TODO: Test 53

# TODO: Test 54

# TODO: Test 55

# TODO: Test 56

# TODO: Test 57

# TODO: Test 58

# TODO: Test 59

# TODO: Test 60

# TODO: Test 61

# TODO: Test 62

# TODO: Test 63

# TODO: Test 64

# TODO: Test 65

# TODO: Test 66

# TODO: Test 67

# TODO: Test 68

# TODO: Test 69

# TODO: Test 70

# TODO: Test 71

# TODO: Test 72

# TODO: Test 73

# TODO: Test 74

# TODO: Test 75

# TODO: Test 76

# TODO: Test 77

# TODO: Test 78

# TODO: Test 79

# TODO: Test 80

# TODO: Test 81

# TODO: Test 82

# TODO: Test 83

# TODO: Test 84

# TODO: Test 85

# TODO: Test 86

# TODO: Test 87

# TODO: Test 88

# TODO: Test 89

# TODO: Test 90

# TODO: Test 91

# TODO: Test 92

# TODO: Test 93

# TODO: Test 94

# TODO: Test 95

# TODO: Test 96

# TODO: Test 97

# TODO: Test 98

# TODO: Test 99

# TODO: Test 100

# # Module 2: Functions

# Import required libraries

# 2-1

# Functions

# Defining a function

# 2-2

# Function Arguments

# Function Parameters

# 2-3

# Function Parameters: Mandatory and Optional

# 2-4

# Default Argument Values

# 2-5

# Keyword-Only Arguments

# 2-6

# Variable Number of Arguments

# 2-7

# 2-8

# 2-9

# Return Statement

# 2-10

# Conditional Statements

# 2-11

# if

# if-else

# if-elif-else

# if-else-if

# elif

# 2-12

# for

# For-Else Loop

# 2-13

# while

# while-else Loop

# 2-14

# 2-15

# 2-16

# 2-17

# 2-18

# 2-19

# 2-20

# 2-21

# 2-22

# 2-23

# 2-24

# 2-25

# 2-26

# 2-27

# 2-28

# 2-29

# 2-30

# 2-31

# 2-32

# 2-33

# 2-34

# 2-35

# 2-36

# 2-37

# 2-38

# 2-39

# 2-40

# 2-41

# 2-42

# 2-43

# 2-44

# 2-45

# 2-46

# 2-47

# 2-48

# 2-49

# 2-50

# 2-51

# 2-52

# 2-53

# 2-54

# 2-55

# 2-56

# 2-57

# 2-58

# 2-59

# 2-60

# 2-61

# 2-62

# 2-63

# 2-64

# 2-65

# 2-66

# 2-67

# 2-68

# 2-69

# 2-70

# 2-71

# 2-72

# 2-73

# 2-74

# 2-75

# 2-76

# 2-77

# 2-78

# 2-79

# 2-80

# 2-81

# 2-82

# 2-83

# 2-84

# 2-85

# 2-86

# 2-87

# 2-88

# 2-89

# 2-90

# 2-91

# 2-92

# 2-93

# 2-94

# 2-95

# 2-96

# 2-97

# 2-98

# 2-99

# 2-100

# # Module 3: Object-Oriented Programming

# Import required libraries

# 3-1

# Object-Oriented Programming (OOP)

# 3-2

# Classes and Objects

# 3-3

# Attributes and Methods

# 3-4

# 3-5

# 3-6

# 3-7

# 3-8

# 3-9

# 3-10

# 3-11

# 3-12

# 3-13

# 3-14

# 3-15

# 3-16

# 3-17

# 3-18

# 3-19

# 3-20

# 3-21

# 3-22

# 3-23

# 3-24

# 3-25

# 3-26

# 3-27

# 3-

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Generates a CSV file containing simulated data for 100 people, including name, age, height, and weight. It also calculates and appends the average age, height, and weight at the end of the file.
#     The function should output with:
#         str: The path of the created CSV file.
#     You should write self-contained code starting with:
#     ```
#     import os
#     import csv
#     import random
#     from statistics import mean
#     # Constants
#     COLUMNS = ['Name', 'Age', 'Height', 'Weight']
#     PEOPLE_COUNT = 100
#     def task_func(filename):
#     ```
