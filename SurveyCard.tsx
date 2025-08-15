import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, DollarSign } from 'lucide-react';

interface SurveyCardProps {
  id: number;
  title: string;
  description: string;
  reward: number;
  duration: string;
  questions: number;
  completed: boolean;
  onStart: (id: number) => void;
}

const SurveyCard: React.FC<SurveyCardProps> = ({
  id,
  title,
  description,
  reward,
  duration,
  questions,
  completed,
  onStart
}) => {
  return (
    <Card className={`transition-all hover:shadow-lg ${completed ? 'opacity-60' : ''}`}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{title}</CardTitle>
          {completed && <Badge variant="secondary">Completed</Badge>}
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {duration}
            </div>
            <div>{questions} questions</div>
          </div>
          <div className="flex items-center text-green-600 font-semibold">
            <DollarSign className="h-4 w-4 mr-1" />
            PKR {reward}
          </div>
        </div>
        <Button 
          className="w-full" 
          onClick={() => onStart(id)}
          disabled={completed}
        >
          {completed ? 'Completed' : 'Start Survey'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default SurveyCard;