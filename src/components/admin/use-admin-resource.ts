"use client";

import * as React from "react";

/**
 * Generic CRUD hook for admin resources backed by `/api/admin/<resource>`.
 * Returns list, loading state, and helpers.
 */
export function useAdminResource<T extends { id: string }>(resource: string) {
  const [items, setItems] = React.useState<T[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const refresh = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/${resource}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Error al cargar");
        setItems([]);
      } else {
        setItems(data?.data ?? []);
      }
    } catch {
      setError("Error de red");
    } finally {
      setLoading(false);
    }
  }, [resource]);

  React.useEffect(() => {
    refresh();
  }, [refresh]);

  const create = React.useCallback(
    async (body: unknown): Promise<boolean> => {
      const res = await fetch(`/api/admin/${resource}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) return false;
      const data = await res.json();
      setItems((prev) => [...prev, data.data as T]);
      return true;
    },
    [resource]
  );

  const update = React.useCallback(
    async (id: string, body: unknown): Promise<boolean> => {
      const res = await fetch(`/api/admin/${resource}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) return false;
      const data = await res.json();
      setItems((prev) =>
        prev.map((it) => (it.id === id ? { ...it, ...data.data } : it))
      );
      return true;
    },
    [resource]
  );

  const remove = React.useCallback(
    async (id: string): Promise<boolean> => {
      const res = await fetch(`/api/admin/${resource}/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) return false;
      setItems((prev) => prev.filter((it) => it.id !== id));
      return true;
    },
    [resource]
  );

  return { items, loading, error, refresh, create, update, remove };
}
