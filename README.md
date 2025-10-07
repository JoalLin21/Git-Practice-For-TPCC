#  Git Practice for TPCC — mini task

### 技术栈：
- **后端（Backend）**：Python + FastAPI  
- **前端（Frontend）**：JavaScript + React  

---

## 任务目标

本次任务目标是实现一个前后端连通的 Web 应用，完成以下两个核心功能：

1. **健康检查（Health Check）**  
   - 用户点击按钮后，前端调用后端的 `/health` 接口。  
   - 前端显示返回结果（如 “Backend is healthy ✅”）。

2. **关键词提取（Keyword Extraction）**  
   - 用户在文本框中输入自己的经历或简历内容。  
   - 点击按钮后，将内容以对话框的形式发送在chat history里，并由前端提交给后端的 `/extract` 接口。  
   - 后端返回提取出的关键词，前端以 **bullet point 列表** 的形式，像对话回复一样展示在chat hisotry里面。

---

## 详细要求

### 后端（FastAPI）

请实现两个接口：

| 接口路径 | 方法 | 功能说明 |
|-----------|------|----------|
| `/health` | GET | 返回 `{ "status": "ok" }` 用于健康检查 |
| `/extract` | POST | 接收用户输入文本，返回提取的关键词（以 bullet point 列表形式展示） |

**sample request:**
```json
{
  "text": "Developed backend APIs using Python and FastAPI on AWS."
}
```
**sample response:**
```json
{
  "keywords": ["backend", "python", "fastapi", "aws"]
}
```

关键词提取逻辑可以非常简单，例如：

 - 按空格或标点分词
 - 去掉停用词（如 a, the, is 等）
 - 只保留字母长度 ≥ 3 的词
 - 去重后返回前 5-10 个关键词


### 前端（React）

前端界面只需要包含以下两个部分：
1. 健康检查按钮
    - 按钮文字：Check Backend Health
    - 点击后调用 /health
    - 在页面上显示接口返回结果

2. 关键词提取区
    - 一个多行文本框（输入用户经历）
    - 一个按钮：Extract Keywords
    - 点击后调用 /extract 接口
    - 将返回的关键词以 bullet points (•) 展示在页面上

界面结构示意（示例）：
```
+--------------------------------------------------------+
| [ Button: Check Backend Health ] -> Backend is healthy |
|--------------------------------------------------------|
|                    Chat History                        |
|                                                        |
|                           +-------------------+        |
|                           | my experience:    |        |
|                           | Developed a python|        |
|                           | backend system usi|        |
|                           | ng fastapi and dep|        |
|                           | loyed it on aws.  |        |
|                           +-------------------+>>      |
|   +-------------+                                      |
|   | Keywords:   |                                      |
|   | • backend   |                                      |
|   | • python    |                                      |
|   | • fastapi   |                                      |
|   | • aws       |                                      |
| <<+-------------+                                      |
|                                                        |
|               [ Textarea: 输入你的经历 ]                |
|               [ Button: Extract Keywords]              |
|                                                        |
+--------------------------------------------------------+
```

### 示例目录
```
Git-Practice-For-TPCC/
  mini-task/
    backend/
        main.py
        other_files...
    frontend/
        src/
          App.jsx
          api.js
          other_files...
```

### 提交步骤

1. Clone 仓库：https://github.com/JikunLiu101/Git-Practice-For-TPCC.git

2. 创建个人分支：
```
git checkout -b dev/<你的名字>
```

3. 添加项目代码：
```
mini-task/
  backend/
  frontend/
```

4. 在开发过程中进行多次提交：
```
git add ./mini-task/frontend/app.jsx
git commit -m "feat: add textbox in app.jsx for frontend"
```

5. Push 并发起 Pull Request 到 main 分支
```
git push -u origin dev/<你的名字>
```

6. Checklist（提交前自查）
- [ ] /health 接口返回 { "status": "ok" }
- [ ] /extract 接口能正确返回关键词列表
- [ ] 有 “Check Backend Health” 按钮并能显示结果
- [ ] 有文本输入框和 “Extract Keywords” 按钮
- [ ] 能正确展示返回的关键词（以 bullet points 显示）
- [ ] 代码中有简短注释
- [ ] 已提交到 dev/<你的名字> 分支并创建 PR