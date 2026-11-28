import wordcloud
import textwrap

from datetime import timedelta
import re
import nltk
from gensim.models import Word2Vec
# Constants
ALPHANUMERIC = re.compile('[\W_]+')
def task_func(texts, stopwords=None):
    # Load stopwords if not provided
    if stopwords is None:
        stopwords = nltk.corpus.stopwords.words('english')
        
    # Clean and tokenize texts
    texts = [nltk.word_tokenize(ALPHANUMERIC.sub(' ', text_to_cleaned_lower_case_wtih_stripped_non_alphanumeric_and_stopwords_as_a_whole_text_line
        
        # Clean and tokenize each text
        # Lowercased, remove non-alphanumeric characters, strip accordingly, split by space, and remove stop words 
         = [wordcloud 

    # Clean text
    --------
    
    # Remove hyphens just before an 's'
    textwrap 

    # Clean text
    --------
    
    # Remove hyphens just before an 's'
    textwrap 

    # Clean text
    --------
    
    # Convert non-alphanumeric characters to spaces
    textwrap 

    # Clean text
    --------
    
    # Remove hyphens just before an 's'
    textwrap 

    # Clean text
    --------
    
    # Remove non-alphanumeric characters except spaces and convert to lowercase
    textwrap 

    # Clean text
    --------
    
    # Remove non-alphanumeric characters except spaces and convert to lowercase
    textwrap 

    # Clean text
    --------
    # Remove non-alphanumeric characters except spaces, lowercased, and take out stopwords as well.
    textwra


# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Generate word vectors from a list of texts using the gensim Word2Vec model and nltk.corpus.stopwords. The texts are first cleaned by removing all non-alphanumeric characters except space, lowercased, and stop words are removed.
#     The function should output with:
#         Word2Vec: A trained Word2Vec model.
#     You should write self-contained code starting with:
#     ```
#     import re
#     import nltk
#     from gensim.models import Word2Vec
#     # Constants
#     ALPHANUMERIC = re.compile('[\W_]+')
#     def task_func(texts, stopwords=None):
#     ```
