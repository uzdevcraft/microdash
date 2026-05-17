import { useMemo } from 'react';

export type PageItem = number;

type Props = {
  total: number;
  current: number;
  maxItems?: number;
};

export const usePagination = ({ total, current, maxItems = 5 }: Props) => {
  return useMemo<PageItem[]>(() => {
    const pages: PageItem[] = [];

    if (total <= maxItems) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      let start = current - Math.floor(maxItems / 2);
      let end = current + Math.floor(maxItems / 2);

      if (start < 1) {
        start = 1;
        end = maxItems;
      }

      if (end > total) {
        end = total;
        start = total - maxItems + 1;
      }

      for (let i = start; i <= end; i++) pages.push(i);
    }

    return pages;
  }, [total, current, maxItems]);
};

export default usePagination;
