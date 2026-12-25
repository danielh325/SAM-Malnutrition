<div align="center">

# SAM Malnutrition Screening

**Two approaches to spotting severe acute malnutrition in children**

<img alt="Python" src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white">
<img alt="TensorFlow" src="https://img.shields.io/badge/TensorFlow-FF6F00?style=flat-square&logo=tensorflow&logoColor=white">
<img alt="scikit-learn" src="https://img.shields.io/badge/scikit--learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white">
<img alt="Jupyter" src="https://img.shields.io/badge/Jupyter-F37626?style=flat-square&logo=jupyter&logoColor=white">

[Reference paper](s41598-025-91825-z.pdf) · [Portfolio](https://danielh325.github.io/eunchan/)

</div>

## Overview

An exploratory project on detecting **severe acute malnutrition (SAM)** in children. It starts with tabular risk prediction, finds the limits of that data, and then tries image-based screening.

## Highlights

- Compared **eight tabular models** with stratified 5-fold cross-validation.
- Reported a negative result: the tabular features carry weak signal, and test accuracy stopped at about 50% for 3 classes.
- Built a **ResNet-50** image classifier as the next step.

## How it works

**1. Tabular risk model (`malnutrition.ipynb`)**
- **Data:** *Malnutrition Risk in Ethiopian Children* (Kaggle), with body measurements, socioeconomic and health features, and a 3-class risk label.
- **Pipeline:** EDA → label encoding and scaling → class rebalancing with `imblearn` → stratified 5-fold `GridSearchCV`.
- **Models:** Logistic Regression, KNN, Decision Tree, Random Forest, Gradient Boosting, AdaBoost, XGBoost and SVM.
- **Finding:** the confusion matrices showed models collapsing to the majority class.

**2. Image-based screening (`SAM.ipynb`)**
- Binary classifier (`Normal` or `abnormal`) on open-source face images.
- **ResNet-50** pretrained on ImageNet, with a custom head, L2 regularization, augmentation and a class-weighted loss.
- Evaluated with a classification report, confusion matrix and ROC/AUC.

## Tech stack

Python · scikit-learn · XGBoost · imbalanced-learn · TensorFlow/Keras · OpenCV · pandas · seaborn

## Getting started

```bash
git clone https://github.com/danielh325/SAM-Malnutrition.git
cd SAM-Malnutrition
pip install notebook scikit-learn xgboost imbalanced-learn tensorflow opencv-python pandas seaborn
jupyter notebook malnutrition.ipynb
```

## Project structure

```
malnutrition.ipynb          tabular risk models
SAM.ipynb                   ResNet-50 image classifier
sam_limited_model.joblib    saved reduced-feature tabular model
dataFinal/                  images, split into train, validation and test
s41598-025-91825-z.pdf      reference paper (Scientific Reports, 2025)
```

## Limitations

Research prototype. Neither model is accurate or validated enough for real screening.

---

<div align="center">

**Eunchan (Daniel) Hwang** · BME + CS at Duke

[Portfolio](https://danielh325.github.io/eunchan/) · [GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
