# backend/app.py
from flask import Flask, render_template, request,jsonify
import requests
import psycopg2, os
from dotenv import load_dotenv

from nltk.sentiment.vader import SentimentIntensityAnalyzer
import nltk
nltk.download('vader_lexicon')
load_dotenv()


app = Flask(__name__, template_folder='../frontend/templates', static_folder='../frontend/static')
DB_CONFIG = {
    "dbname": "postgres",
    "user": "postgres",
    "password": "postgres",
    "host": "localhost",
    "port": "5432"
}


def analyze_sentiment(text):
    sia = SentimentIntensityAnalyzer()
    scores = sia.polarity_scores(text.lower())
    compound_score = scores['compound']
    if compound_score >= 0.5:
        return "Positive",compound_score
    elif compound_score < -0.5:
        return "Negative",compound_score
    else:
        return "Neutral",compound_score
    

    

@app.route('/')
def index():
    """Renders the main page"""
    return render_template('index.html')

@app.route('/api/search', methods=['POST'])
def search():
    """Dynamic API endpoint for JavaScript Fetch calls"""
    data = request.get_json()
    topic = data.get('topic','general').lower()
    sentiment_filter = data.get('filter', 'All')
    
    api_key = os.getenv("NEWS_API_KEY")
    print(f"---DEBUG: API Key is {api_key}---")
    url = f'https://newsapi.org/v2/everything?q={topic}&language=en&sortBy=publishedAt&apiKey={api_key}'
    
    try:
        response = requests.get(url).json()
        if response.get("status") == "error":
            print(f"API Error: {response.get('message')}")
            return jsonify({"error": response.get('message')}), 400
        articles = response.get("articles", [])
        
        if not articles:
            url = f'https://newsapi.org/v2/everything?q=news&language=en&apiKey={api_key}'
            response = requests.get(url).json()
            articles = response.get("articles", [])
        news_list = []
        for art in articles[:30]:
            title = art.get('title')
            link = art.get('url')
            if title and link and title !="[Removed]":
                sentiment_label,score=analyze_sentiment(title)

            if sentiment_filter == "All" or sentiment_label == sentiment_filter:
                news_list.append({
                    'title': title,
                    'sentiment': sentiment_label,
                    'sentiment_score': score,
                    'url': link
            })
        return jsonify(news_list[:30])
    
    except Exception as e:
        print(f"API Error: {e}")
        return jsonify({"error": "Failed to fetch news"}), 500

if __name__ == '__main__':
    app.run(debug=True)