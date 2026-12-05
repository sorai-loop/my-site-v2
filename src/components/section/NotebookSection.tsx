import type { CSSProperties, ReactNode } from 'react';
import styles from './NotebookSection.module.css';

export type NotebookSectionProps = {
  /** セクションのDOM id（ページ内リンク用） */
  id: string;
  /** セクション大見出し (h2) */
  title: string;
  /** セクション副題 */
  subtitle?: string;
  /** ページの章コード (例: 'PAGE. 03 // INDEX-01') */
  pageCode?: string;
  /** タイトル線右側に表示するカテゴリバッジや補足情報 */
  categoryBadge?: ReactNode;
  /** ヘッダ右上に配置するアクセサリ (手回し歯車、日付スタンプなど) */
  headerAccessory?: ReactNode;
  /** ページの右端 (小口) に配置する縦長インデックス付箋 */
  sideTabs?: ReactNode;
  /** 左マージン線 (赤い縦ガイド線) を表示するかどうか (デフォルト: true) */
  hasLeftMarginLine?: boolean;
  /** 横罫線 (RuledLine.svg) を表示するかどうか (デフォルト: true) */
  hasRuledLines?: boolean;
  /** 基準とする罫線行数 (デフォルト: トラベラーズノートレギュラーサイズの28行) */
  minLines?: number;
  /** ページ最下部太線の左側に表示する終端コード (例: 'END OF PAGE // STACKS') */
  footerCode?: string;
  /** ページ最下部太線の右側に配置するアクション (ページ送りボタンなど) */
  footerAction?: ReactNode;
  /** モバイル時に最大高さを100vh(100dvh)に収めるかどうか（互換用・非推奨） */
  isViewportHeight?: boolean;
  /** ヘッダー＋本文28行(100svh)＋フッターの統一手記1ページモード（デフォルト: true） */
  isPageFit?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * NotebookSection (手記の1ページ共通レイアウトコンポーネント)
 * - サイト全体が1冊の手記であり、各セクションを「手記の1ページ」としてレンダリングする
 * - 基準モチーフ: トラベラーズノート レギュラーサイズ (横罫28行)
 * - 本文28行エリア (.notebookBody) の高さを 100svh に統一し、上下にヘッダ(3行)・フッター(1行)を配置
 * - 1行SVG (RuledLine.svg) 背景と --line-height を同期
 * - 右端小口の縦長インデックス付箋スロット
 */
export const NotebookSection = ({
  id,
  title,
  subtitle,
  pageCode,
  categoryBadge,
  headerAccessory,
  sideTabs,
  hasLeftMarginLine = true,
  hasRuledLines = true,
  minLines = 28,
  footerCode,
  footerAction,
  isViewportHeight = false,
  isPageFit = true,
  className,
  style,
  children,
}: NotebookSectionProps) => {
  return (
    <section
      id={id}
      className={[
        styles.section,
        isViewportHeight && styles.viewportHeight,
        isPageFit && styles.pageFit,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={
        {
          ['--min-notebook-lines' as string]: minLines,
          ...style,
        } as CSSProperties
      }
    >
      <div className={styles.container}>
        {/* ページヘッダ: ヘッダ線 ＆ 大見出し h2 ＆ タイトル二重線 */}
        <header className={styles.pageHeader}>
          {(pageCode || headerAccessory) && (
            <div className={styles.headerLine}>
              <span className={styles.pageCode}>{pageCode}</span>
              {headerAccessory && (
                <div className={styles.headerAccessory}>{headerAccessory}</div>
              )}
            </div>
          )}

          <div className={styles.titleArea}>
            <div className={styles.titleGroup}>
              <h2 className={styles.title}>{title}</h2>
              {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>
            {categoryBadge && (
              <div className={styles.categoryBadge}>{categoryBadge}</div>
            )}
          </div>
        </header>

        {/* 本文紙面エリア ＋ 右端小口の付箋スロット */}
        <div className={styles.pageBodyWrapper}>
          {sideTabs && (
            <aside className={styles.sideTabsSlot} aria-label={`${title} の付箋`}>
              {sideTabs}
            </aside>
          )}

          <div
            className={[
              styles.notebookBody,
              !hasRuledLines && styles.noRuledLines,
              hasLeftMarginLine && styles.hasMarginLine,
              sideTabs && styles.hasSideTabs,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {children}
          </div>
        </div>

        {/* ページの罫線の終わりを示す太い線 */}
        {(footerCode || footerAction) && (
          <footer className={styles.pageFooterLine}>
            <span className={styles.pageFooterCode}>{footerCode}</span>
            {footerAction && (
              <div className={styles.pageFooterAction}>{footerAction}</div>
            )}
          </footer>
        )}
      </div>
    </section>
  );
};
