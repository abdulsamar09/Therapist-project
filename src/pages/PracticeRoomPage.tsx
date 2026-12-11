import React from 'react';
import { ChatInterface } from '../components/practice/ChatInterface';
import { ContentSection } from '../components/ui/ContentSection';

export const PracticeRoomPage: React.FC = () => {
  return (
    <ContentSection tone="cream" width="default" className="py-10 sm:py-14">
      <ChatInterface />
    </ContentSection>
  );
};
