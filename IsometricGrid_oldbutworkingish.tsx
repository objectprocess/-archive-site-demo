import React, { useEffect, useRef, useState } from 'react';
import { GridCell } from './types';

export interface Stamp {
  id: number;
  name: string;
}

interface IsometricGridProps {
  gridCellsData: GridCell[][];
  rowStartingColOffsets: number[];
  hoveredStampId: number | null;
  onStampHover: (id: number | null) => void;
  onHeightCalculated?: (height: number) => void;
}

const cellSize = 100;
const cellSpacing = 15;
const effectiveCellWidth = cellSize + cellSpacing;

const IsometricGrid: React.FC<IsometricGridProps> = ({
  gridCellsData,
  rowStartingColOffsets,
  hoveredStampId,
  onStampHover,
  onHeightCalculated
}) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visibleHeight, setVisibleHeight] = useState(0);

  // Calculate visible height after transforms
  useEffect(() => {
    const calculateHeight = () => {
      if (gridRef.current) {
        const cells = Array.from(gridRef.current.querySelectorAll<HTMLDivElement>('.grid-cell'));
        if (cells.length === 0) return;

        let maxBottom = 0;
        cells.forEach(cell => {
          const rect = cell.getBoundingClientRect();
          const transformedBottom = rect.bottom * 0.5 + rect.right * 0.707;
          maxBottom = Math.max(maxBottom, transformedBottom);
        });

        // Use original padding values that worked before
        const headerHeight = 100;
        const paddingBottom = 300; // Restore original padding
        setVisibleHeight(maxBottom + headerHeight + paddingBottom);
      }
    };

    calculateHeight();
    const resizeObserver = new ResizeObserver(calculateHeight);
    if (gridRef.current) {
      resizeObserver.observe(gridRef.current);
    }
    return () => resizeObserver.disconnect();
  }, [gridCellsData]);

  // Animation effect (fixed version)
  useEffect(() => {
    if (gridRef.current) {
      const gridElement = gridRef.current;
      const cells = Array.from(gridElement.children) as HTMLElement[];

      // Reset all cells
      cells.forEach(cell => {
        cell.style.opacity = '0';
        cell.style.transform = 'scale(0.8)';
        cell.style.visibility = 'hidden';
      });

      // Apply animation to ALL cells (including empty rows)
      let cellIndex = 0;
      gridCellsData.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
          const delay = 100 * (rowIndex * row.length + colIndex);
          setTimeout(() => {
            if (cells[cellIndex]) {
              cells[cellIndex].style.visibility = 'visible';
             cells[cellIndex].style.opacity = cell.stamp ? '1' : '1'; 
              cells[cellIndex].style.transform = 'scale(1)';
            }
            cellIndex++;
          }, delay);
        });
      });
    }
  }, [gridCellsData]);

  useEffect(() => {
    if (gridRef.current && onHeightCalculated) {
      onHeightCalculated(visibleHeight);
    }
  }, [visibleHeight, onHeightCalculated]);

  return (
    <div 
      ref={gridRef}
      className="isometric-grid"
      style={{ height: `${visibleHeight}px` }}
    >
      {gridCellsData.map((row, rowIndex) => {
        const baseColOffset = rowStartingColOffsets[rowIndex];
        return row.map((cell, colIndex) => {
          const classNames = ['grid-cell'];
          if (!cell.stamp) classNames.push('empty');
          if (cell.stamp?.id === hoveredStampId) classNames.push('highlighted');
          if (gridRef.current) classNames.push('animate-in');

          return (
            <div
              key={`cell-${rowIndex}-${colIndex}`}
              className={classNames.join(' ')}
              style={{
                top: `${rowIndex * effectiveCellWidth}px`,
                left: `${(colIndex + baseColOffset) * effectiveCellWidth}px`,
                opacity: cell.stamp ? 0 : 0,
                transform: 'scale(0.8)'
              }}
              onMouseEnter={() => cell.stamp && onStampHover(cell.stamp.id)}
              onMouseLeave={() => onStampHover(null)}
            >
              {cell.stamp && (
                <img
                  src={`/images/stamp (${cell.stamp.id}).jpg`}
                  alt={cell.stamp.name}
                  className="stamp"
                />
              )}
            </div>
          );
        });
      })}
    </div>
  );
};

export default IsometricGrid; 