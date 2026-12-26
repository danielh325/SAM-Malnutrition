<div align="center">

# Screening for Severe Acute Malnutrition in Children

**Can simple measurements or a photo flag a child at risk?**

[Eunchan Hwang](https://eunchan.dev), Duke University · Project report, 2026

<a href="https://danielh325.github.io/nutrisam/"><img alt="Live site: NutriSAM" src="https://img.shields.io/badge/Live%20site-NutriSAM-B3122A?style=flat-square"></a>
<a href="malnutrition.ipynb"><img alt="Notebook: Tabular models" src="https://img.shields.io/badge/Notebook-Tabular%20models-F37626?style=flat-square"></a>
<a href="SAM.ipynb"><img alt="Notebook: Image model" src="https://img.shields.io/badge/Notebook-Image%20model-F37626?style=flat-square"></a>
<a href="https://github.com/danielh325/SAM-Malnutrition/releases/tag/v1.0.0"><img alt="Code: v1.0.0" src="https://img.shields.io/badge/Code-v1.0.0-2E7D32?style=flat-square"></a>
<a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-6A1B9A?style=flat-square"></a>

<img src="docs/results.png" alt="Test accuracy of eight models, from 49.6% for logistic regression to 32.6% for a decision tree. Always guessing the largest group scores 49.5%." width="85%">

</div>

**In short:** on a public dataset of children in Ethiopia, eight standard models did no better than always guessing the largest group. A second model, trained on made-up records, looks accurate but misses children the World Health Organization calls severe.

**[Try it in your browser](https://danielh325.github.io/nutrisam/)**: slide the arm tape, see what the WHO rule says, and see where our model would have missed the child.

**Built with** Python · scikit-learn · XGBoost · TensorFlow · ResNet-50

## What is released

- [x] [NutriSAM](https://danielh325.github.io/nutrisam/), an interactive page that runs in the browser (`docs/`, tested with `node --test docs/`)
- [x] Tabular experiments, with their saved outputs
- [x] Training code for a ResNet-50 image classifier
- [x] The image set, split into train, validation and test
- [ ] Image-model results (the notebook is written, but its results are not recorded)

## Results

### 1. Children in Ethiopia (public table)

Three risk classes, 820 held-out children. Logistic Regression "wins" only because it predicts the largest class almost every time. Rebalancing the classes with SMOTE did not help.

<details>
<summary><b>All eight scores</b></summary>

<br>

| Model | Test accuracy |
|---|---|
| Always guess the largest class | 49.5% |
| Logistic Regression | 49.6% |
| AdaBoost | 49.5% |
| Random Forest | 48.3% |
| XGBoost | 46.0% |
| Gradient Boosting | 45.7% |
| K-Nearest Neighbors | 37.8% |
| SVM | 36.7% |
| Decision Tree | 32.6% |

</details>

The table has no arm measurements, and some rows are impossible. One newborn is listed as 78.9 cm tall.

### 2. Arm size, on made-up records

A random forest uses age, sex, home area and arm size (MUAC). It was trained and tested on 10,000 **synthetic** records.

| Check | Result |
|---|---|
| Test accuracy | 79.8% |
| Test ROC-AUC | 0.874 |
| Calls an arm of 103–114 mm severe | Almost never. WHO calls every one of these children severe |

So the simple WHO rule (under 115 mm) is safer than this model. The label in the synthetic data was partly made from arm size, so its scores say little about real children.

## Method

1. **Tabular models (`malnutrition.ipynb`):** explore, encode and scale the data, then train eight classifiers and compare them on a held-out set.
2. **Arm-size model (end of `malnutrition.ipynb`):** a random forest on the synthetic records. `tools/export_model.py` turns it into the small table the page uses.
3. **Image model (`SAM.ipynb`):** a ResNet-50 pretrained on ImageNet with a custom head, augmentation and a class-weighted loss, following the approach in the [reference paper](s41598-025-91825-z.pdf).

## Getting started

```bash
git clone https://github.com/danielh325/SAM-Malnutrition.git
cd SAM-Malnutrition
pip install -r requirements.txt
jupyter notebook malnutrition.ipynb
```

## Data

- **Tabular:** *Malnutrition Risk in Ethiopian Children* on Kaggle, downloaded in the notebook as `programmer3/malnutrition-risk-in-ethiopian-children`.
- **Synthetic records:** `electricsheepafrica/african-malnutrition-dataset` on Hugging Face, the 10,000-row training file.
- **Images:** open-source face images in `dataFinal/`: 2,182 for training, 728 for validation and 728 for testing, split evenly between the two classes.

## Project structure

```
malnutrition.ipynb          tabular models
SAM.ipynb                   ResNet-50 image classifier
sam_limited_model.joblib    arm-size model from malnutrition.ipynb
docs/                       NutriSAM, the interactive page
tools/                      turns the model into a table for the page
dataFinal/                  images: train, validation and test
s41598-025-91825-z.pdf      reference paper (Scientific Reports, 2025)
```

## Limitations

Research prototype. None of these models is accurate or validated enough to screen a real child. The page follows the WHO rule and shows the model only for comparison.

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

[MIT](LICENSE) for the code. The images, the dataset and the reference paper belong to their own authors.

---

<div align="center">

Questions or bugs? [Open an issue](https://github.com/danielh325/SAM-Malnutrition/issues). If this helped you, a star helps others find it.

**[Eunchan Hwang](https://eunchan.dev)** · BME + CS at Duke<br>
[GitHub](https://github.com/danielh325) · [LinkedIn](https://www.linkedin.com/in/eunchan-hwang) · [Google Scholar](https://scholar.google.com/citations?user=YrZVmdQAAAAJ) · [Email](mailto:eunchan.hwang@duke.edu)

</div>
