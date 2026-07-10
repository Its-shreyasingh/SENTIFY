# Sentify

Sentify is an intelligent news aggregator that not only fetches current news updates but also analyzes the underlying emotional tone of articles in real-time. By leveraging advanced Natural Language Processing (NLP), Sentify categorizes and presents news with deep sentiment insights (Positive, Neutral, Negative), helping users consume media more mindfully and filter out negativity when needed.

---

##  Features

- **Real-Time News Aggregation:** Pulls the latest headlines across multiple categories (Tech, Business, Science, Health, etc.).
- **Rule-Based Sentiment Analysis:** Utilizes the **NLTK (Natural Language Toolkit)** library to evaluate the emotional tone of headlines and summaries instantly.
- **Sentiment-Based Filtering:** Dynamically filter news feeds based on mood (e.g., show only positive news for a brighter morning feed).
- **Asynchronous Performance:** Built entirely as an asynchronous service using FastAPI to ensure ultra-fast API response times.
- **Clean API Architecture:** Follows a modular Low-Level Design (LLD) using clear separation of concerns (Routers, Services, Schemas).

---

##  Tech Stack

- **Backend:** Python 3.10+, FastAPI (Asynchronous Web Framework)
- **NLP Engine:** NLTK (Natural Language Toolkit) -> `vader_lexicon`
- **Data Parsing & HTTP:** Pydantic v2 (Data Validation), HTTPX (Async HTTP Requests)
- **Server:** Uvicorn

---

##  Project Architecture

The repository follows a clean, maintainable enterprise structure for FastAPI applications:

```text
SENTIFY/
├── app/
│   ├── __init__.py
│   ├── main.py                 # Application entry point
│   ├── config.py               # Environment configuration & API keys
│   ├── api/
│   │   ├── __init__.py
│   │   └── endpoints.py        # API Route definitions
│   ├── services/
│   │   ├── __init__.py
│   │   ├── news_service.py     # Fetches & aggregates external news
│   │   └── nlp_service.py      # Handles NLTK VADER sentiment processing
│   └── schemas/
│       ├── __init__.py
│       └── news_schema.py      # Pydantic models for request/response validation
├── .env.example                # Example environment file
├── .gitignore
├── README.md
└── requirements.txt            # Python dependencies
```
##  Installation & Setup

Follow these steps to set up and run Sentify locally on your machine.

### 1. Prerequisites
Ensure you have the following installed:
- Python 3.10 or higher
- Git

### 2. Clone the Repository
```bash
git clone [https://github.com/Its-shreyasingh/SENTIFY.git](https://github.com/Its-shreyasingh/SENTIFY.git)
cd SENTIFY
```
### 3. Create a Virtual Environment
```bash
# Create environment
python -m venv venv

# Activate environment
# On Windows (Command Prompt/Git Bash):
source venv/Scripts/activate

# On Mac/Linux:
source venv/bin/activate
```
### 4. Install Dependencies
```bash
pip install -r requirements.txt
```
### 5. Environment Configuration
Create a `.env` file in the root directory and add your external API credentials:
```env
PORT=8000
HOST=127.0.0.1

# External News API Key
NEWS_API_KEY=your_news_api_key_here
```
### 6. Run the Application
Start the application directly using the Python file:
```bash
python app/main.py
```
## 📡 API Documentation & Endpoints

Once the application is running, you can access the interactive Swagger UI documentation at:
**`http://127.0.0.1:8000/docs`**

### Key Endpoints

#### 1. Fetch Aggregated News with Sentiment
* **Endpoint:** `GET /api/v1/news`
* **Query Parameters:**
  - `category` (optional): e.g., `technology`, `business`, `science`
  - `sentiment` (optional): Filter results by `POSITIVE`, `NEUTRAL`, or `NEGATIVE`
* **Response Sample:**
```json
[
  {
    "title": "Breakthrough in Fusion Energy Simulation Announced",
    "source": "TechCrunch",
    "url": "[https://example.com/fusion-energy](https://example.com/fusion-energy)",
    "published_at": "2026-07-10T14:30:00Z",
    "sentiment": "POSITIVE",
    "compound_score": 0.82,
    "summary": "Researchers have successfully simulated a stable fusion reaction using next-gen algorithms..."
  }
]
```
#### 2. Health Check
* **Endpoint:** `GET /health`
* **Description:** Returns the operational status of the API and its internal processing modules.

---

##  Contributing

Contributions make the open-source community an amazing place to learn, inspire, and create. 

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
---

##  Screenshots

1. Dashboard Landing Page
<img width="1685" height="802" alt="Screenshot 2026-05-20 234122" src="https://github.com/user-attachments/assets/8b3e30b0-0da6-4e01-8bc6-7d3952e94f20" />
2. Category Dropdown Menu
<img width="1582" height="617" alt="Screenshot 2026-05-20 234506" src="https://github.com/user-attachments/assets/2bb66203-23e1-440b-9e5a-9433a9751cf9" />
3. Sentiment Filter Options
<img width="1500" height="512" alt="Screenshot 2026-05-20 234209" src="https://github.com/user-attachments/assets/e6ff2811-e900-449b-821f-abb07559226f" />
4. Real-time NLP Processing Status
<img width="1570" height="481" alt="Screenshot 2026-05-20 234247" src="https://github.com/user-attachments/assets/078b3d9a-c398-4b13-a5d0-e783bc41c245" />
5. News Sentiment Analysis Cards
<img width="1877" height="922" alt="Screenshot 2026-05-20 234326" src="https://github.com/user-attachments/assets/b4e9c442-6a5f-4195-8584-2edca1109ee7" />
