import type { ReactNode } from 'react';
import styles from './ArticlesControlPanel.module.css';
import { ControlPanelPipeFrame } from './ControlPanelPipeFrame';
import {
  SHELF_FITTING_SIZE,
  SHELF_PIPE_SIZE,
  SHELF_STROKE_WIDTH,
} from './ShelfPipe';
import { SpeedMeter } from './SpeedMeter';

export type ArticlesControlPanelProps = {
  totalCount: number;
  meterAngle: number;
  tags: string[];
  selectedTag?: string | null;
  onSelectTag: (tag: string) => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  /** ワイドPC表示かどうか（true時は本棚と同じ太い配管サイズを適用） */
  isWide?: boolean;
  /** モバイル時など、検索窓の下に本棚を直接組み込む場合のスロット */
  children?: ReactNode;
  className?: string;
};

/**
 * 記事セクションの操作パネルコンポーネント。
 * 配管フレーム内に、記事総数カウンタ、スピードメーター、タグフィルター、検索窓、および本棚を配置。
 */
export const MAX_DESKTOP_TAGS = 10;

export const ArticlesControlPanel = ({
  totalCount,
  meterAngle,
  tags,
  selectedTag = null,
  onSelectTag,
  searchQuery = '',
  onSearchChange,
  isWide = false,
  children,
  className,
}: ArticlesControlPanelProps) => {
  const countDigits = String(totalCount).padStart(2, '0').split('');
  const visibleTags = tags.slice(0, MAX_DESKTOP_TAGS);

  return (
    <div className={className ? `${styles.controlPanel} ${className}` : styles.controlPanel}>
      <ControlPanelPipeFrame
        pipeSize={isWide ? SHELF_PIPE_SIZE : undefined}
        fittingSize={isWide ? SHELF_FITTING_SIZE : undefined}
        strokeWidth={isWide ? SHELF_STROKE_WIDTH : undefined}
        upperContent={
          <div className={styles.gaugesCol}>
            {/* 総数カウンタ */}
            <div className={styles.counterWrapper}>
              <span className={styles.counterLabel}>TOTAL NOTES</span>
              <div className={styles.counterDigits} aria-label={`記事総数 ${totalCount}件`}>
                {countDigits.map((digit, index) => (
                  <span key={index} className={styles.digitCell}>
                    {digit}
                  </span>
                ))}
              </div>
            </div>

            {/* スピードメーター */}
            <SpeedMeter angle={meterAngle} className={styles.speedMeter} />
          </div>
        }
        lowerContent={
          <div className={styles.tagsCol}>
            <span className={styles.tagsLabel}>FILTER BY TAG</span>
            <div className={styles.tagsGrid}>
              {visibleTags.map((tag) => {
                const isActive = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onSelectTag(tag)}
                    aria-label={`${tag}で記事を絞り込む`}
                    aria-pressed={isActive}
                    className={
                      isActive
                        ? `${styles.tagButton} ${styles.tagButtonActive}`
                        : styles.tagButton
                    }
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>

            {/* 検索窓 */}
            {onSearchChange && (
              <div className={styles.searchSection}>
                <label htmlFor="article-search-input" className={styles.searchLabel}>
                  SEARCH ARCHIVES
                </label>
                <div className={styles.searchBox}>
                  <svg
                    className={styles.searchIcon}
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="6.5" cy="6.5" r="4.5" />
                    <line x1="10" y1="10" x2="14" y2="14" />
                  </svg>
                  <input
                    id="article-search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by title or #tag..."
                    aria-label="記事タイトルまたはタグを検索"
                    className={styles.searchInput}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="検索キーワードをクリア"
                      className={styles.searchClearBtn}
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* 本棚: 検索窓の下に配置 */}
            {children && (
              <div className={styles.embeddedBookshelf}>
                {children}
              </div>
            )}
          </div>
        }
      />
    </div>
  );
};
