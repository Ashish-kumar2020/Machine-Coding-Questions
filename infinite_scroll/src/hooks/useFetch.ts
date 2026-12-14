import { useEffect, useState } from "react";

type FETCH_API_PROP = {
  url: string;
};

const useFetch = <T,>({ url }: FETCH_API_PROP) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
      const controller = new AbortController();
    async function fetchAPI() {
      try {
        setLoading(true);
        const response = await fetch(url, {signal:controller.signal});
        if(!response.ok){
            throw new Error("Error while Fetching the API DATA");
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

    fetchAPI();
    return () => {
        controller.abort()
    }

  },[url]);

  return {data,loading,error}
};

export default useFetch;
