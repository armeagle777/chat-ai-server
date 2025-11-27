import { ChatOllama } from "@langchain/ollama";


export const llm = new ChatOllama({
  model: "deepseek-r1:7b",                  
  temperature: 0,
});





