import { useState, useEffect, useCallback, useRef } from "react";

export function useInfiniteScroll({
  hasNextPage,
  fetchNextPage,
  isFetching,
  threshold = 1.0,
}) {
  const [isFetchingNextPage, setIsFetchingNextPage] = useState(false);
  const observerRef = useRef();
  const loadingElementRef = useRef();

  const handleObserver = useCallback(
    (entries) => {
      const [target] = entries;
      if (
        target.isIntersecting &&
        hasNextPage &&
        !isFetching &&
        !isFetchingNextPage
      ) {
        setIsFetchingNextPage(true);
        fetchNextPage().finally(() => {
          setIsFetchingNextPage(false);
        });
      }
    },
    [hasNextPage, fetchNextPage, isFetching, isFetchingNextPage]
  );

  useEffect(() => {
    const element = loadingElementRef.current;
    if (!element) return;

    observerRef.current = new IntersectionObserver(handleObserver, {
      threshold,
    });

    observerRef.current.observe(element);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [handleObserver, threshold]);

  return { loadingElementRef, isFetchingNextPage };
}
