import {
  estimationRequestSchema,
  estimationResponseSchema,
  type EstimationRequest,
  type EstimationResponse,
} from "@/schemas/estimation";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api/v1";

export class ApiError extends Error {
  constructor(
    public status: number,
    public body: unknown
  ) {
    super(`API error ${status}`);
  }
}

export async function requestEstimation(
  input: EstimationRequest,
  token: string | null
): Promise<EstimationResponse> {
  estimationRequestSchema.parse(input);

  const res = await fetch(`${API_BASE_URL}/estimate/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    throw new ApiError(res.status, await res.json().catch(() => ({})));
  }
  return estimationResponseSchema.parse(await res.json());
}

export interface SectorStat {
  sector: string;
  medianPricePerSqm: number;
  listingCount: number;
}

export async function fetchSectorStats(): Promise<SectorStat[]> {
  const res = await fetch(`${API_BASE_URL}/listings/sector-stats`);
  if (!res.ok) throw new ApiError(res.status, await res.text());
  return res.json();
}
