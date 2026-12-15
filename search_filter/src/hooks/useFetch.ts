import { useEffect, useState } from "react";

type API_PROP = {
  url: string;
};

const useFetchAPI = <T>({ url }: API_PROP) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchAPI() {
      try {
        setLoading(true);
        const response = await fetch(url, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error("Error while fetching the data");
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchAPI();

    return () => {
      controller.abort();
    };
  }, [url]);
  return { data, loading, error };
};

export default useFetchAPI;
