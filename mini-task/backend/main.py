from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re
from collections import Counter

app = FastAPI(title="TPCC Mini Task API")

# 允许本地前端跨域（Vite 默认 5173）
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ExtractIn(BaseModel):
    text: str

class ExtractOut(BaseModel):
    keywords: list[str]

# 简易英文停用词
STOPWORDS = set("""
a an the and or is are was were be been being am i you he she it we they them
to for of on in at by with from as that this those these there here their its
my your our his her than then into over under above below about out up down
""".split())

TOKEN_RE = re.compile(r"[A-Za-z']+")

def simple_keyword_extract(text: str, top_k: int = 10) -> list[str]:
    tokens = [t.lower() for t in TOKEN_RE.findall(text)]
    tokens = [t for t in tokens if len(t) >= 3 and t not in STOPWORDS]
    if not tokens:
        return []
    # 频次排序 + 稳定去重
    freq = Counter(tokens)
    sorted_tokens = sorted(freq.items(), key=lambda x: (-x[1], x[0]))
    uniq = []
    seen = set()
    for w, _ in sorted_tokens:
        if w not in seen:
            uniq.append(w)
            seen.add(w)
        if len(uniq) >= top_k:
            break
    return uniq

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/extract", response_model=ExtractOut)
def extract(payload: ExtractIn):
    kws = simple_keyword_extract(payload.text, top_k=10)
    return {"keywords": kws}
