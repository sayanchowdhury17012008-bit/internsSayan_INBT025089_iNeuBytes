# Task 2: Domain-Specific Text Classification

## 1. Project Overview

This project focuses on domain-specific sentiment classification using Natural Language Processing (NLP) techniques.

The main objective is to analyze financial news headlines and classify their sentiment into three categories: Negative, Neutral, and Positive.

## 2. Dataset Description

The project uses the **FinancialPhraseBank Dataset**, which contains financial news sentences annotated with sentiment labels.

The dataset consists of three sentiment categories:

- Negative
- Neutral
- Positive

The dataset is used to train and evaluate different Machine Learning and Deep Learning models for financial sentiment classification.

## 3. Technologies and Libraries Used

- Python
- Google Colab
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- TensorFlow
- Keras
- NLTK

## 4. Project Workflow

The project was completed through the following stages:

### Part A: Data Preparation and Preprocessing
- Dataset loading and inspection.
- Handling text encoding issues.
- Duplicate handling.
- Sentiment label encoding.
- Preparation of training, validation, and test datasets.

### Part B: Machine Learning-Based Text Classification
- Text feature extraction using TF-IDF.
- Unigram feature representation.
- Unigram and bigram feature representation.
- Logistic Regression model implementation.
- Support Vector Machine (SVM) implementation.
- Model evaluation and comparison.

### Part C: Deep Learning-Based Text Classification
- Development of a Bidirectional LSTM model.
- Text sequence preparation.
- Model training and validation.
- Performance evaluation and comparison with Machine Learning models.

## 5. Models Implemented

The following models were implemented:

1. Logistic Regression
2. Support Vector Machine (SVM)
3. Bidirectional Long Short-Term Memory (BiLSTM)

## 6. Evaluation Metrics

The models were evaluated using:

- Accuracy
- Precision
- Recall
- F1-score
- Confusion Matrix
- Training Time

The performance of the implemented models was compared to understand their effectiveness in financial sentiment classification.

## 7. Repository Contents

- `FinancialPhraseBank_Sentiment_Analysis_Task2.ipynb` – Main notebook containing dataset preparation, text preprocessing, feature extraction, model development, training, and evaluation.

- `NLP_Results.pdf` – Project results and evaluation outputs.

## 8. How to Run the Project

1. Open the notebook in Google Colab.
2. Load the FinancialPhraseBank dataset.
3. Execute the notebook cells sequentially.
4. Follow the preprocessing and model training steps.
5. Review the model evaluation metrics and comparison results.

## 9. Conclusion

This project demonstrates the application of Natural Language Processing and Deep Learning techniques for financial sentiment classification.

By comparing traditional Machine Learning models with a Bidirectional LSTM model, the project provides practical experience in text preprocessing, feature extraction, model development, and performance evaluation.

---

**Project:** Domain-Specific Text Classification  
**Dataset:** FinancialPhraseBank  
**Internship:** iNeuBytes AI/ML Internship  
**Student:** Sayan Chowdhury  
**Registration Number:** INBT025089
