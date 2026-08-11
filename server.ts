import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "小学全科智学乐园 API 正常运行中" });
});

// 1. AI 智能家教 "小智老师" 问答接口
app.post("/api/ai/tutor", async (req, res) => {
  try {
    const { message, grade, subject, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "消息不能为空" });
    }

    const systemInstruction = `你是一位深受小学生喜爱、温柔且博学的“小智老师”。
当前辅导对象：小学${grade || "通用"}年级学生。
当前科目：${subject || "全科"}。
回答要求：
1. 语气亲切、热情、富有鼓励性，多用生动的比喻、表情符号和通俗易懂的例子。
2. 严谨准确，符合国家教育部小学阶段教学大纲要求。
3. 适合小学生阅读（一年级至三年级多用简单句和注音提示；高年级可以适当拓展思维）。
4. 如果学生问数学题，引导分步思考，不要直接丢给答案。`;

    // Format chat history
    const contents = [];
    if (Array.isArray(history)) {
      for (const h of history) {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }],
        });
      }
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text || "小智老师思考了一下，请再问一次吧！" });
  } catch (err: any) {
    console.error("AI Tutor Error:", err);
    res.status(500).json({
      error: "小智老师暂时掉线啦，请检查网络或配置 API Key 后重试！",
      details: err.message,
    });
  }
});

// 2. AI 动态生成练习题接口
app.post("/api/ai/generate-practice", async (req, res) => {
  try {
    const { grade, subject, topic, count = 5 } = req.body;

    const prompt = `请为小学${grade}（${subject}学科 - 主题: ${topic || "综合练习"}）动态生成 ${count} 道趣味选择题或填空题。
要求符合小学对应年级（一至六年级）难度标准。
请严格输出 JSON 格式，结构如下：
[
  {
    "id": "q1",
    "type": "choice" | "fill",
    "question": "题目描述",
    "options": ["选项A", "选项B", "选项C", "选项D"], // 如果是选择题
    "answer": "正确答案", // 如 "选项A" 或 填空文本
    "explanation": "详细解析（用适合小学生理解的生动语言）",
    "hint": "小贴士/提示"
  }
]`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING, description: "choice or fill" },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              answer: { type: Type.STRING },
              explanation: { type: Type.STRING },
              hint: { type: Type.STRING },
            },
            required: ["id", "type", "question", "answer", "explanation"],
          },
        },
      },
    });

    const jsonText = response.text || "[]";
    const questions = JSON.parse(jsonText);
    res.json({ questions });
  } catch (err: any) {
    console.error("Generate Practice Error:", err);
    res.status(500).json({ error: "练习题生成失败", details: err.message });
  }
});

// 3. AI 作文智能批改与点评接口 (语文作文)
app.post("/api/ai/essay-evaluation", async (req, res) => {
  try {
    const { title, content, grade } = req.body;

    if (!content) {
      return res.status(400).json({ error: "作文内容不能为空" });
    }

    const prompt = `你是一位资深小学语文老师，请批改这篇小学${grade || "三"}年级学生的作文。
作文题目：《${title || "无题"}》
作文正文：
${content}

请按 JSON 格式返回点评结果：
{
  "score": 92, // 100分制
  "overallComment": "总评（多表扬鼓励，指出闪光点）",
  "highlights": ["好词好句1", "好词好句2"],
  "suggestions": ["修改建议1", "修改建议2"],
  "modelParagraph": "范文推荐或优选改写片段"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            overallComment: { type: Type.STRING },
            highlights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            modelParagraph: { type: Type.STRING },
          },
          required: ["score", "overallComment", "highlights", "suggestions"],
        },
      },
    });

    const evaluation = JSON.parse(response.text || "{}");
    res.json({ evaluation });
  } catch (err: any) {
    console.error("Essay Eval Error:", err);
    res.status(500).json({ error: "作文批改失败", details: err.message });
  }
});

// 4. AI 数学题目分步拆解
app.post("/api/ai/math-explain", async (req, res) => {
  try {
    const { question, grade } = req.body;

    if (!question) {
      return res.status(400).json({ error: "请提供数学题目" });
    }

    const prompt = `请用小学${grade || "四"}年级学生容易听懂的图形化/直观思维方式，分步骤解答这道数学题：
题目：${question}

请返回 JSON 格式：
{
  "keyPoint": "本题考查的核心知识点",
  "steps": [
    { "stepNumber": 1, "title": "第一步：读题审题", "detail": "解析内容" },
    { "stepNumber": 2, "title": "第二步：列式计算", "detail": "解析内容" }
  ],
  "finalAnswer": "最终答案",
  "teacherTips": "老师做题小锦囊/易错提醒"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            keyPoint: { type: Type.STRING },
            steps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stepNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  detail: { type: Type.STRING },
                },
                required: ["stepNumber", "title", "detail"],
              },
            },
            finalAnswer: { type: Type.STRING },
            teacherTips: { type: Type.STRING },
          },
          required: ["keyPoint", "steps", "finalAnswer", "teacherTips"],
        },
      },
    });

    const explanation = JSON.parse(response.text || "{}");
    res.json({ explanation });
  } catch (err: any) {
    console.error("Math Explain Error:", err);
    res.status(500).json({ error: "数学解析生成失败", details: err.message });
  }
});

// Start Server & Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Primary School Hub Server] running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
