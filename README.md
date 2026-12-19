# iNeuBytes AI/ML Internship – Project Portfolio

**A collection of Machine Learning, Deep Learning, Computer Vision, and Natural Language Processing projects completed as part of the iNeuBytes Internship Program.**

---

## Student Information

| Field | Details |
|---|---|
| **Name** | Sayan Chowdhury |
| **Registration Number** | INBT025089 |
| **Course ID** | AIINB20926 |
| **College** | Hijli College |
| **Internship Domain** | Artificial Intelligence & Machine Learning |

---

## About This Repository

This repository contains the practical work and project implementations completed during the iNeuBytes AI/ML Internship.

The internship work is organized into three projects covering image classification using Convolutional Neural Networks, financial text sentiment classification using NLP techniques, and an AI-based customer support ticket classification and automatic routing system using BERT.

Each project folder contains its corresponding notebook, source code, documentation, and relevant results.

---

## Projects Included

### 1. RealWaste Image Classification Using CNN

**Domain:** Computer Vision | Deep Learning

This project focuses on classifying waste images into nine different categories using Convolutional Neural Networks (CNN).

**Key Work:**
- Dataset loading and preprocessing.
- Image resizing and normalization.
- Development of a baseline CNN model.
- Experiments with regularization techniques and data augmentation.
- Comparison of different optimizers and learning rates.
- Final CNN model development and evaluation.
- Performance analysis using classification metrics and confusion matrices.

**Project Folder:** `Task 1 - CNN/`

---

### 2. Domain-Specific Text Classification

**Domain:** Natural Language Processing (NLP)

This project focuses on sentiment classification of financial news headlines using the FinancialPhraseBank dataset.

The objective is to classify financial text into three sentiment categories: Negative, Neutral, and Positive.

**Key Work:**
- Text preprocessing and dataset preparation.
- Sentiment label encoding.
- TF-IDF feature extraction using unigram and bigram features.
- Machine Learning models: Logistic Regression and Support Vector Machine (SVM).
- Bidirectional LSTM model implementation.
- Model performance comparison using evaluation metrics and confusion matrices.

**Project Folder:** `Task 2 - NLP/`

---

### 3. AI-Based Customer Support Ticket Classification and Automatic Routing System

**Domain:** NLP | Deep Learning | BERT | Web Application

This major project aims to develop an AI-based system that automatically classifies customer support tickets into their respective categories.

A BERT-based text classification model is used to process ticket content and predict the appropriate category. A web interface allows users to submit ticket information and view the predicted classification.

**Key Work:**
- Customer support ticket dataset preparation.
- Text preprocessing and label encoding.
- BERT-based sequence classification.
- Model training and evaluation.
- Integration of the trained model with a Flask backend.
- Development of a frontend using HTML, CSS, and JavaScript.
- Integration of the frontend and backend for ticket classification.

**Hugging Face Model:** [sayan2008/customer-ticket-bert](https://huggingface.co/sayan2008/customer-ticket-bert)

**Project Folder:** `Major-Project/`

---

## Repository Structure

```text
Sayan_INBT025089_iNeuBytes/
│
├── README.md
│
├── Task 1 - CNN/
│   ├── RealWaste_CNN_Task1.ipynb
│   ├── README.md
│   └── results/
│
├── Task 2 - NLP/
│   ├── FinancialPhraseBank_Sentiment_Analysis_Task2.ipynb
│   ├── README.md
│   └── results/
│
└── Major-Project/
    ├── Customer_Support_Ticket_Classification.ipynb
    ├── Backend/
    ├── Frontend/
    └── README.md
```

*The structure above represents the intended organization of the repository. File and folder names may vary according to the actual uploaded files.*

---

## Technologies and Tools Used

- **Programming Language:** Python
- **Development Environment:** Google Colab, Jupyter Notebook
- **Machine Learning:** Scikit-learn
- **Deep Learning:** TensorFlow, Keras
- **Natural Language Processing:** TF-IDF, LSTM, BERT, Hugging Face Transformers
- **Computer Vision:** CNN, Image Processing
- **Web Development:** Flask, HTML, CSS, JavaScript
- **Data Handling:** NumPy, Pandas, Joblib
- **Version Control:** Git and GitHub

---

## How to Explore the Projects

1. Open the required project folder.
2. Read its individual `README.md` file for project-specific information.
3. Open the Google Colab Notebook (`.ipynb`) to explore the implementation.
4. Follow the instructions provided in the notebook and project documentation to reproduce the work.
5. Refer to the `results/` folder, where available, for saved outputs and evaluation results.

For the Major Project, refer to its README for backend, frontend, and model-loading instructions.

---

## Acknowledgement

I would like to express my sincere gratitude to **iNeuBytes** for providing the opportunity to work on these Artificial Intelligence and Machine Learning projects.

This internship helped me gain practical experience in Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, and the development of AI-powered applications.

---

**Submitted as part of the iNeuBytes AI/ML Internship Program.**
