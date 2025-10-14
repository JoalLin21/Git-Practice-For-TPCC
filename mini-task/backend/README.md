# FastAPI backend


## Create & activate venv (one-time)
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate


## Install deps
pip install -r requirements.txt


## Run
uvicorn main:app --reload --host 0.0.0.0 --port 8000


# Test
curl http://localhost:8000/health
curl -X POST http://localhost:8000/extract -H "Content-Type: application/json" -d '{"text":"Developed backend APIs using Python and FastAPI on AWS."}'