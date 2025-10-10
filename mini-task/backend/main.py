from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re

app = FastAPI()

# 配置 CORS，允许前端访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 生产环境中应该指定具体的前端域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 停用词列表
STOP_WORDS = {
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
    'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
    'to', 'was', 'will', 'with', 'i', 'my', 'me', 'we', 'our', 'you',
    'your', 'this', 'these', 'those', 'am', 'been', 'being', 'have',
    'had', 'do', 'does', 'did', 'but', 'if', 'or', 'because', 'until',
    'while', 'about', 'against', 'between', 'into', 'through', 'during',
    'before', 'after', 'above', 'below', 'up', 'down', 'out', 'off',
    'over', 'under', 'again', 'further', 'then', 'once'
}

class TextInput(BaseModel):
    text: str

class KeywordResponse(BaseModel):
    keywords: list[str]

@app.get("/health")
def health_check():
    """健康检查接口"""
    return {"status": "ok"}

@app.post("/extract", response_model=KeywordResponse)
def extract_keywords(input_data: TextInput):
    """关键词提取接口"""
    text = input_data.text.lower()
    
    # 使用正则表达式提取所有单词
    words = re.findall(r'\b[a-z]+\b', text)
    
    # 过滤：去除停用词，只保留长度 >= 3 的词
    filtered_words = [
        word for word in words 
        if word not in STOP_WORDS and len(word) >= 3
    ]
    
    # 去重并保持顺序（使用 dict.fromkeys 技巧）
    unique_words = list(dict.fromkeys(filtered_words))
    
    # 返回前 10 个关键词
    keywords = unique_words[:10]
    
    return {"keywords": keywords}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)