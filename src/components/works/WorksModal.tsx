import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { WorkItem } from '../../types/work';
import { StampGraphic } from '../ui/StampGraphic';
import { WorksDetail } from './WorksDetail';
import styles from './WorksModal.module.css';

export type WorksModalProps = {
  work: WorkItem;
  index: number;
  dispatchNumber?: number;
  onClose: () => void;
};

export const WorksModal = ({
  work,
  index,
  dispatchNumber,
  onClose,
}: WorksModalProps) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const num = dispatchNumber ?? work.dispatchNumber ?? index + 1;
  const issueNum = String(num).padStart(3, '0');
  const headerId = `work-modal-header-${work.id}`;
  const contentId = `work-modal-content-${work.id}`;

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return createPortal(
    <div
      className={styles.backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={headerId}
        className={styles.modal}
      >
        <header className={styles.modalHeader}>
          <div className={styles.headerMain}>
            <div className={styles.dateline}>
              <span className={styles.issueNumber}>DISPATCH #{issueNum}</span>
              <span className={styles.datelineDivider}>•</span>
              <span className={styles.gazetteTag}>GUILD REPORT</span>
              <span className={styles.datelineDivider}>•</span>
              <span className={styles.period}>{work.period}</span>
            </div>
            <h3 id={headerId} className={styles.modalTitle}>
              {work.title}
            </h3>
          </div>

          {work.status && (
            <div className={styles.stampWrapper}>
              <StampGraphic
                text={work.status}
                type={work.status === 'COMPLETED' ? 1 : 0}
                aria-hidden="true"
              />
            </div>
          )}

          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="モーダルを閉じる"
          >
            <span className={styles.closeLabel}>CLOSE</span>
            <span className={styles.closeIcon} aria-hidden="true">
              ×
            </span>
          </button>
        </header>

        <div className={styles.modalBody}>
          <WorksDetail
            work={work}
            index={index}
            issueNum={issueNum}
            contentId={contentId}
            headerId={headerId}
          />
        </div>
      </div>
    </div>,
    document.body
  );
};
