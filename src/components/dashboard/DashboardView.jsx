import React, { useState } from 'react';
import { evaluateIndividualStatus, generatePersonalRecommendations } from '../../utils/individualEngine';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import AssessmentForm from './AssessmentForm';
import ResultsView from './ResultsView';

const DEFAULT_FORM = {
  prodQ1: null, prodQ2: null, prodQ3: null, prodQ4: null, prodQ5: null, prodQ6: null,
  prodMeetingInterruptions: null, prodMeetingDelays: null,
  burnQ3: null, burnQ4: null, burnQ5: null, burnQ6: null, burnQ7: null, burnQ8: null, burnQ9: null,
  wlbQ1: null, wlbQ2: null, wlbQ3: null, wlbQ4: null, wlbQ5: null, wlbQ6: null,
  meetingFrequency: '',
  dailyTechnologyHours: '',
  afterHoursMessageFrequency: '',
  afterHoursReplyExpectation: '',
  userPreference: ''
};

export default function DashboardView() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState(DEFAULT_FORM);
  const [evaluation, setEvaluation] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [validationError, setValidationError] = useState('');
  const handleSliderChange = (key, val) => {
    setFormData(prev => ({ ...prev, [key]: parseInt(val) }));
  };

  const handleFieldChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const processAssessment = (e) => {
    e.preventDefault();
    const requiredItems = [
      'prodQ1', 'prodQ2', 'prodQ3', 'prodMeetingInterruptions', 'prodQ4', 'prodQ5', 'prodQ6', 'prodMeetingDelays',
      'burnQ3', 'burnQ4', 'burnQ5', 'burnQ6', 'burnQ7', 'burnQ8', 'burnQ9',
      'wlbQ1', 'wlbQ2', 'wlbQ3', 'wlbQ4', 'wlbQ5', 'wlbQ6',
    ];
    if (requiredItems.some((key) => formData[key] == null)) {
      setValidationError('Please answer every productivity, burnout, and work-life balance item before viewing the scorecard.');
      return;
    }
    setValidationError('');
    const evaluatedData = evaluateIndividualStatus(formData);
    const generatedRecs = generatePersonalRecommendations(evaluatedData, formData.userPreference);
    
    setEvaluation(evaluatedData);
    setRecommendations(generatedRecs);
    setFormSubmitted(true);
  };

  const resetAssessment = () => {
    setFormData(DEFAULT_FORM);
    setEvaluation(null);
    setRecommendations([]);
    setFormSubmitted(false);
    setValidationError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 flex flex-col justify-between font-sans selection:bg-indigo-100 selection:text-indigo-900 transition-colors duration-500">
      
      <Header formSubmitted={formSubmitted} />

      <main className="max-w-5xl w-full mx-auto flex-grow flex items-center justify-center">
        {!formSubmitted ? (
          <AssessmentForm 
            formData={formData}
            handleSliderChange={handleSliderChange}
            handleFieldChange={handleFieldChange}
            processAssessment={processAssessment}
            validationError={validationError}
          />
        ) : (
          <ResultsView 
            evaluation={evaluation}
            recommendations={recommendations}
            resetAssessment={resetAssessment}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
