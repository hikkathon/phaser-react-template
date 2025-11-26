import React from 'react';
import { Badge } from './ui/badge';

interface ScoreDisplayProps {
  score: number;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ score }) => {
  return (
    <Badge>
      {score}
    </Badge>
  );
};

export default ScoreDisplay;