#-----------------------------------------------------------------------------
# Name:        KBot.NLP (assignment.py)
# Purpose:     A desktop text summarizer. Paste in long text and it returns
#              the key sentences, chosen by the LexRank algorithm.
#
# Author:      Karim Nasereddin
# Created:     2024 (high school Computer Science final project)
#-----------------------------------------------------------------------------
#
#Features Added:
#   Two functioning Screens
#   Scrollable Text Boxes
#   GUI Window that is Interactive
#   Sentence Counter
#   LexRank Summarizer
#   NLP and NLTK libraries
#   ...
#-----------------------------------------------------------------------------

import tkinter as tk
from tkinter.scrolledtext import ScrolledText

# A GUI interface for the user
import nltk
import nltk;nltk.download('punkt')
# NLTK to help digest and consume words and text 

# A parser takes the list of tokens from the tokenizer and turns it into an abstract syntax tree
from sumy.parsers.plaintext import PlaintextParser
# Tokenizer Breaks a stream of text into tokens, usually by looking for whitespace (tabs, spaces, new lines).
from sumy.nlp.tokenizers import Tokenizer
# Sumy is a library bank  that is filled with a bunch algorithms to summarize text.
from sumy.summarizers.lex_rank import LexRankSummarizer as Summarizer
# A stemmer is to reduce an inflected word down to its word stem.
from sumy.nlp.stemmers import Stemmer


# Spacy is a pre-trained NLP
import spacy
#This allows us to identify the most common words that are often useful to filter out (i.e. STOP_WORDS) as well as the punctuation (i.e. punctuation).
# The nlargest function is used to extract a percentage of the  important sentences.
from spacy.lang.en.stop_words import STOP_WORDS
from string import punctuation
from heapq import nlargest

Language = "English"
sentenceCount = 3

# SUMMARY COMMAND BUTTON FUNCTION
def buttonClick():
    # Get userInput and summarize it using LexRank Summarizer Function
    user_input = userInput.get("1.0", "end-1c")
    summarized_text = summarizerFunc(user_input)
    # Change states of the UserOutput Box to paste summarized text and delete any previous words from before
    userOutput.config(state='normal')
    userOutput.delete("1.0", tk.END)
    userOutput.insert(tk.END, summarized_text)
    userOutput.config(state='readonly')

# ABOUT ME BUTTON FUNCTION
def aboutMe():
    global window # Main window 
    window.withdraw()  # Hide the main window
    about_window = tk.Tk()  # Create a new top-level window
    about_window.title("About Me")
    # Create a text widget with wrapping 
    about_text = tk.Text(about_window, wrap=tk.WORD) 
    # Set the text for the about page
    about_text.insert(tk.END, "Welcome to Kbot.NLP, your ultimate tool for effortless text summarization!\n\n"
                       "Kbot.NLP is designed to transform lengthy documents into concise and clear summaries, helping you save time and quickly grasp the essential information.\n\n"
                       "Whether you're a student, professional, or just someone who deals with a lot of text, Kbot.NLP is here to make your life easier.\n\n"
                       "Thank you for choosing Kbot.NLP. We are committed to continually improving our tool and welcome any feedback or suggestions you may have.\n\n"
                       "Explore the future of text summarization with Kbot.NLP today!")
    # Make the text widget read-only
    about_text.config(state=tk.DISABLED)
    # Pack the text widget into the window
    about_text.pack(expand=True, fill=tk.BOTH)
    # Add a button to close the window
    closeButton = tk.Button(about_window, text="Close", command=about_window.destroy)
    closeButton.pack(pady=10)


#  def buttonClick():
#     user_input = userInput.get("1.0", "end-1c")
#     try:
#         sentenceCount = int(sentenceInput.get("1.0", "end-1c"))
#         summarized_text = summarizerFunc(user_input, sentenceCount)
#         userOutput.config(state='normal')
#         userOutput.delete("1.0", tk.END)
#         userOutput.insert(tk.END, summarized_text)
#         userOutput.config(state='readonly')
#     except ValueError:
#         userOutput.config(state='normal')
#         userOutput.delete("1.0", tk.END)
#         userOutput.insert(tk.END, "Please enter a valid number for sentence count.")
#         userOutput.config(state='readonly')

# LEX SUMMARIZER FUNCTION
def summarizerFunc(user_input):
    # break down the given text into readable lists for the code to read.
    parser = PlaintextParser.from_string(user_input, Tokenizer("english"))
    lex_summarizer = Summarizer()
    # Use the LexRank scoring text summarization method for the summarizer ( many other methods such as Luhn Sum)
    summary = lex_summarizer(parser.document,3)
    summaryList = [str(sentence) for sentence in summary]
    result = ' '.join(summaryList)
    return result 

def textAnalyzer():
    nlp = spacy.load('en_core_web_sm')
    doc = nlp(userInput)
    allData = [('Token:{},\n lemma:{}'.format(token.text,token.lemma_)) for token in doc]
    return allData


# ALL WINDOW TKINTER FUNCTIONS
window = tk.Tk()
window['bg'] = "#f7cc7c"

# Titles and Text
label = tk.Label(text="Please Input your Text above, and press enter!")
label.place(relx=0.2, rely=0.5, anchor='s')
descp = tk.Label(text="Place long essay/pargraph here")
descp.place(relx=0.38, rely=0.3, anchor='s')

# Buttons and Text Boxes
userInput = ScrolledText(window, width=50, height=10, font=('Arial 12'))
userInput.place(relx=0.2, rely=0.2, anchor='n')
userOutput = ScrolledText(window, width=50, height=10, font=('Arial 12'), state='disabled')
userOutput.place(relx=0.2, rely=0.5, anchor='n')
sentenceInput = ScrolledText(window, width=15, height=3, font=('Arial 12'))
sentenceInput.place(relx=0.2, rely=0.1, anchor='n')
sentenceInputLabel = tk.Label(text="Number of Sentences:")
sentenceInputLabel.place(relx=0.2, rely=0.05, anchor='n')
aboutButton = tk.Button(window, text="About Me", command=aboutMe)
aboutButton.pack()


button = tk.Button(window, text="Press Me", command=buttonClick)
button.pack()

userInput.bind("<Return>", buttonClick)

window.mainloop()



# Pip install sumy
# Pip install nltk
# Pip install stemming
# Pip install spacy 
# Pip install lexrank
