import { Request, Response } from 'express';
import { chatOrchestrator } from '../ai/orchestrator/chatOrchestrator.js';

export const aiQuery = async (req: Request, res: Response) => {
  const { query } = req.body;

  try {
    const result = await chatOrchestrator(query, {});
    if (result.type === 'need_parameters') {
      res.json({ text: result.message, cards: [] });
    } else {
      res.json(result);
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// SSE (Server-Sent Events) for streaming text only
export const aiStream = async (req: Request, res: Response) => {
  const { query } = req.query as { query?: string };

  if (!query) {
    res.status(400).end('Missing query');
    return;
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });

  try {
    // For demo: we just get the full response and stream it line by line
    const result = await chatOrchestrator(query, {});

    if (result.type === 'need_parameters') {
      res.write(`data: ${JSON.stringify({ error: result.message })}\n\n`);
      res.end();
      return;
    }

    // result is final_result
    const finalResult = result as { type: 'final_result'; text: string; cards: any[] };
    const lines = finalResult.text.split(/(\. |\n)/); // naive segmentation

    for (const line of lines) {
      if (!line?.trim()) continue;
      res.write(`data: ${JSON.stringify({ chunk: line })}\n\n`);
    }

    // send final cards once at the end
    res.write(`data: ${JSON.stringify({ done: true, cards: finalResult.cards })}\n\n`);
    res.end();
  } catch (err: any) {
    res.write(`data: ${JSON.stringify({ error: err.message })}\n\n`);
    res.end();
  }
};
