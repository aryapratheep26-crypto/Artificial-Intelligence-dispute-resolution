# AIDR – AI Model Card

## 1. Project
Artificial Intelligence Dispute Resolution (AIDR)

## 2. Model Purpose
AIDR uses machine learning to classify dispute descriptions into categories and estimate dispute severity.

## 3. Models
- Category Classification: Multinomial Naive Bayes
- Severity Classification: Multinomial Naive Bayes

## 4. Dataset
- Dataset: Synthetic dispute dataset
- Total records: 45
- Categories: Rental, Employment, Consumer, Neighbour, Contract, Business
- Training records used for evaluation: 36
- Testing records used for evaluation: 9

## 5. Evaluation Results
- Correct predictions: 8
- Total test records: 9
- Accuracy: 88.89%

Category-wise results:
- Contract: 100%
- Rental: 75%
- Business: 100%
- Employment: 100%
- Consumer: 100%

## 6. Limitations
- The dataset is small and synthetic.
- Evaluation uses only 9 test records.
- Results may not represent real-world legal disputes.
- Severity predictions require separate validation.
- The model does not provide legally binding decisions.

## 7. Responsible Use
AIDR is an experimental decision-support prototype. Its predictions are preliminary and must be reviewed by qualified human professionals.

## 8. Future Improvements
- Expand the dataset with reliable, legally reviewed examples.
- Perform stratified cross-validation.
- Improve model evaluation.
- Test with diverse real-world cases under appropriate privacy safeguards.
