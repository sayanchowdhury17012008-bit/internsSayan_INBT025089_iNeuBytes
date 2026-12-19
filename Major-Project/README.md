# Major Project: AI-Based Customer Support Ticket Classification and Automatic Routing System

## 1. Project Overview

This project focuses on developing an AI-based system for automatically classifying customer support tickets into their respective categories using Natural Language Processing (NLP) and Deep Learning techniques.

The system uses a BERT-based text classification model to understand customer ticket content and predict the appropriate category.

A web application developed using Flask provides an interface where users can enter ticket information and receive the predicted classification.

## 2. Dataset Description

The project uses a customer support ticket dataset containing ticket-related information.

The dataset is used for preparing and training a text classification model that can identify the appropriate category of a customer support ticket based on its content.

## 3. Technologies and Libraries Used

- Python
- Google Colab
- Pandas
- NumPy
- Scikit-learn
- TensorFlow
- Keras
- Hugging Face Transformers
- BERT
- Flask
- HTML
- CSS
- JavaScript
- Joblib

## 4. Model Description

The project uses a **BERT-based Sequence Classification Model**.

BERT (Bidirectional Encoder Representations from Transformers) is a transformer-based language model that helps understand the contextual meaning of text.

The model processes customer support ticket information and predicts its corresponding category.

**Hugging Face Model Repository:**

[sayan2008/customer-ticket-bert](https://huggingface.co/sayan2008/customer-ticket-bert)

## 5. Project Workflow

The project was completed through the following stages:

### Part A: Dataset Preparation
- Loading the customer support ticket dataset.
- Dataset inspection and exploration.
- Text preprocessing.
- Label encoding.
- Preparation of data for model training.

### Part B: BERT Model Development
- Loading the pretrained BERT tokenizer.
- Preparing text inputs for the model.
- Fine-tuning the BERT-based classification model.
- Model training and evaluation.
- Saving the trained model and tokenizer to Hugging Face.

### Part C: Web Application Development
- Development of the Flask backend.
- Integration of the BERT classification model.
- Creation of the frontend using HTML, CSS, and JavaScript.
- Development of a ticket submission interface.
- Displaying the predicted ticket category.

## 6. Web Application Components

### Backend
The backend is developed using Flask and handles:
- Receiving customer ticket information.
- Processing prediction requests.
- Loading the BERT model and tokenizer.
- Generating ticket category predictions.
- Returning prediction results.

### Frontend
The frontend is developed using:
- HTML for webpage structure.
- CSS for styling and layout.
- JavaScript for client-side interactions.

The interface allows users to enter a ticket subject and description and view the predicted category.

## 7. Repository Contents

- `Customer_Support_Ticket_Classification.ipynb` – Main notebook containing dataset preparation, BERT model development, training, and evaluation.

- `Backend/` – Contains the Flask application, model-related supporting files, and backend dependencies.

- `Frontend/` – Contains the HTML, CSS, and JavaScript files used to build the web interface.

- `label_encoder.pkl` – Saved label encoder used for category label handling.

- `requirements.txt` – Python dependencies required for the application.

## 8. How to Run the Project

### Step 1: Clone the Repository

```bash
git clone https://github.com/sayanproject2008-beep/customer-ticket-classification.git
```

### Step 2: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 3: Configure the Model

The application uses the model repository hosted on Hugging Face:

https://huggingface.co/sayan2008/customer-ticket-bert

Ensure that the model repository is accessible and the required dependencies are installed.

### Step 4: Run the Flask Application

Run the backend Python application:

```bash
python app.py
```

### Step 5: Open the Web Application

Open the local application in your browser using:

```text
http://127.0.0.1:5000
```

Follow the application interface to enter a customer support ticket and view its predicted category.

*Note: The backend filename and execution command should match the actual file included in the Backend folder.*

## 9. Conclusion

This major project demonstrates the application of BERT-based Natural Language Processing for customer support ticket classification.

By combining a transformer-based text classification model with a Flask web application, the project provides practical experience in Deep Learning, model integration, backend development, and frontend development.

The system demonstrates how AI-based text classification can assist in organizing customer support requests and supporting automated ticket routing workflows.

---

**Project:** AI-Based Customer Support Ticket Classification and Automatic Routing System  
**Model:** BERT  
**Internship:** iNeuBytes AI/ML Internship  
**Student:** Sayan Chowdhury  
**Registration Number:** INBT025089  
**College:** Hijli College
