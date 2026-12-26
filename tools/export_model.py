"""Turn sam_limited_model.joblib into docs/model.js, a small table for the website. Run from the repository root."""
import itertools

import joblib
import numpy as np
import pandas as pd

AGES, ARMS = range(6, 60), range(85, 161)


def main():
    model, columns = joblib.load("sam_limited_model.joblib"), joblib.load("sam_limited_columns.joblib")
    children = pd.DataFrame(itertools.product(AGES, ARMS, (0, 1), (0, 1)), columns=["age_months", "muac_mm", "sex_Male", "residence_Urban"])
    chance = model.predict_proba(children[columns])[:, 1].reshape(len(AGES), len(ARMS), 4)
    print("largest effect of sex or residence on the chance:", np.ptp(chance, axis=2).max().round(2), "median", np.median(np.ptp(chance, axis=2)).round(3))
    table = (chance.mean(2) * 100).round().astype(int).tolist()
    with open("docs/model.js", "w") as f:
        f.write("// Made by tools/export_model.py: the model's chance of severe malnutrition in %, averaged over sex and town or country.\n")
        f.write(f"export const AGE0 = {AGES[0]}, ARM0 = {ARMS[0]};\nexport const table = {table};\n".replace(" ", "").replace("exportconst", "export const ").replace("AGE0=", "AGE0 = ").replace("table=", "table = "))


if __name__ == "__main__":
    main()
