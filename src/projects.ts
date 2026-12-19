export type Project = {
  id: string
  title: string
  category: string
  tags: string[]
  badge: string
  theme?: 'cyan' | 'green' | 'violet' | 'blue'
  summary: string
  problem: string
  approach: string
  metrics: string
  highlights: string[]
  stack: string[]
  links: [string, string][]
}

const git = 'https://github.com/ephrem123-star'

export const projects: Project[] = [
  {
    id: 'maize', title: 'Automated Maize Leaf Disease Classification', theme: 'cyan',
    category: 'Deep Learning • Computer Vision • Explainable AI', tags: ['ML/DL'], badge: 'Live Deployment',
    summary: 'Classifies four maize leaf conditions using transfer learning with Grad-CAM visual explanations.',
    problem: 'Identify maize leaf conditions from images and make the predictions easier to interpret.',
    approach: 'Compared a baseline CNN with MobileNetV2, ResNet50, and EfficientNetB0. The Streamlit app classifies four conditions and overlays Grad-CAM heatmaps to highlight image regions that influenced the prediction.',
    metrics: '97.91% test accuracy with EfficientNetB0.',
    highlights: ['Compared CNN, MobileNetV2, ResNet50 & EfficientNetB0', '97.91% test accuracy with EfficientNetB0', 'Grad-CAM heatmaps in a Streamlit web app'],
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Scikit-learn', 'Streamlit'],
    links: [['Live Demo', 'https://ephrem-maize-disease-detection.streamlit.app/'], ['GitHub', `${git}/Senior_project_automated_maize_leafe_desease_classfication`]],
  },
  {
    id: 'fertilizer', title: 'Fertilizer Recommendation System', theme: 'green',
    category: 'Machine Learning • Agricultural Data Science', tags: ['ML/DL'], badge: 'Live Deployment',
    summary: 'Recommends suitable fertilizers from soil nutrients, crop type, and environmental conditions. Developed during my ESS internship.',
    problem: 'Support agricultural decisions by recommending a fertilizer for a given crop and set of soil and environmental conditions.',
    approach: 'Preprocessed the inputs, selected features, and trained a Random Forest classifier. The Streamlit app lets users enter crop, soil nutrient, and environmental information to get a recommendation.',
    metrics: '99.5% reported testing accuracy.',
    highlights: ['Data preprocessing and feature selection', 'Random Forest classifier with 99.5% reported testing accuracy', 'Interactive Streamlit deployment'],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Streamlit'],
    links: [['Live Demo', 'https://fertilizer-recommendation-system-ml-4i8czxukfrahfci8vwbjsy.streamlit.app/'], ['GitHub', 'https://github.com/ephrem123-star/fertilizer-recommendation-system-ml']],
  },
  {
    id: 'bigmart', title: 'BigMart Sales Forecasting & Business Intelligence', theme: 'violet',
    category: 'Machine Learning • Data Analytics • Business Intelligence', tags: ['ML/DL', 'Analytics/BI'], badge: 'Live Prediction Application',
    summary: 'Combines an XGBoost sales predictor with a Power BI report on stores, product categories, and sales trends.',
    problem: 'Estimate retail sales and make store performance and sales trends easier to review.',
    approach: 'Preprocessed the data, engineered features, and evaluated the XGBoost model before deploying the interactive Streamlit sales predictor. The Power BI component analyzes store performance, sales by product category, and historical trends. It is available as a static PDF in its repository, not as an interactive online dashboard.',
    metrics: 'No numerical model performance metric was supplied for this portfolio.',
    highlights: ['Feature engineering and XGBoost modeling', 'Interactive sales prediction app', 'Power BI report available as a static PDF preview'],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Power BI', 'Matplotlib', 'Seaborn'],
    links: [['Live Sales Prediction', 'https://bigmart-sales-analytics.streamlit.app/'], ['ML Source Code', `${git}/my_first_machine_learning_project`], ['View Power BI Dashboard', `${git}/ms_powerbi_dashboard`]],
  },
  {
    id: 'nexacart', title: 'NexaCart — Full-Stack E-Commerce Web Application', theme: 'blue',
    category: 'Full-Stack Development • E-Commerce • Cloud Deployment', tags: ['Full-Stack'], badge: 'Fully Deployed',
    summary: 'Database-backed e-commerce app with authentication, cart and checkout, and admin product management. Checkout supports payment-method selection only, not card payment processing.',
    problem: 'Build a deployed storefront that supports both the customer shopping flow and admin product management.',
    approach: 'Built the Flask and Jinja2 app around a relational MySQL schema with CRUD, a role-based navbar, authentication, and admin image uploads. The app runs on Render with Gunicorn and uses Railway MySQL.',
    metrics: 'No numerical performance metric was supplied. Checkout does not process card payments.',
    highlights: ['Relational models and CRUD with MySQL', 'Authentication, role-based navigation, and admin uploads', 'Cart and order workflows', 'Render deployment with Gunicorn and Railway MySQL'],
    stack: ['Python', 'Flask', 'MySQL', 'Gunicorn', 'Render', 'Railway', 'HTML', 'CSS', 'Jinja2'],
    links: [['Live Demo', 'https://flask-ecommerce-c1ok.onrender.com'], ['GitHub', `${git}/flask-ecommerce`]],
  },
  {
    id: 'anomaly', title: 'Time-Series Anomaly Detection Using LSTM Autoencoder',
    category: 'Deep Learning • Time-Series Analysis', tags: ['ML/DL'], badge: 'Repository Project',
    summary: 'Unsupervised detection of abnormal time-series patterns using autoencoder reconstruction error.',
    problem: 'Detect unusual observations in time-series data without requiring supervised training labels.',
    approach: 'Compared RNN, LSTM, and GRU autoencoders on Yahoo S5, using statistical thresholding on reconstruction error. LSTM was selected based on reported stability.',
    metrics: 'Reported detected anomalies: RNN 10 · LSTM 8 · GRU 8.',
    highlights: ['Yahoo S5 dataset', 'RNN, LSTM, and GRU autoencoder comparison', 'Statistical thresholding; LSTM selected for reported stability'],
    stack: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Pandas', 'Matplotlib'],
    links: [['GitHub Repository', `${git}/time_series_anomaly_detection_autoencoder_RNN`]],
  },
  {
    id: 'loan', title: 'Loan Approval Prediction Using Machine Learning',
    category: 'Machine Learning • Financial Analytics', tags: ['ML/DL', 'Analytics/BI'], badge: 'Academic Project',
    summary: 'Classifies loan approval outcomes from applicant financial and demographic features. Not intended for production lending decisions.',
    problem: 'Compare classification approaches on a loan approval dataset in an academic setting.',
    approach: 'Cleaned and explored the data, engineered features, and compared Logistic Regression, Random Forest, and XGBoost on 4,269 records.',
    metrics: '98.8% reported accuracy with XGBoost.',
    highlights: ['4,269 records; data cleaning, EDA, and feature engineering', 'Logistic Regression, Random Forest, and XGBoost comparison', '98.8% reported accuracy with XGBoost'],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Matplotlib', 'Seaborn'],
    links: [['GitHub Repository', `${git}/loan_approval_prediction_ml_project`]],
  },
  {
    id: 'mnist', title: 'CNN-Based Handwritten Digit Classification',
    category: 'Deep Learning • Computer Vision', tags: ['ML/DL'], badge: 'Repository Project',
    summary: 'Classifies handwritten digits with a Keras CNN and compares how different optimizers affect accuracy.',
    problem: 'Classify handwritten digits and evaluate how the optimizer affects test accuracy.',
    approach: 'Trained a Keras convolutional neural network using MNIST and compared three optimizers: Adam, Adadelta, and SGD.',
    metrics: '99.04% test accuracy with Adam.',
    highlights: ['70,000 grayscale MNIST images', 'Keras CNN; compared Adam, Adadelta, and SGD', '99.04% test accuracy with Adam'],
    stack: ['Python', 'TensorFlow', 'Keras', 'NumPy', 'Matplotlib'],
    links: [['GitHub Repository', `${git}/first_deep_learning_project_minist_handwriteen_digit_recognition_CNN`]],
  },
  {
    id: 'churn', title: 'Telecom Customer Churn Prediction',
    category: 'Machine Learning • Customer Analytics', tags: ['ML/DL', 'Analytics/BI'], badge: 'Synthetic Data Demo',
    summary: 'Random Forest classification threshold experiment using synthetic churn data, not real telecom customer records.',
    problem: 'Explore how a decision threshold changes churn classification outcomes on synthetic data.',
    approach: 'Trained a Random Forest classifier and evaluated threshold trade-offs using accuracy, precision, recall, F1, and ROC-AUC.',
    metrics: 'Accuracy 74.70% · Precision 16.99% · Recall 29.91% · F1 21.67% · ROC-AUC 0.6288.',
    highlights: ['Random Forest trained on synthetic data', 'Explored classification threshold selection', 'Evaluated precision, recall, F1, and ROC-AUC'],
    stack: ['Python', 'Random Forest', 'Machine Learning', 'Classification Metrics'],
    links: [['GitHub Repository', `${git}/Telecom_Churn_Project`]],
  },
]
