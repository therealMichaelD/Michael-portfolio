// src/data/projects/credit-default.js
const creditDefault = {
  id: 'credit-default',
  title: 'Credit Card Default Prediction',
  subtitle: 'Machine learning models that flag credit card default a month ahead, from interpretable baselines to an LSTM.',
  href: '/projects/credit-default',
  tags: ['Machine Learning', 'Credit Risk', 'LSTM', 'Logistic Regression'],

  heroImage: '/creditdefault/credit-default-card.png',
  heroInGallery: false,
  gallery: [
    { src: '/creditdefault/poster.png', caption: 'Project poster' },
    { src: '/creditdefault/risk-deciles.png', caption: 'Observed default rate by predicted-risk decile for the best logistic regression model' },
    { src: '/creditdefault/model-comparison.png', caption: 'Interpretable models vs traditional rule-based screens for next-month default' },
    { src: '/creditdefault/roc.png', caption: 'LSTM ROC curve on the held-out test set' },
    { src: '/creditdefault/lstm-training.png', caption: 'LSTM training history: loss, ROC-AUC, accuracy, precision and recall' },
  ],

  blocks: {
    overviewText:
      'Team final project for ENGS 106: Principles of Machine Learning at Dartmouth (March 2026). Using six months of repayment, bill and payment history for 30,000 Taiwanese cardholders from 2005, just before the island\'s credit card crisis, we asked whether models can spot next-month default early, before the obvious delinquency signals show up. My part was the logistic regression models.',

    problem:
      'Lenders usually watch delinquency status and utilization, which tend to flag trouble only once it is obvious. Only about 22% of accounts in the data defaulted, so a model that always predicts "no default" is already about 78% accurate. The useful question is whether a model can rank borrowers by risk early enough to intervene.',

    approach:
      'We compared traditional rule-based screens (recent delinquency, low payment rate, high utilization) with regularized logistic regression on engineered summary features over 1-, 3- and 6-month windows, k-nearest neighbors, and an LSTM that reads the monthly sequence alongside static borrower features. Models were judged on ROC-AUC, PR-AUC, recall, F1 and calibration rather than accuracy.',

    keyWork: [
      'My part: built the regularized logistic regression models on raw monthly variables and on the engineered summary features, tuning L1 and L2 penalties with cross-validation over 1-, 3- and 6-month windows.',
      'Engineered features such as utilization ratio, payment ratio, maximum and trend of delinquency, bill statistics and payment volatility.',
      'Tuned the neighbor count and weighting for k-NN with cross-validation.',
      'Built an LSTM over the six-month sequence (two LSTM layers with dropout) concatenated with a dense branch for static features, with class weights for the imbalance.',
      'Picked operating thresholds with Youden\'s J and checked calibration with reliability diagrams and the Brier score.',
    ],

    results: [
      'The LSTM reached a ROC-AUC of about 0.77, above the best interpretable baseline (3-month logistic regression: ROC-AUC 0.757, PR-AUC 0.516).',
      'The best logistic model separated risk clearly: about 66% of the highest-risk decile defaulted, versus under 5% of the lowest.',
      'The best logistic model (F1 0.518) edged out the best rule-based screen (any recent delinquency, F1 0.510), and unlike the rules it gives a continuous risk ranking.',
      'The LSTM ranks borrowers well but its raw probabilities are poorly calibrated, so better class weighting is the next step before using them as absolute risk.',
    ],

    skillsTools: [
      { k: 'Skills', v: 'Machine learning, predictive modeling, feature engineering, logistic regression, k-NN, LSTM sequence models, model evaluation and calibration' },
      { k: 'Data', v: 'UCI Default of Credit Card Clients dataset (30,000 cardholders, April to September 2005)' },
    ],

    collaborators: [
      { name: 'Aarnav Verma' },
      { name: 'Oliravan Eswaramoorthy' },
      { name: 'Victor Lun Pun' },
    ],

    pdfUrl: '/creditdefault/ENGS106_Credit_Default_Report.pdf',
    repo: 'OlirEswar/ENGS-106-Final-Project',
  },
}

export default creditDefault
