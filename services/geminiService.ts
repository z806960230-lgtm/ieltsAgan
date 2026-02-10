import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentResult } from "../types";

export const evaluateSpeech = async (audioBase64: string, topicQuestion: string): Promise<AssessmentResult> => {
  // 获取 API KEY
  const apiKey = process.env.API_KEY;
  
  if (!apiKey || apiKey === "undefined" || apiKey === "") {
    throw new Error("检测到 API Key 未配置。请在部署环境（如 GitHub Secrets 或 Vercel）中设置名为 API_KEY 的变量。");
  }

  // 初始化 AI 客户端
  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "audio/webm",
              data: audioBase64
            }
          },
          {
            text: `你是一位资深的雅思口语考官。
            请根据提供的录音，针对题目：“${topicQuestion}” 进行深度评估。
            
            评估要求：
            1. 准确转录出考生的口语内容。
            2. 给出总分 (Overall Band Score, 0-9分，允许0.5步进)。
            3. 分别针对流利性(Fluency)、词汇丰富度(Lexical Resource)、语法多样性及准确性(Grammar)、发音(Pronunciation)给出分数和中文评价。
            4. 提供3条具体的提分建议（用中文）。

            必须严格按 JSON 格式返回，不得包含任何 Markdown 代码块标签。`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallBand: { type: Type.NUMBER },
            transcript: { type: Type.STRING },
            fluency: {
              type: Type.OBJECT,
              properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING } },
              required: ["score", "feedback"]
            },
            lexical: {
              type: Type.OBJECT,
              properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING } },
              required: ["score", "feedback"]
            },
            grammar: {
              type: Type.OBJECT,
              properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING } },
              required: ["score", "feedback"]
            },
            pronunciation: {
              type: Type.OBJECT,
              properties: { score: { type: Type.NUMBER }, feedback: { type: Type.STRING } },
              required: ["score", "feedback"]
            },
            generalSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["overallBand", "transcript", "fluency", "lexical", "grammar", "pronunciation", "generalSuggestions"]
        }
      }
    });

    if (!response.text) {
      throw new Error("AI 考官未能生成结果。可能是因为录音质量过低或内容不足。");
    }

    return JSON.parse(response.text) as AssessmentResult;
  } catch (error: any) {
    console.error("IELTS Evaluation API Error:", error);
    throw new Error(`评分系统异常: ${error.message || "未知错误，请检查网络或 API 配置"}`);
  }
};