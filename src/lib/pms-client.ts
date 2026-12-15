const PMS_GRAPHQL_URL =
  process.env.KOHINOOR_PMS_URL || "http://127.0.0.1:3151/api/graphql";

export async function pmsGraphql<T = Record<string, unknown>>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const res = await fetch(PMS_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`PMS GraphQL request failed (${res.status})`);
  }

  const json = (await res.json()) as {
    data?: T;
    errors?: Array<{ message?: string }>;
  };

  if (json.errors?.length) {
    throw new Error(json.errors[0]?.message || "PMS GraphQL error");
  }

  if (!json.data) {
    throw new Error("Empty response from PMS GraphQL");
  }

  return json.data;
}
