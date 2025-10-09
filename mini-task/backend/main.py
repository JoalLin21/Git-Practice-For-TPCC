from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Resumai Backend")

# 允许本地前端访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

from pydantic import BaseModel
import re

class ExtractReq(BaseModel):
    text: str

STOPWORDS = {
    "a","an","the","is","are","am","was","were","be","been","being",
    "and","or","but","if","then","else","for","to","of","on","in","at",
    "by","with","from","as","it","this","that","these","those","you","your",
    "i","we","they","he","she","them","us","our","his","her","their"
}

def simple_keywords(text: str, k: int = 10):
    # 1) 按字母序列分词（忽略数字/标点），统一小写
    tokens = re.findall(r"[A-Za-z]{3,}", text.lower())
    # 2) 去停用词 + 3) 仅保留长度≥3 已由正则保证
    # 4) 去重并保留出现顺序
    seen = set()
    kws = []
    for t in tokens:
        if t in STOPWORDS: 
            continue
        if t not in seen:
            seen.add(t)
            kws.append(t)
        if len(kws) >= k:
            break
    return kws

@app.post("/extract")
def extract(req: ExtractReq):
    kws = simple_keywords(req.text, k=10)
    return {"keywords": kws}