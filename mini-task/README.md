Git Practice for TPCC - Mini Task

一个简单的前后端连通的 Web 应用，实现健康检查和关键词提取功能。
技术栈

    后端: Python + FastAPI
    前端: JavaScript + React

功能特性

    健康检查: 检测后端服务是否正常运行
    关键词提取: 从用户输入的文本中提取关键词，并以对话形式展示

项目结构

Git-Practice-For-TPCC/
  mini-task/
    backend/
      main.py              # FastAPI 后端主程序
      requirements.txt     # Python 依赖
    frontend/
      src/
        App.jsx           # React 主组件
        App.css           # 样式文件
        api.js            # API 调用工具
      package.json        # Node.js 依赖

快速开始
后端启动

    进入后端目录：

bash

cd backend

    安装依赖：

bash

pip install -r requirements.txt

    启动后端服务：

bash

python main.py

后端将运行在 http://localhost:8000
前端启动

    进入前端目录：

bash

cd frontend

    安装依赖：

bash

npm install

    启动前端开发服务器：

bash

npm start

前端将运行在 http://localhost:3000
API 接口说明
1. 健康检查

端点: GET /health

响应:
json

{
  "status": "ok"
}

2. 关键词提取

端点: POST /extract

请求体:
json

{
  "text": "Developed backend APIs using Python and FastAPI on AWS."
}

响应:
json

{
  "keywords": ["backend", "python", "fastapi", "aws"]
}

使用说明

    点击 "Check Backend Health" 按钮检查后端服务状态
    在文本框中输入你的经历或简历内容
    点击 "Extract Keywords" 按钮提取关键词
    在聊天历史中查看提取结果

关键词提取逻辑

    将文本转换为小写
    按空格和标点符号分词
    过滤停用词（如 a, the, is 等）
    只保留长度 ≥ 3 的单词
    去重并返回前 10 个关键词

注意事项

    确保后端服务在前端之前启动
    后端默认端口为 8000，前端默认端口为 3000
    如需修改端口，请同步更新 frontend/src/api.js 中的 API_BASE_URL

