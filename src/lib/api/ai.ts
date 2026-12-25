import { apiFetch } from "./client";

export interface AiChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AiActionDetail {
  label: string;
  value: string;
}

export interface AiPendingAction {
  tool: string;
  title: string;
  summary: string;
  details: AiActionDetail[];
  payload: Record<string, unknown>;
}

export interface AiChatResponse {
  reply: string;
  pendingAction?: AiPendingAction;
}

export interface AiExecuteResponse {
  message: string;
  requestId?: string;
}

export function sendAiChat(
  messages: AiChatMessage[]
): Promise<AiChatResponse> {
  return apiFetch<AiChatResponse>("/api/v1/ai/chat", {
    method: "POST",
    body: { messages },
  });
}

export function confirmAiAction(
  tool: string,
  payload: Record<string, unknown>
): Promise<AiExecuteResponse> {
  return apiFetch<AiExecuteResponse>("/api/v1/ai/execute", {
    method: "POST",
    body: { tool, payload },
  });
}
