# Data Models & Complete Data Structures

## Purpose
This document contains ALL data structures used in the MFA Assessment application with FULL arrays and complete objects. No summarization or truncation — every element is explicitly documented.

---

## TypeScript Interfaces

### Subtask Interface
```typescript
export interface Subtask {
  id: string;
  title: string;
  code: string;
  output: string;
  status: "idle" | "running" | "success" | "error";
}
```

### Task Interface
```typescript
export interface Task {
  id: number;
  title: string;
  description: string;
  instructions: string;
  subtasks: Subtask[];
  completed: boolean;
}
```

### PillarFeedback Interface (Results Screen)
```typescript
interface PillarFeedback {
  id: number;
  title: string;
  rating: ResultLevel;  // "emerging" | "proficient"
  wentWell: string[];
  focusNext: string[];
}
```

### ResultLevel Type (Results Screen)
```typescript
type ResultLevel = "emerging" | "proficient";
```

### SectionData Interface (Scenario Overview)
```typescript
interface SectionData {
  id: number;
  icon: ReactNode;
  title: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  content: ReactNode;
}
```

---

## Complete Data Arrays

### 1. simulatedOutputs Map (App.tsx)

**Source**: `/src/app/App.tsx`
**Type**: `Record<string, { output: string; isError: boolean }>`
**Purpose**: Simulated terminal outputs for each subtask when executed

```typescript
const simulatedOutputs: Record<string, { output: string; isError: boolean }> = {
  "1a": {
    output: `Dataset shape: (2847, 12)\nColumns: ['candidate_id', 'study_hours', 'practice_tests', 'score', 'level', 'experience_years', 'education', 'prep_course', 'gpa', 'age', 'region', 'passed']\n\n   candidate_id  study_hours  practice_tests  score level  ...\n0          1001        245.3              12   72.4    L1  ...\n1          1002        312.7              18   81.2    L2  ...\n2          1003        189.1               8   65.8    L1  ...\n3          1004        401.5              24   89.3    L3  ...\n4          1005        278.9              15   76.1    L2  ...`,
    isError: false,
  },
  "1b": {
    output: `=== Summary Statistics ===\n       study_hours  practice_tests      score  experience_years       gpa        age\ncount   2847.00000     2847.000000  2847.0000       2847.000000  2847.000  2847.0000\nmean     287.45200       14.230000    74.6200          4.120000     3.310    29.4500\nstd       78.31000        5.670000    11.2300          2.890000     0.450     5.2300\nmin       85.00000        1.000000    32.1000          0.000000     2.100    21.0000\nmax      520.00000       35.000000    98.7000         15.000000     4.000    52.0000\n\n=== Missing Values ===\ncandidate_id        0\nstudy_hours        12\npractice_tests      8\nscore               0\nlevel               0\nexperience_years    23\neducation           5\nprep_course         0\ngpa                15\nage                 3\nregion              0\npassed              0\n\n=== Data Types ===\ncandidate_id         int64\nstudy_hours        float64\npractice_tests       int64\nscore              float64\nlevel               object\nexperience_years   float64\neducation           object\nprep_course         object\ngpa                float64\nage                  int64\nregion              object\npassed               int64`,
    isError: false,
  },
  "2a": { 
    output: "Missing values after cleaning:\n0", 
    isError: false 
  },
  "2b": {
    output: "Outliers detected: 47\nClean dataset shape: (2800, 12)",
    isError: false,
  },
  "2c": {
    output: `Encoded columns added:\n['level_encoded', 'education_encoded', 'prep_course_encoded', 'region_encoded']`,
    isError: false,
  },
  "3a": {
    output: `study_hours <-> score: 0.7823\npractice_tests <-> score: 0.7241\nstudy_hours <-> practice_tests: 0.6512\nexperience_years <-> score: 0.4103\ngpa <-> score: 0.3891`,
    isError: false,
  },
  "3b": {
    output: `T-statistic: 14.2371\nP-value: 0.000000\nSignificant at 0.05: True`,
    isError: false,
  },
  "4a": {
    output: "[Figure: Histogram showing normal distribution of scores with KDE overlay]\n[Figure: Box plot showing score ranges across L1, L2, L3 levels]",
    isError: false,
  },
  "4b": {
    output: "[Figure: 10x8 correlation heatmap with RdBu colormap showing feature relationships]",
    isError: false,
  },
  "5a": {
    output: "Training samples: 2240\nTest samples: 560",
    isError: false,
  },
  "5b": {
    output: `RMSE: 4.2317\nR² Score: 0.8574\n\nFeature Importance:\n  study_hours: 0.3421\n  practice_tests: 0.2897\n  gpa: 0.1234\n  experience_years: 0.1102\n  age: 0.0743\n  candidate_id: 0.0603`,
    isError: false,
  },
};
```

**Total entries**: 12 (1a, 1b, 2a, 2b, 2c, 3a, 3b, 4a, 4b, 5a, 5b)

---

### 2. initialTasks Array (data.ts)

**Source**: `/src/app/components/data.ts`
**Type**: `Task[]`
**Purpose**: Initial state for all assessment tasks and subtasks

```typescript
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
```

**Total tasks**: 5
**Total subtasks**: 12 (2 + 3 + 2 + 2 + 3)

---

### 3. pillarData Array (ResultsScreen)

**Source**: `/src/app/components/results-screen.tsx`
**Type**: `PillarFeedback[]`
**Purpose**: Feedback data for each performance pillar in results

```typescript
const pillarData: PillarFeedback[] = [
  {
    id: 1,
    title: "Data Preparation and Integrity",
    rating: "proficient",
    wentWell: [
      "You attempted to review the data and document your observations.",
      "Your response indicates initial awareness of potential input issues.",
      "Correct identification of missing value patterns across key columns.",
    ],
    focusNext: [
      "Improve clarity and structure in your documentation by explicitly stating: what you observed, what you changed, and why the issue affects return calculations or visualization accuracy.",
      "Avoid general statements that do not explain analytical impact.",
    ],
  },
  {
    id: 2,
    title: "Statistical Analysis and Interpretation",
    rating: "emerging",
    wentWell: [
      "You correctly applied the t-test methodology to compare group means.",
      "The correlation analysis approach was well-structured and systematic.",
    ],
    focusNext: [
      "Strengthen your interpretation of statistical results by connecting p-values and test statistics to practical financial significance.",
      "When presenting findings, clearly distinguish between statistical significance and practical relevance in the MFA context.",
      "Include confidence intervals alongside point estimates to provide a more complete picture.",
    ],
  },
  {
    id: 3,
    title: "Model Building and Evaluation",
    rating: "emerging",
    wentWell: [
      "You demonstrated understanding of the train/test split methodology.",
      "Feature importance analysis was correctly implemented and interpreted.",
    ],
    focusNext: [
      "Consider cross-validation techniques to provide more robust model evaluation metrics.",
      "Discuss model limitations and potential overfitting risks, especially given the feature set used.",
      "Connect model performance metrics (RMSE, R²) back to practical implications for candidate prediction accuracy.",
    ],
  },
];
```

**Total pillars**: 3
**Total wentWell items**: 7 (3 + 2 + 2)
**Total focusNext items**: 8 (2 + 3 + 3)

---

### 4. resultMessages Object (ResultsScreen)

**Source**: `/src/app/components/results-screen.tsx`
**Type**: `Record<ResultLevel, { heading: string; body: string }>`
**Purpose**: Performance level messages for overall result

```typescript
const resultMessages: Record<ResultLevel, { heading: string; body: string }> = {
  emerging: {
    heading: "Emerging",
    body: "This was a solid effort. You demonstrated strengths in parts of the workflow, and there are specific areas to strengthen before retaking the assessment. Review the feedback below to focus on your next attempt.",
  },
  proficient: {
    heading: "Proficient",
    body: "Excellent work! You demonstrated strong competency across the assessment. Your analytical approach and documentation met the expected standards. Review the detailed feedback below for areas of continued growth.",
  },
};
```

**Total levels**: 2

---

### 5. sectionData Array (Scenario Overview)

**Source**: `/src/app/components/overview-options/shared.tsx`
**Type**: `SectionData[]`
**Purpose**: Accordion section content for scenario overview screen

```typescript
export const sectionData: SectionData[] = [
  {
    id: 1,
    icon: <Code2 size={18} />,
    title: "Skills Assessed",
    accentColor: tokens.color.accent.blue,         // "#2563eb"
    accentBg: tokens.color.accent.blueLight,       // "#eff6ff"
    accentBorder: tokens.color.accent.blueBorder,  // "#bfdbfe"
    content: (
      <div>
        <p className="text-[#4b5563] mb-4" style={{ fontSize: "13.5px", lineHeight: 1.75 }}>
          This assessment evaluates your ability to apply Python skills in an investment data analysis workflow. You will demonstrate the ability to:
        </p>
        <ul className="space-y-2">
          {["Interpret and manipulate Python data structures used in financial analysis",
            "Modify existing Python code to implement financial calculations",
            "Make defensible transformations of prices, rates, and returns",
            "Deploy accurate statistical tests and techniques",
            "Modify Python visualization code to adjust what data is displayed and how",
            "Interpret Python code output and identify errors or implausible results",
            "Draw analytical conclusions supported by Python-generated outputs",
          ].map((t, i) => <Bullet key={i} color="#2563eb">{t}</Bullet>)}
        </ul>
        <p className="text-[#9ca3af] mt-3 italic" style={{ fontSize: "12.5px" }}>
          Each task builds on the prior step to simulate a real-world analytical workflow.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    icon: <BookOpen size={18} />,
    title: "Assessment Structure",
    accentColor: tokens.color.accent.purple,         // "#7c3aed"
    accentBg: tokens.color.accent.purpleLight,       // "#f5f3ff"
    accentBorder: tokens.color.accent.purpleBorder,  // "#ddd6fe"
    content: (
      <div>
        <p className="text-[#4b5563] mb-4" style={{ fontSize: "13.5px", lineHeight: 1.75 }}>
          You will complete five tasks sequentially within an interactive Python notebook. Each task involves modifying code, running cells, and writing brief analytical responses.
        </p>
        <ul className="space-y-2">
          {['Most of the code you need will be provided in the notebook. You will modify only designated sections marked with "TODO."',
            "Some tasks require written responses in markdown cells. Double-click the markdown cell to edit and press Shift+Enter when done.",
            "Run code cells after making changes to review your outputs before submitting.",
            "Your work will be saved automatically. You will be able to exit the notebook and later resume where you left off.",
            "All scoring takes place after final submission. No feedback is provided during the assessment.",
          ].map((t, i) => <Bullet key={i} color="#7c3aed">{t}</Bullet>)}
        </ul>
      </div>
    ),
  },
  {
    id: 3,
    icon: <BarChart3 size={18} />,
    title: "Evaluation Criteria",
    accentColor: tokens.color.accent.teal,         // "#0891b2"
    accentBg: tokens.color.accent.tealLight,       // "#ecfeff"
    accentBorder: tokens.color.accent.tealBorder,  // "#a5f3fc"
    content: (
      <div>
        <p className="text-[#4b5563] mb-4" style={{ fontSize: "13.5px", lineHeight: 1.75 }}>
          Your performance is evaluated across three pillars:
        </p>
        <div className="space-y-2.5 mb-4">
          {[{ name: "Data Preparation and Integrity", pct: "39%", desc: "Detecting, correcting, and documenting data quality issues." },
            { name: "Applied Analysis and Visualization", pct: "44.5%", desc: "Accuracy and logical consistency of calculations, metrics, and charts." },
            { name: "Interpretation and Communication", pct: "16.5%", desc: "Clarity, evidence-based reasoning, and audience-appropriate conclusions." },
          ].map((p, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-[#f0fdfa] border border-[#ccfbf1]">
              <span className="text-[#0891b2] bg-[#0891b2]/10 px-2 py-0.5 rounded-md shrink-0" style={{ fontSize: "11px", fontWeight: 700 }}>{p.pct}</span>
              <div>
                <span className="text-[#111827] block" style={{ fontSize: "13px", fontWeight: 600 }}>{p.name}</span>
                <span className="text-[#6b7280]" style={{ fontSize: "12px", lineHeight: 1.5 }}>{p.desc}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[#6b7280]" style={{ fontSize: "12.5px", lineHeight: 1.6 }}>
          You will receive one of two performance levels: <span className="text-[#059669]" style={{ fontWeight: 600 }}>Proficient</span> or <span className="text-[#d97706]" style={{ fontWeight: 600 }}>Emerging</span>. No numeric score is displayed. You will receive feedback on each pillar to guide further development.
        </p>
      </div>
    ),
  },
  {
    id: 4,
    icon: <Lightbulb size={18} />,
    title: "Keys to Success",
    accentColor: tokens.color.accent.amber,         // "#d97706"
    accentBg: tokens.color.accent.amberLight,       // "#fffbeb"
    accentBorder: tokens.color.accent.amberBorder,  // "#fde68a"
    content: (
      <div>
        <div className="mb-4">
          <span className="text-[#111827] block mb-2" style={{ fontSize: "13px", fontWeight: 600 }}>Working through the notebook:</span>
          <ul className="space-y-2">
            {["Work sequentially through each task. Each task builds on the previous one.",
              "Run your code after each change to review your outputs.",
              "Check that your results are logically consistent before submitting.",
            ].map((t, i) => <Bullet key={i} color="#d97706">{t}</Bullet>)}
          </ul>
        </div>
        <div>
          <span className="text-[#111827] block mb-2" style={{ fontSize: "13px", fontWeight: 600 }}>Writing your responses:</span>
          <ul className="space-y-2">
            {["Be clear and specific about what you observe.",
              "Reference outputs or results where relevant.",
              "Focus on reasoning and accuracy rather than length.",
            ].map((t, i) => <Bullet key={i} color="#d97706">{t}</Bullet>)}
          </ul>
        </div>
      </div>
    ),
  },
];
```

**Total sections**: 4

**Section 1 bullet points**: 7
**Section 2 bullet points**: 5
**Section 3 evaluation pillars**: 3
**Section 4 working tips**: 3
**Section 4 writing tips**: 3

---

### 6. Evaluation Pillars (Nested in Section 3 of sectionData)

**Extracted from**: Section 3 content in `sectionData`
**Type**: Array of objects
**Purpose**: Detailed breakdown of evaluation criteria

```typescript
const evaluationPillars = [
  { 
    name: "Data Preparation and Integrity", 
    pct: "39%", 
    desc: "Detecting, correcting, and documenting data quality issues." 
  },
  { 
    name: "Applied Analysis and Visualization", 
    pct: "44.5%", 
    desc: "Accuracy and logical consistency of calculations, metrics, and charts." 
  },
  { 
    name: "Interpretation and Communication", 
    pct: "16.5%", 
    desc: "Clarity, evidence-based reasoning, and audience-appropriate conclusions." 
  },
];
```

**Total pillars**: 3
**Total percentage**: 100%

---

### 7. Skills Assessed Bullets (Nested in Section 1 of sectionData)

**Extracted from**: Section 1 content in `sectionData`
**Type**: String array
**Purpose**: List of specific skills evaluated

```typescript
const skillsAssessed = [
  "Interpret and manipulate Python data structures used in financial analysis",
  "Modify existing Python code to implement financial calculations",
  "Make defensible transformations of prices, rates, and returns",
  "Deploy accurate statistical tests and techniques",
  "Modify Python visualization code to adjust what data is displayed and how",
  "Interpret Python code output and identify errors or implausible results",
  "Draw analytical conclusions supported by Python-generated outputs",
];
```

**Total skills**: 7

---

### 8. Assessment Structure Bullets (Nested in Section 2 of sectionData)

**Extracted from**: Section 2 content in `sectionData`
**Type**: String array
**Purpose**: Instructions about assessment format

```typescript
const assessmentStructureBullets = [
  'Most of the code you need will be provided in the notebook. You will modify only designated sections marked with "TODO."',
  "Some tasks require written responses in markdown cells. Double-click the markdown cell to edit and press Shift+Enter when done.",
  "Run code cells after making changes to review your outputs before submitting.",
  "Your work will be saved automatically. You will be able to exit the notebook and later resume where you left off.",
  "All scoring takes place after final submission. No feedback is provided during the assessment.",
];
```

**Total points**: 5

---

### 9. Keys to Success - Working Tips (Nested in Section 4 of sectionData)

**Extracted from**: Section 4 content in `sectionData`
**Type**: String array
**Purpose**: Tips for working through notebook

```typescript
const workingTips = [
  "Work sequentially through each task. Each task builds on the previous one.",
  "Run your code after each change to review your outputs.",
  "Check that your results are logically consistent before submitting.",
];
```

**Total tips**: 3

---

### 10. Keys to Success - Writing Tips (Nested in Section 4 of sectionData)

**Extracted from**: Section 4 content in `sectionData`
**Type**: String array
**Purpose**: Tips for writing analytical responses

```typescript
const writingTips = [
  "Be clear and specific about what you observe.",
  "Reference outputs or results where relevant.",
  "Focus on reasoning and accuracy rather than length.",
];
```

**Total tips**: 3

---

## Computed/Derived State

### Progress Calculations (Assessment Environment)

```typescript
// Total count of all subtasks
const totalSubtasks = tasks.reduce((a, t) => a + t.subtasks.length, 0);
// Expected value: 12 (2 + 3 + 2 + 2 + 3)

// Count of successfully completed subtasks
const completedSubtasks = tasks.reduce(
  (a, t) => a + t.subtasks.filter((s) => s.status === "success").length,
  0
);

// Check if all subtasks are complete
const allComplete = completedSubtasks === totalSubtasks;
```

### Scenario Overview Progress

```typescript
// All sections visited check
const allVisited = visitedSections.size >= 4;

// Count of visited sections
const visitedCount = visitedSections.size;
```

### Results Screen Proficient Count

```typescript
const proficientCount = pillarData.filter(
  (p) => p.rating === "proficient"
).length;
// For the pillarData above: 1 proficient, 2 emerging

const emergingCount = pillarData.length - proficientCount;
// For the pillarData above: 2 emerging
```

---

## Initial State Values (App.tsx)

```typescript
// Screen routing
const [currentScreen, setCurrentScreen] = useState<"landing" | "scenario" | "assessment" | "results">("landing");

// Task state
const [tasks, setTasks] = useState<Task[]>(() => deepCloneTasks(initialTasks));
const [activeTaskId, setActiveTaskId] = useState<number | null>(1);
const [activeSubtaskId, setActiveSubtaskId] = useState<string | null>("1a");
const [expandedTasks, setExpandedTasks] = useState<Set<number>>(new Set([1]));

// UI panels
const [overviewOpen, setOverviewOpen] = useState(false);
const [notesOpen, setNotesOpen] = useState(false);
const [notes, setNotes] = useState("");
const [tutorialOpen, setTutorialOpen] = useState(false);

// Ref
const overviewTriggerRef = useRef<HTMLButtonElement | null>(null);
```

---

## Helper Functions

### deepCloneTasks

**Source**: `/src/app/App.tsx`
**Purpose**: Deep clone tasks array to reset state

```typescript
function deepCloneTasks(tasks: Task[]): Task[] {
  return JSON.parse(JSON.stringify(tasks));
}
```

**Usage**: 
- Initial state: `useState(() => deepCloneTasks(initialTasks))`
- Retake flow: `setTasks(deepCloneTasks(initialTasks))`

---

## Summary Statistics

### Total Data Points

- **simulatedOutputs**: 12 entries
- **initialTasks**: 5 tasks
- **Total subtasks**: 12
- **pillarData**: 3 pillars
- **wentWell feedback items**: 7 total
- **focusNext feedback items**: 8 total
- **sectionData**: 4 sections
- **Skills assessed**: 7 items
- **Assessment structure points**: 5 items
- **Evaluation pillars**: 3 items
- **Working tips**: 3 items
- **Writing tips**: 3 items
- **Result levels**: 2 (emerging, proficient)

### Task Distribution

- **Task 1**: 2 subtasks
- **Task 2**: 3 subtasks
- **Task 3**: 2 subtasks
- **Task 4**: 2 subtasks
- **Task 5**: 3 subtasks

### Status Values

**Subtask status enum**:
- `"idle"` — not yet run
- `"running"` — currently executing
- `"success"` — completed successfully
- `"error"` — execution failed

**ResultLevel enum**:
- `"emerging"` — developing performance level
- `"proficient"` — target performance level

**Screen enum**:
- `"landing"` — initial landing screen
- `"scenario"` — scenario overview screen
- `"assessment"` — assessment environment
- `"results"` — results feedback screen
