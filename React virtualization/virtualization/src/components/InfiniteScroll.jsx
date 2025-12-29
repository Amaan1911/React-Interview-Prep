import { useEffect, useState } from "react";
import Post from "./Post";

export default function InfiniteScroll() {
  const [data, setData] = useState([]);
  const [pageNo, setPageNo] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const res = await fetch(
          `https://picsum.photos/v2/list?page=${pageNo}&limit=3`,
          { signal: controller.signal }
        );
        const arr = await res.json();
        setData(old => [...old, ...arr]);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      }
    };

    load();

    return () => controller.abort();
  }, [pageNo]);

  return <Post data={data} setPageNo={setPageNo} />;
}
    