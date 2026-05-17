import { usePagination } from '@/hooks';
import { Icon } from '@/components/Icon';

import cx from 'clsx';
import styles from './Pagination.module.scss';

export type IProps = {
  total: number;
  current: number;
  maxItems?: number;
  showTotal?: boolean;
  withEdges?: boolean;
  onChange: (page: number) => void;
};

export const CustomPagination = ({
  total,
  current,
  showTotal = false,
  onChange,
  maxItems = 5,
  withEdges = false
}: IProps) => {
  if (total <= 1) return null;

  const pages = usePagination({ total, current, maxItems });

  return (
    <div className={styles.pagination}>
      {withEdges && current > 1 && (
        <button onClick={() => onChange(1)} className={cx(styles.control, current > total && styles.disabledControl)}>
          <Icon name="ChevronsLeft" />
        </button>
      )}
      <button
        onClick={() => onChange(current - 1)}
        className={cx(styles.control, current === 1 && styles.disabledControl)}
      >
        <Icon name="ChevronLeft" />
      </button>

      {/* Page items */}
      {pages.map(p => (
        <button key={p} className={cx(styles.page, p === current && styles.active)} onClick={() => onChange(p)}>
          {p}
        </button>
      ))}

      {showTotal && current !== total && (
        <button className={cx(styles.page, total === current && styles.active)} onClick={() => onChange(total)}>
          {total}
        </button>
      )}

      {/* Next arrow */}
      <button
        onClick={() => onChange(current + 1)}
        className={cx(styles.control, current === total && styles.disabledControl)}
      >
        <Icon name="ChevronRight" />
      </button>
      {withEdges && current !== total && (
        <button
          onClick={() => onChange(total)}
          className={cx(styles.control, current === total && styles.disabledControl)}
        >
          <Icon name="ChevronsRight" />
        </button>
      )}
    </div>
  );
};

export default CustomPagination;
