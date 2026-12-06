import type { WorkItem } from '../../types/work';
import { DownArrowIcon } from '../ui/DownArrowIcon';
import { StampGraphic } from '../ui/StampGraphic';
import styles from './WorksItem.module.css';

export type WorksItemProps = {
  work: WorkItem;
  index: number;
  onSelect: () => void;
  dispatchNumber?: number;
};

export const WorksItem = ({
  work,
  index,
  onSelect,
  dispatchNumber,
}: WorksItemProps) => {
  const headerId = `work-header-${work.id}`;
  const num = dispatchNumber ?? work.dispatchNumber ?? index + 1;
  const issueNum = String(num).padStart(3, '0');

  return (
    <li className={styles.item}>
      <button
        id={headerId}
        type="button"
        className={styles.trigger}
        aria-label={`${work.title}の詳細を開く`}
        aria-haspopup="dialog"
        onClick={onSelect}
      >
        <div className={styles.triggerMain}>
          <div className={styles.dateline}>
            <span className={styles.issueNumber}>DISPATCH #{issueNum}</span>
            <span className={styles.datelineDivider}>•</span>
            <span className={styles.gazetteTag}>GUILD REPORT</span>
            <span className={styles.datelineDivider}>•</span>
            <span className={styles.period}>{work.period}</span>
          </div>

          <div className={styles.headlineRow}>
            <h3 className={styles.itemTitle}>{work.title}</h3>
          </div>
        </div>

        <div className={styles.triggerSide}>
          <span className={styles.unfoldLabel}>READ</span>
          <span className={styles.iconWrapper}>
            <DownArrowIcon className={styles.arrowIcon} aria-hidden="true" />
          </span>
        </div>
      </button>

      {work.status && (
        <div className={styles.stampWrapper}>
          <StampGraphic
            text={work.status}
            type={work.status === 'COMPLETED' ? 1 : 0}
            aria-hidden="true"
          />
        </div>
      )}
    </li>
  );
};
