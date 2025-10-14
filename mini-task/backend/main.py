"""
FastAPI backend for TPCC mini-task
- /health  : simple health check (GET)
- /extract : naive keyword extraction (POST)

This file includes clear comments for review.
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re

# Create the FastAPI app instance
app = FastAPI(title="TPCC Mini Task API")

# --- CORS setup -------------------------------------------------------------
# Allow local frontends (Vite dev server or CRA) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite default
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],        # allow GET/POST/etc.
    allow_headers=["*"],        # allow common headers like Content-Type
)

# --- Request model ----------------------------------------------------------
class ExtractReq(BaseModel):
    """Pydantic model describing the expected JSON body for /extract."""
    text: str

# --- Very small English stopword list --------------------------------------
STOPWORDS = set(
    """
    a an the and or but if then else for to of on in with by from at as is are was were be been being
    this that these those i you he she it we they me him her them my your his their our ours yours
    have has had do did does doing not no yes can could should would will just into over under than
    via using use used about like so such very more most much many per each own same own's
    """.split()
)

# Regex to keep only alphabetic tokens; keeps example simple & deterministic
TOKEN_RE = re.compile(r"[A-Za-z]+")

# --- Routes -----------------------------------------------------------------
@app.get("/health")
async def health():
    """Health probe for the frontend button/test scripts."""
    return {"status": "ok"}

@app.post("/extract")
async def extract(req: ExtractReq):
    """Naive keyword extractor.

    Steps:
      1) Use regex to tokenize only alphabetic sequences
      2) Lowercase all tokens
      3) Filter stopwords and short tokens (len < 3)
      4) De-duplicate while preserving original order
      5) Truncate to a small top-N (here 8) to keep UI tidy
    """
    # 1) tokenize to alpha tokens only
    tokens = [t.lower() for t in TOKEN_RE.findall(req.text)]

    # 2) filter stopwords + len>=3
    filtered = [t for t in tokens if len(t) >= 3 and t not in STOPWORDS]

    # 3) dedupe while preserving order
    seen = set()
    keywords = []
    for t in filtered:
        if t not in seen:
            seen.add(t)
            keywords.append(t)

    # 4) limit the list length to a friendly range for display
    keywords = keywords[:8]

    return {"keywords": keywords}
