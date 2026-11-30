# SAM-Malnutrition — Screening for Severe Acute Malnutrition in Children

Exploratory ML project on detecting **severe acute malnutrition (SAM)** in children. I took two approaches: tabular risk prediction and image-based screening.

## 1. Tabular risk model — `malnutrition.ipynb`
- **Data:** *Malnutrition Risk in Ethiopian Children* (Kaggle). Anthropometric, socioeconomic and health features with a 3-class risk label.
- **Pipeline:** EDA → label encoding and scaling → class rebalancing with `imblearn` (over- and under-sampling) → stratified 5-fold cross-validation with `GridSearchCV`.
- **Models compared:** Logistic Regression, KNN, Decision Tree, Random Forest, Gradient Boosting, AdaBoost, XGBoost and SVM. The comparison looks at train and test accuracy, F1, AUC and cross-validation mean and spread.
- **Finding:** test accuracy topped out around 50% for 3 classes, and the confusion matrices showed models collapsing to the majority class. The features in this dataset carry weak signal. That result is what led to the image-based approach.
- The final reduced-feature model is saved as `sam_limited_model.joblib`.

## 2. Image-based screening — `SAM.ipynb`
- A binary classifier on face images (`Normal` vs `abnormal`), split into `dataFinal/{train,validation,test}`.
- **ResNet-50** pretrained on ImageNet, with a custom head, L2 regularization and class-weighted loss for imbalance. Augmentation is done with `ImageDataGenerator`.
- Evaluation: classification report, confusion matrix and ROC/AUC.

## Tech stack
Python · scikit-learn · XGBoost · imbalanced-learn · TensorFlow/Keras · OpenCV · pandas · seaborn

## Status
Research prototype. The reference paper is included as `s41598-025-91825-z.pdf` (*Scientific Reports*, 2025).
