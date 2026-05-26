# 📊 StreamWorks Media — End-to-End Churn Prediction & Retention Analytics

## 🚀 Project Overview
This repository contains an end-to-end predictive analytics and data engineering project designed to address subscriber attrition for StreamWorks Media. Moving beyond historical reporting, this solution integrates Python machine learning pipelines with an interactive Power BI business intelligence dashboard to isolate behavioral churn drivers, calculate revenue at risk, and deliver automated risk segmentation for immediate business intervention.


## 📈 Key Business Insights & Impact
Systemic Churn Rate: Identified a 23.1% overall subscriber churn rate, mapping a high-priority retention bottleneck.
Revenue Protection: Pinpointed 19 immediate, high-risk customer targets, explicitly quantifying £198+ in revenue leakage risk needing targeted retention campaigns.
Primary Churn Drivers: Discovered through exploratory analysis and feature correlations that customer support complaints, subscription tenure, and monthly watch behaviour were the strongest statistical indicators of churn.
Proactive Strategy: Shifted company strategy from expensive, blanket marketing campaigns to highly focused, data-backed interventions for high-risk cohorts.



## 🛠️ Technical Tech Stack & Architecture
Data Engineering & EDA: Python, Pandas, NumPy, Matplotlib, Seaborn
Machine Learning Pipelines: Scikit-learn, XGBoost, Imbalanced-learn (SMOTE)
Model Tuning: Stratified 5-Fold Cross-Validation, GridSearchCV
Business Intelligence: Power BI Desktop, Advanced DAX, Power Query, Star Schema Modeling
Database Auditing: SQL (MySQL Workbench)


## 🧠 Machine Learning Pipeline & Performance

### 1. Feature Engineering & Class Imbalance
Real-world subscriber datasets suffer from heavy class imbalances (77% Retained vs. 23% Churned). 
To prevent predictive bias, the pipeline evaluates and implements Synthetic Minority Over-sampling Technique (SMOTE)alongside stratified training splits.

### 2. Model Evaluation
Four classification algorithms were developed, hyper-tuned, and benchmarked using ROC-AUC, Macro F1-score, and Churn Recall:
Logistic Regression: Tuned to deliver 60% Churn Recall (optimized to capture 3 out of every 5 churners aggressively).
Support Vector Machine (SVM): Selected as the baseline production model, yielding a balanced ROC-AUC score of 0.60 and a Macro F1-score of 0.57.
Random Forest & XGBoost: Benchmarked for non-linear tree splits.

### 3. Engagement Boundary Validation
Developed a Linear Regression framework to predict customer watch hours against subscriber metadata. The model returned an R^2 Score of -0.0100 (RMSE: 23.425, MAE: 20.422), providing statistical proof that user engagement patterns are distributed non-linearly, justifying the use of complex, non-linear classification kernels (e.g., SVM with RBF kernel).



## 📊 Dashboard Architecture & Storytelling
The engineered Power BI Dashboard is divided into logical diagnostic layers:
1. Executive KPI Overview: Real-time tracking of overall churn rates, total subscriber exposure, and active revenue leakage metrics.
2. Customer Diagnostics & Risk Matrix: An operational matrix filtering active accounts by model churn probability, isolating the 19 critical users requiring customer success team overrides.
3. Behavioral Cohort Trends: Interactive visual scatter plots mapping watch time fluctuations, subscription tenure lifecycles, and complaint histories.



## 📂 Repository Structure
```text
├── data/streamworks_data_csv               # Mock or anonymized subscriber dataset
├── churn_prediction.ipynb/             # Jupyter Notebooks covering EDA, SQL Audits, and Model Training
├── models/all png_files              # Saved serialized model objects (.pkl)
├── dashboard_1_2/             # Power BI Desktop file (.pbix) and dashboard screenshots
├── src/                   # Production-ready Python pipeline scripts (.py)
└── README.md              # Project documentation
