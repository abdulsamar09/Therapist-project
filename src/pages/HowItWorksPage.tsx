import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HOW_IT_WORKS_CONTENT } from '../data/siteContent';
import { Button } from '../components/ui/Button';
import { ContentSection } from '../components/ui/ContentSection';

export const HowItWorksPage: React.FC = () => {
  return (
    <>
      <ContentSection tone="cream" width="default" borderedBottom className="py-16 sm:py-20">
        <div className="max-w-3xl">
          <div className="mb-6 h-px w-14 bg-[#B99A62]" aria-hidden="true" />
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#172B3A] mb-5">
            {HOW_IT_WORKS_CONTENT.heading}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#68747C]">
            An interactive psychological educational program designed to help you examine how you
            process feelings and discover behavioral options.
          </p>
        </div>
      </ContentSection>

      {/* Three Visual Stages */}
      <ContentSection tone="white" width="wide" borderedBottom>
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B99A62] mb-2">
            Process Overview
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#172B3A]">
            Three Stages of Interactive Exploration
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_CONTENT.stages.map((stage) => (
            <div
              key={stage.step}
              className="flex flex-col rounded-lg border border-[#E7E6E1] bg-[#FAF9F6] p-7 sm:p-8"
            >
              <span className="font-editorial text-3xl text-[#B99A62] mb-5">
                {stage.step}
              </span>
              <p className="text-base sm:text-lg leading-relaxed text-[#172B3A] font-medium">
                {stage.title}
              </p>
            </div>
          ))}
        </div>
      </ContentSection>

      {/* Exact Explanation from Homepage */}
      <ContentSection tone="cream" width="default" borderedBottom>
        <div className="space-y-6">
          {HOW_IT_WORKS_CONTENT.paragraphs.map((paragraph, index) => (
            <div
              key={index}
              className="rounded-lg border border-[#E7E6E1] bg-white p-6 sm:p-8"
            >
              <p className="text-base sm:text-lg leading-[1.8] text-[#252B30]">
                {paragraph}
              </p>
            </div>
          ))}

          <div className="rounded-lg border-l-4 border-[#172B3A] bg-white p-6 sm:p-8">
            <p className="text-base sm:text-lg leading-[1.8] text-[#172B3A]">
              {HOW_IT_WORKS_CONTENT.disclaimer}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button to="/register-login?mode=register" variant="primary" size="lg">
            <span>GET STARTED</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/pricing" variant="outline" size="lg">
            View Pricing
          </Button>
        </div>
      </ContentSection>
    </>
  );
};
