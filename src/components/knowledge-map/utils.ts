import { centralBiology, biologyUnits, lessonData } from './data';

// Generate circular positions around a center point
export const generateCircularPositions = (centerX: number, centerY: number, radius: number, count: number, startAngle = 0) => {
  const positions = [];
  for (let i = 0; i < count; i++) {
    const angle = startAngle + (2 * Math.PI * i) / count;
    positions.push({
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    });
  }
  return positions;
};

// Create curved SVG path between two points
export const createCurvedPath = (from: any, to: any, curvature = 0.3) => {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  
  // Calculate perpendicular offset for curve
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.sqrt(dx * dx + dy * dy);
  const offsetX = (-dy / length) * curvature * length;
  const offsetY = (dx / length) * curvature * length;
  
  const controlX = midX + offsetX;
  const controlY = midY + offsetY;
  
  return `M ${from.x} ${from.y} Q ${controlX} ${controlY} ${to.x} ${to.y}`;
};

// Generate sub-concepts with circular positioning
export const generateSubConcepts = () => {
  const subConcepts = [];
  
  // Unit 1: Cells - lessons arranged in circle
  const cellsPositions = generateCircularPositions(250, 180, 120, lessonData.cells.lessons.length, -Math.PI/6);
  lessonData.cells.lessons.forEach((title, index) => {
    subConcepts.push({
      id: lessonData.cells.ids[index],
      x: cellsPositions[index].x,
      y: cellsPositions[index].y,
      status: lessonData.cells.statuses[index],
      title,
      description: lessonData.cells.descriptions[index],
      unit: 'cells-unit',
      masteryLevel: lessonData.cells.masteryLevels[index],
      forgettingRisk: lessonData.cells.forgettingRisks[index],
      lastReviewed: lessonData.cells.lastReviewed[index],
      size: lessonData.cells.sizes[index],
      practiceAvailable: lessonData.cells.practiceAvailable[index]
    });
  });

  // Unit 2: Genetics - lessons arranged in circle
  const geneticsPositions = generateCircularPositions(650, 180, 115, lessonData.genetics.lessons.length, Math.PI/8);
  lessonData.genetics.lessons.forEach((title, index) => {
    subConcepts.push({
      id: lessonData.genetics.ids[index],
      x: geneticsPositions[index].x,
      y: geneticsPositions[index].y,
      status: lessonData.genetics.statuses[index],
      title,
      description: lessonData.genetics.descriptions[index],
      unit: 'genetics-unit',
      masteryLevel: lessonData.genetics.masteryLevels[index],
      forgettingRisk: lessonData.genetics.forgettingRisks[index],
      lastReviewed: lessonData.genetics.lastReviewed[index],
      size: lessonData.genetics.sizes[index],
      practiceAvailable: lessonData.genetics.practiceAvailable[index]
    });
  });

  // Unit 3: Plant & Animal Structures - lessons arranged in circle
  const structuresPositions = generateCircularPositions(650, 520, 125, lessonData.structures.lessons.length, Math.PI/7);
  lessonData.structures.lessons.forEach((title, index) => {
    subConcepts.push({
      id: lessonData.structures.ids[index],
      x: structuresPositions[index].x,
      y: structuresPositions[index].y,
      status: lessonData.structures.statuses[index],
      title,
      description: lessonData.structures.descriptions[index],
      unit: 'structures-unit',
      masteryLevel: lessonData.structures.masteryLevels[index],
      forgettingRisk: lessonData.structures.forgettingRisks[index],
      lastReviewed: lessonData.structures.lastReviewed[index],
      size: lessonData.structures.sizes[index],
      practiceAvailable: lessonData.structures.practiceAvailable[index]
    });
  });

  // Unit 4: Biochemistry - lessons arranged in circle
  const biochemistryPositions = generateCircularPositions(250, 520, 120, lessonData.biochemistry.lessons.length, -Math.PI/4);
  lessonData.biochemistry.lessons.forEach((title, index) => {
    subConcepts.push({
      id: lessonData.biochemistry.ids[index],
      x: biochemistryPositions[index].x,
      y: biochemistryPositions[index].y,
      status: lessonData.biochemistry.statuses[index],
      title,
      description: lessonData.biochemistry.descriptions[index],
      unit: 'biochemistry-unit',
      masteryLevel: lessonData.biochemistry.masteryLevels[index],
      forgettingRisk: lessonData.biochemistry.forgettingRisks[index],
      lastReviewed: lessonData.biochemistry.lastReviewed[index],
      size: lessonData.biochemistry.sizes[index],
      practiceAvailable: lessonData.biochemistry.practiceAvailable[index]
    });
  });

  return subConcepts;
};

// Generate connection lines with curved paths - REMOVED central to units connections
export const generateConnectionLines = (subConcepts: any[]) => {
  const connectionLines = [
    // REMOVED: Central to units connections
    // Only units to their concepts (curved lines for aesthetic appeal)
    ...subConcepts.map(concept => {
      const unit = biologyUnits.find(u => u.id === concept.unit);
      return unit ? {
        from: unit,
        to: concept,
        type: 'secondary',
        curved: true
      } : null;
    }).filter(Boolean)
  ];

  return connectionLines;
};