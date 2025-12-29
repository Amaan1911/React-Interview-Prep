import { useEffect, useRef } from "react";

export default function Post({ data, setPageNo }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        console.log("observing", entry);
        if (entry && entry.isIntersecting) {
          // unobserve the element that triggered the intersection
          observer.unobserve(entry.target);
          setPageNo((pageNo) => pageNo + 1);
        }
      },
      { threshold: 1 }
    );

    const lastImage = containerRef.current?.querySelector(".image-post:last-child");
    if (!lastImage) return;

    observer.observe(lastImage);

    return () => {
      if (lastImage) {
        observer.unobserve(lastImage);
      }
      observer.disconnect();
    };
  }, [data, setPageNo]);

  return (
    <div className="container" ref={containerRef}>
      {data.map((item) => {
        return (
          <img
            className="image-post"
            key={item.id}
            src={item.download_url}
            alt={item.author || "image"}
            loading="lazy"
          />
        );
      })}
    </div>
  );
}
