import { useMemo, useState } from 'react';
import { WORKS_DATA } from '../../data/works';
import type { WorkItem } from '../../types/work';
import { sortAndNumberWorks } from '../../utils/sortWorks';
import { WorksItem } from '../works/WorksItem';
import { WorksModal } from '../works/WorksModal';
import { NotebookSection } from './NotebookSection';
import styles from './WorksSection.module.css';

export { WorksItem } from '../works/WorksItem';
export type { WorksItemProps } from '../works/WorksItem';

export type WorksSectionProps = {
  works?: WorkItem[];
  className?: string;
};

export const WorksSection = ({
  works = WORKS_DATA,
  className,
}: WorksSectionProps) => {
  const sortedWorks = useMemo(() => sortAndNumberWorks(works), [works]);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedWork =
    selectedIndex !== null ? (sortedWorks[selectedIndex] ?? null) : null;

  const handleClose = () => setSelectedIndex(null);

  return (
    <NotebookSection
      id="worksSection"
      title="Works"
      subtitle="Recorded Quests & Artifacts"
      pageCode="PAGE. 01 // INDEX-01 [RECORDED QUESTS]"
      footerCode="END OF PAGE // WORKS"
      className={className}
    >
      <ul className={styles.accordionList}>
        {sortedWorks.map((work, index) => (
          <WorksItem
            key={work.id}
            work={work}
            index={index}
            dispatchNumber={work.dispatchNumber}
            onSelect={() => setSelectedIndex(index)}
          />
        ))}
      </ul>

      {selectedWork && selectedIndex !== null && (
        <WorksModal
          work={selectedWork}
          index={selectedIndex}
          dispatchNumber={selectedWork.dispatchNumber}
          onClose={handleClose}
        />
      )}
    </NotebookSection>
  );
};
