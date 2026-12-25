<div align="center">

# Screening for Severe Acute Malnutrition in Children

<a href="https://eunchan.dev"><b>Eunchan Hwang</b></a><br>
Duke University

**Project report · 2026**

<a href="malnutrition.ipynb"><img alt="Notebook: Tabular models" src="https://img.shields.io/badge/Notebook-Tabular%20models-F37626?style=flat-square&logo=jupyter&logoColor=white"></a>
<a href="SAM.ipynb"><img alt="Notebook: Image model" src="https://img.shields.io/badge/Notebook-Image%20model-F37626?style=flat-square&logo=jupyter&logoColor=white"></a>
<a href="https://github.com/danielh325/SAM-Malnutrition/releases/tag/v1.0.0"><img alt="Code: v1.0.0" src="https://img.shields.io/badge/Code-v1.0.0-2E7D32?style=flat-square&logo=github&logoColor=white"></a>
<a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-6A1B9A?style=flat-square"></a>

</div>

**In short:** can simple measurements or a photo flag severe acute malnutrition (SAM)? On a public dataset, eight standard models did no better than always guessing the largest group. That negative result is the main finding, and an image model is the next step.

## News

- **2026-12-25** · Code release v1.0.0.

## What is released

- [x] Tabular experiments, with their saved outputs
- [x] Training code for a ResNet-50 image classifier
- [x] The image set, split into train, validation and test
- [ ] Image-model results (the notebook has been written but its results are not recorded)

## Results

Three risk classes, 820 held-out children. Always guessing the largest class scores 49.5%.

| Model | Test accuracy |
|---|---|
| Logistic Regression | 49.6% |
| AdaBoost | 49.5% |
| Random Forest | 48.3% |
| XGBoost | 46.0% |
| Gradient Boosting | 45.7% |
| K-Nearest Neighbors | 37.8% |
| SVM | 36.7% |
| Decision Tree | 32.6% |

Logistic Regression "wins" only because it predicts the largest class almost every time. Rebalancing the classes with SMOTE did not help.

## Method

**Tabular models (`malnutrition.ipynb`).** Explore, encode and scale the data, then train eight classifiers and compare them on a held-out set.

**Image model (`SAM.ipynb`).** A ResNet-50 pretrained on ImageNet with a custom head, augmentation and a class-weighted loss, following the approach in the [reference paper](s41598-025-91825-z.pdf).

## Getting started

```bash
git clone https://github.com/danielh325/SAM-Malnutrition.git
cd SAM-Malnutrition
pip install -r requirements.txt
jupyter notebook malnutrition.ipynb
```

## Data

- **Tabular:** *Malnutrition Risk in Ethiopian Children* on Kaggle, downloaded in the notebook as `programmer3/malnutrition-risk-in-ethiopian-children`.
- **Images:** open-source face images in `dataFinal/`: 2,182 for training, 728 for validation and 728 for testing, split evenly between the two classes.

## Repository structure

```
malnutrition.ipynb          tabular models
SAM.ipynb                   ResNet-50 image classifier
sam_limited_model.joblib    small exploratory model from malnutrition.ipynb
dataFinal/                  images: train, validation and test
s41598-025-91825-z.pdf      reference paper (Scientific Reports, 2025)
```

## Limitations

Research prototype. Neither model is accurate or validated enough to screen a real child.

## Citation

```bibtex
@software{hwang2026sam,
  author  = {Hwang, Eunchan},
  title   = {Screening for Severe Acute Malnutrition in Children},
  year    = {2026},
  version = {1.0.0},
  url     = {https://github.com/danielh325/SAM-Malnutrition}
}
```

## License

The code is released under the [MIT License](LICENSE). The images, the dataset and the reference paper belong to their own authors.

## Contact

Questions and bug reports are welcome in [Issues](https://github.com/danielh325/SAM-Malnutrition/issues), or email [eunchan.hwang@duke.edu](mailto:eunchan.hwang@duke.edu). If this work helps yours, a star helps other people find it.

---

<div align="center">

**Eunchan (Daniel) Hwang** · BME + CS at Duke

[Portfolio](https://eunchan.dev) · [GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
