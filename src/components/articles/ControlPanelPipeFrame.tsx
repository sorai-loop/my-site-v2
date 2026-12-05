import type { CSSProperties, ReactNode } from 'react';
import {
  CheeseGraphic,
  ElbowGraphic,
  HexNutGraphic,
  JointGroup,
  RingGraphic,
  StraightPipeGraphic,
  ThreadGraphic,
  UnionGraphic,
} from '../ui/Pipes';
import { DEFAULT_PIPE_SIZE, DEFAULT_STROKE_WIDTH } from '../ui/Pipes/pipeProportions';
import styles from './ControlPanelPipeFrame.module.css';

const DEFAULT_FITTING_SIZE = 38;

export type ControlPanelPipeFrameProps = {
  /**
   * 上部スロット
   */
  upperContent: ReactNode;
  /**
   * 下部スロット
   */
  lowerContent: ReactNode;
  /** パイプ径（デフォルト: 14） */
  pipeSize?: number;
  /** 継手（エルボ・チーズ）外寸（デフォルト: 38） */
  fittingSize?: number;
  /** 線の太さ（デフォルト: 1.5） */
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * コントロールパネルの枠組みとなる配管フレームコンポーネント。
 * 上下2つのコンテンツスロットを配管パイプで囲み、高さに追従する縦管と分岐管を配置。
 */
export const ControlPanelPipeFrame = ({
  upperContent,
  lowerContent,
  pipeSize = DEFAULT_PIPE_SIZE,
  fittingSize = DEFAULT_FITTING_SIZE,
  strokeWidth = DEFAULT_STROKE_WIDTH,
  className,
  style,
}: ControlPanelPipeFrameProps) => {
  const frameStyle = {
    ['--pipe-fitting-size' as string]: `${fittingSize}px`,
    ...style,
  } as CSSProperties;

  return (
    <div
      className={className ? `${styles.pipeFrameBox} ${className}` : styles.pipeFrameBox}
      style={frameStyle}
    >
      {/* 1. 最上段パイプ行（右から入り左端で下へ折れる） */}
      <div className={styles.topPipeRow}>
        <ElbowGraphic
          from="right"
          to="bottom"
          size={fittingSize}
          strokeWidth={strokeWidth}
          aria-hidden="true"
        />
        <div className={styles.topPipeWrapper}>
          <StraightPipeGraphic
            flexible
            pipeSize={pipeSize}
            strokeWidth={strokeWidth}
            aria-hidden="true"
          />
          <div style={{ position: 'absolute', left: '48px' }}>
            <UnionGraphic
              size={pipeSize}
              strokeWidth={strokeWidth}
              aria-hidden="true"
            />
          </div>
          <div style={{ position: 'absolute', right: '36px' }}>
            <HexNutGraphic
              pipeSize={pipeSize}
              strokeWidth={strokeWidth}
              aria-hidden="true"
            />
          </div>
        </div>
        <ElbowGraphic
          from="left"
          to="top"
          size={fittingSize}
          strokeWidth={strokeWidth}
          aria-hidden="true"
        />
      </div>

      {/* 2. 上部コンテンツ行（上縦管 ＋ 右側に上部スロット） */}
      <div className={styles.upperContentRow}>
        <div className={styles.verticalPipeCol}>
          <StraightPipeGraphic
            vertical
            flexible
            pipeSize={pipeSize}
            strokeWidth={strokeWidth}
            aria-hidden="true"
          />
          <div className={styles.pillarDecoration}>
            <HexNutGraphic
              orientation="vertical"
              pipeSize={pipeSize}
              strokeWidth={strokeWidth}
              aria-hidden="true"
            />
          </div>
        </div>
        {upperContent}
      </div>

      {/* 3. 中間チーズ分岐行（チーズと水平分岐管を同一行で直結） */}
      <div className={styles.cheeseBranchRow}>
        <CheeseGraphic
          passThrough="vertical"
          branch="right"
          size={fittingSize}
          strokeWidth={strokeWidth}
          closed={true}
          aria-hidden="true"
        />
        <div className={styles.branchPipeWrapper}>
          <StraightPipeGraphic
            flexible
            pipeSize={pipeSize}
            strokeWidth={strokeWidth}
            aria-hidden="true"
          />
          <JointGroup style={{ position: 'absolute', left: '16px' }}>
            <ThreadGraphic
              pipeSize={pipeSize}
              strokeWidth={strokeWidth}
              aria-hidden="true"
            />
            <HexNutGraphic
              pipeSize={pipeSize}
              strokeWidth={strokeWidth}
              aria-hidden="true"
            />
          </JointGroup>
          <JointGroup style={{ position: 'absolute', right: '0px' }}>
            <RingGraphic
              pipeSize={pipeSize}
              strokeWidth={strokeWidth}
              aria-hidden="true"
            />
            <HexNutGraphic
              pipeSize={pipeSize}
              strokeWidth={strokeWidth}
              aria-hidden="true"
            />
          </JointGroup>
        </div>
      </div>

      {/* 4. 下部コンテンツ行（下縦管 ＋ 右側に下部スロット） */}
      <div className={styles.lowerContentRow}>
        <div className={styles.verticalPipeCol}>
          <StraightPipeGraphic
            vertical
            flexible
            pipeSize={pipeSize}
            strokeWidth={strokeWidth}
            aria-hidden="true"
          />
          <div className={styles.pillarDecoration}>
            <RingGraphic
              orientation="vertical"
              pipeSize={pipeSize}
              strokeWidth={strokeWidth}
              aria-hidden="true"
            />
          </div>
        </div>
        {lowerContent}
      </div>

      {/* 5. 最下段フック行 */}
      <div className={styles.bottomHookRow}>
        <ElbowGraphic
          from="top"
          to="right"
          size={fittingSize}
          strokeWidth={strokeWidth}
          aria-hidden="true"
        />
        <div style={{ display: 'flex', alignItems: 'center', height: `${fittingSize}px` }}>
          <StraightPipeGraphic
            length={32}
            pipeSize={pipeSize}
            strokeWidth={strokeWidth}
            aria-hidden="true"
          />
        </div>
        <div style={{ position: 'relative', width: `${fittingSize}px`, height: `${fittingSize}px` }}>
          <ElbowGraphic
            from="left"
            to="top"
            size={fittingSize}
            strokeWidth={strokeWidth}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};
