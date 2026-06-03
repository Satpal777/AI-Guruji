"use client";

import { useCallback, useState } from "react";

import {
  AiRequestInput,
  AiResponse,
  aiRequestSchema,
  aiResponseSchema,
} from "@/lib/ai-contract";

export async function askAi(input: AiRequestInput): Promise<AiResponse> {
  const payload = aiRequestSchema.parse(input);

  const response = await fetch("/api/ai", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if ([401, 403, 404].includes(response.status)) {
    window.location.assign("/");
    throw new Error("Unauthorized.");
  }

  const json = await response.json().catch(() => null);
  const parsedResponse = aiResponseSchema.safeParse(json);

  if (!parsedResponse.success) {
    throw new Error("Unexpected AI response.");
  }

  if (!response.ok || parsedResponse.data.status === "error") {
    throw new Error(parsedResponse.data.message);
  }

  return parsedResponse.data;
}

export function useAskAi() {
  const [data, setData] = useState<AiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const ask = useCallback(async (input: AiRequestInput) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await askAi(input);
      setData(result);
      return result;
    } catch (err) {
      const message = err instanceof Error ? err.message : "AI request failed.";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    ask,
    data,
    error,
    isLoading,
  };
}

