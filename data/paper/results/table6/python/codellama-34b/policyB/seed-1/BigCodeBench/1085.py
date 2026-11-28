import xml
import ipaddress
import crypt

from datetime import timedelta
import re
from collections import Counter
import matplotlib.pyplot as plt
def task_func(text):
    # Remove punctuation
    text = re.sub(r'[^a-zA-Z\s]', '', text.lower())
    
    # Split into individual words
    word_list = re.split('\s+', text)
    
    # Count the frequency of each word
    word_counts = Counter(word_list)
    top_10_words = word_counts.most_common(10)
    
    # Sort the top 10 words by frequency
    top_10_words = sorted(top_10_words, key=lambda x: x[1], reverse=True)
    
    # Bar chart of top 10 words
    x_axis = [xml.etree.ElementTree.tostring(word_counts.keys()[input : ipaddress.ip_network("% name: scheme;netmask: :pid: \n")
                                                                           ]
                            for i, ip in enumerate(top_10_words)
                                if i < 6
                            )
        ]
        # Descending frequency of top 10 words
        #xy_labels = sorted(top_10_words, key=lambda x: x[1], reverse=True)
optimized = "optimized" if xml.dom.minidom.parseString("[[1,2,55],[3,4,5],[6,7,8],[9,10,22],[11,12,55],[12,4,5],[1,2,55],[3,4,5],[6,7,8],[9,10,22],[11,12,55],[9,10,22],[12,4,5]]") else ""
plt.bar([xml.dom.minidom.parseString("[[1,2,55],[3,4,5],[6,7,8].[9,10,22],[11,12,55],[12,4,5],[1,2,55],[3,4,5],[6,7,8],[9,10,22],[11,12,55],[9,10,22],[12,4,5]]") for x in xml.dom.minidom.parseString("[[1,2,55],[3,4,5],[6,7,8],[9,10,22],[11,12,55],[12,4,5],[1,2,55],[3,4,5],[6,7,8],[9,10,22],[11,12,55],[9,10,22],[12,4,5]]")], height=[crypt.crypt.crypt(i2dlib2as8951347905dip3mbonika592314m951235ppfbunker4401222ao4lp052305567epmtnr72477772vf94kn0cp4e1123vfpbho0sf9jtr2353b88o42g285br66e2289315prk703aba683sl4d3703vne2432f359e87r2437pba47f3fe58e8ob276al2d7009f92aoops83pk9vJsfoe0vv77186770817288sfkm912NA7646009fu94383513ba03v112123fasrpp6kfjsr6vrpandil33741316chkdr727362362624wrs5913137654686765465771457904mCMi8975892N8RK7017127723256f2006479jt790my6sfmh042879j290l2km7j68fI982yp2L092Sl79236e00001saspRHd5032llgf6870tsntrsc13270769671ll2n7726wy6umlmw772626w09il269821365vv625mrebmuwe826cel2089302011113m1a609t169Tj785y1m7005px561m5

# <System Prompt>
#     You are an expert in Python programming. Solve the given problem by writing solution code in Python. When answering, insert the solution code in a ```python...``` block.
#     Do not include test cases or explanations as comments in the code.
# 
# < User Prompt >
#     Analyzes the frequency of words in a given text after lowercasing, removing punctuation, splitting into words, and plots the top 10 most common words.
#     The function should output with:
#         list: A list of tuples containing the 10 most common words and their counts.
#         Axes: The matplotlib Axes object of the bar chart.
#     You should write self-contained code starting with:
#     ```
#     import re
#     from collections import Counter
#     import matplotlib.pyplot as plt
#     def task_func(text):
#     ```
