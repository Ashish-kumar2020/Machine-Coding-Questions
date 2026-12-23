import { useEffect, useState } from "react";

type FETCH_API_PROP = {
  url: string;
};

const useFetch = <T>({ url }: FETCH_API_PROP) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>();
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchAPi() {
      try {
        setLoading(true);
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error("Error while fetching the data");
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setError(error.message);
        }
      }finally{
         if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchAPi();

    return () => {
        controller.abort()
    }
  }, [url]);

  return {
    loading,error, data
  }
};

export default useFetch;