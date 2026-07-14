export interface Subtask {
  id: string;
  title: string;
  code: string;
  output: string;
  status: "idle" | "running" | "success" | "error";
}

export interface Task {
  id: number;
  title: string;
  description: string;
  instructions: string;
  subtasks: Subtask[];
  completed: boolean;
}

export const tasks: Task[] = [
  {
    id: 1,
    title: "Data Loading & Exploration",
    description: "Load the MFA candidate dataset and perform initial exploratory data analysis.",
    instructions:
      "In this task, you will import the required libraries, load the dataset from a CSV file, and explore its structure. Pay attention to data types, missing values, and basic statistical summaries. Complete each subtask sequentially — the output of one may inform the next.",
    subtasks: [
      {
        id: "1a",
        title: "Import Libraries & Load Data",
        code: `import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\n\n# Load the MFA candidate performance dataset\ndf = pd.read_csv('cfa_candidates.csv')\nprint(f"Dataset shape: {df.shape}")\nprint(f"Columns: {list(df.columns)}")\ndf.head()`,
        output: "",
        status: "idle",
      },
      {
        id: "1b",
        title: "Summary Statistics & Missing Values",
        code: `# Display summary statistics\nprint("=== Summary Statistics ===")\nprint(df.describe())\n\nprint("\\n=== Missing Values ===")\nprint(df.isnull().sum())\n\nprint("\\n=== Data Types ===")\nprint(df.dtypes)`,
        output: "",
        status: "idle",
      },
    ],
    completed: false,
  },
  {
    id: 2,
    title: "Data Cleaning & Preprocessing",
    description: "Handle missing values, outliers, and prepare the dataset for analysis.",
    instructions:
      "Clean the dataset by addressing missing values using appropriate imputation strategies. Identify and handle outliers in numerical columns. Encode categorical variables as needed for downstream modeling tasks.",
    subtasks: [
      {
        id: "2a",
        title: "Handle Missing Values",
        code: `# Fill missing numerical values with median\nnumerical_cols = df.select_dtypes(include=[np.number]).columns\ndf[numerical_cols] = df[numerical_cols].fillna(df[numerical_cols].median())\n\n# Fill missing categorical values with mode\ncategorical_cols = df.select_dtypes(include=['object']).columns\nfor col in categorical_cols:\n    df[col] = df[col].fillna(df[col].mode()[0])\n\nprint("Missing values after cleaning:")\nprint(df.isnull().sum().sum())`,
        output: "",
        status: "idle",
      },
      {
        id: "2b",
        title: "Outlier Detection & Removal",
        code: `from scipy import stats\n\n# Detect outliers using Z-score method\nz_scores = np.abs(stats.zscore(df[numerical_cols]))\noutlier_mask = (z_scores > 3).any(axis=1)\n\nprint(f"Outliers detected: {outlier_mask.sum()}")\ndf_clean = df[~outlier_mask].copy()\nprint(f"Clean dataset shape: {df_clean.shape}")`,
        output: "",
        status: "idle",
      },
      {
        id: "2c",
        title: "Feature Encoding",
        code: `from sklearn.preprocessing import LabelEncoder\n\nle = LabelEncoder()\nfor col in categorical_cols:\n    df_clean[col + '_encoded'] = le.fit_transform(df_clean[col])\n\nprint("Encoded columns added:")\nprint([c for c in df_clean.columns if '_encoded' in c])`,
        output: "",
        status: "idle",
      },
    ],
    completed: false,
  },
  {
    id: 3,
    title: "Statistical Analysis",
    description: "Perform hypothesis testing and correlation analysis on the cleaned dataset.",
    instructions:
      "Apply statistical tests to validate hypotheses about candidate performance. Compute correlation matrices and identify the most significant relationships between variables. Use appropriate parametric or non-parametric tests based on data distribution.",
    subtasks: [
      {
        id: "3a",
        title: "Correlation Analysis",
        code: `# Compute correlation matrix\ncorr_matrix = df_clean[numerical_cols].corr()\n\n# Display top correlations\nimport itertools\ncorrs = []\nfor c1, c2 in itertools.combinations(numerical_cols, 2):\n    corrs.append((c1, c2, corr_matrix.loc[c1, c2]))\n\ntop_corrs = sorted(corrs, key=lambda x: abs(x[2]), reverse=True)[:5]\nfor c1, c2, val in top_corrs:\n    print(f"{c1} <-> {c2}: {val:.4f}")`,
        output: "",
        status: "idle",
      },
      {
        id: "3b",
        title: "Hypothesis Testing",
        code: `from scipy.stats import ttest_ind\n\n# Test: Do candidates with study_hours > median\n# score significantly higher?\nmedian_hours = df_clean['study_hours'].median()\nhigh = df_clean[df_clean['study_hours'] > median_hours]['score']\nlow = df_clean[df_clean['study_hours'] <= median_hours]['score']\n\nt_stat, p_value = ttest_ind(high, low)\nprint(f"T-statistic: {t_stat:.4f}")\nprint(f"P-value: {p_value:.6f}")\nprint(f"Significant at 0.05: {p_value < 0.05}")`,
        output: "",
        status: "idle",
      },
    ],
    completed: false,
  },
  {
    id: 4,
    title: "Visualization",
    description: "Create informative visualizations to communicate findings effectively.",
    instructions:
      "Build publication-quality visualizations using matplotlib and seaborn. Create distribution plots, scatter plots with regression lines, and a heatmap of the correlation matrix. Ensure all plots have proper labels, titles, and legends.",
    subtasks: [
      {
        id: "4a",
        title: "Distribution & Box Plots",
        code: `import seaborn as sns\n\nfig, axes = plt.subplots(1, 2, figsize=(12, 5))\n\nsns.histplot(df_clean['score'], kde=True, ax=axes[0])\naxes[0].set_title('Score Distribution')\n\nsns.boxplot(data=df_clean, x='level', y='score', ax=axes[1])\naxes[1].set_title('Score by MFA Level')\n\nplt.tight_layout()\nplt.show()`,
        output: "",
        status: "idle",
      },
      {
        id: "4b",
        title: "Correlation Heatmap",
        code: `plt.figure(figsize=(10, 8))\nsns.heatmap(\n    corr_matrix,\n    annot=True,\n    fmt='.2f',\n    cmap='RdBu_r',\n    center=0,\n    square=True\n)\nplt.title('Feature Correlation Heatmap')\nplt.tight_layout()\nplt.show()`,
        output: "",
        status: "idle",
      },
    ],
    completed: false,
  },
  {
    id: 5,
    title: "Model Building & Evaluation",
    description: "Build a predictive model and evaluate its performance on the test set.",
    instructions:
      "Split the data into training and testing sets. Train a regression or classification model to predict candidate scores. Evaluate the model using appropriate metrics (RMSE, R², accuracy). Interpret the results in the context of the MFA assessment.",
    subtasks: [
      {
        id: "5a",
        title: "Train/Test Split & Model Training",
        code: `from sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestRegressor\n\nfeature_cols = [c for c in numerical_cols if c != 'score']\nX = df_clean[feature_cols]\ny = df_clean['score']\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42\n)\n\nmodel = RandomForestRegressor(n_estimators=100, random_state=42)\nmodel.fit(X_train, y_train)\nprint(f"Training samples: {len(X_train)}")\nprint(f"Test samples: {len(X_test)}")`,
        output: "",
        status: "idle",
      },
      {
        id: "5b",
        title: "Model Evaluation & Feature Importance",
        code: `from sklearn.metrics import mean_squared_error, r2_score\n\ny_pred = model.predict(X_test)\nrmse = np.sqrt(mean_squared_error(y_test, y_pred))\nr2 = r2_score(y_test, y_pred)\n\nprint(f"RMSE: {rmse:.4f}")\nprint(f"R² Score: {r2:.4f}")\n\nprint("\\nFeature Importance:")\nfor feat, imp in sorted(\n    zip(feature_cols, model.feature_importances_),\n    key=lambda x: x[1], reverse=True\n):\n    print(f"  {feat}: {imp:.4f}")`,
        output: "",
        status: "idle",
      },
    ],
    completed: false,
  },
];
