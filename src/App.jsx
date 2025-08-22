import React, { useState, useEffect } from 'react';
import './App.css';
import StudentInfo from './components/StudentInfo';
import AcademicSkill from './components/AcademicSkill';
import CourseSelection from './components/CourseSelection';
import PaymentConfirmation from './components/PaymentConfirmation';

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(() => {
    const savedData = localStorage.getItem('formData');
    return savedData ? JSON.parse(savedData) : {
      fullName: '',
      email: '',
      rollNumber: '',
      phoneNumber: '',
      currentYear: '',
      completedCourses: [],
      certification: null,
      selectedCourses: [],
      paymentMode: '',
    };
  });

  useEffect(() => {
    localStorage.setItem('formData', JSON.stringify(formData));
  }, [formData]);

  const handleNext = (newData) => {
    setFormData({ ...formData, ...newData });
    setStep(step + 1);
  };

  const handlePrev = () => {
    setStep(step - 1);
  };

  const handleFormChange = (newData) => {
    setFormData({ ...formData, ...newData });
  };

  const handleReset = () => {
    const initialData = {
      fullName: '',
      email: '',
      rollNumber: '',
      phoneNumber: '',
      currentYear: '',
      completedCourses: [],
      certification: null,
      selectedCourses: [],
      paymentMode: '',
    };
    setFormData(initialData); 
    localStorage.removeItem('formData'); 
    setStep(1); 
  };

  const steps = ['Student Info', 'Academic & Skills', 'Course Selection', 'Payment'];

  return (
    <div className="app-container">
      <div className="sidebar">
        {steps.map((s, index) => (
          <div
            key={index}
            className={`sidebar-item ${step === index + 1 ? 'active' : ''}`}
            onClick={() => setStep(index + 1)}
          >
            {s}
          </div>
        ))}
      </div>
      <div className="content-container">
        <div className="form-container">
          <div className="progress-indicator">
            <div className="progress-bar">
              <div
                className="progress-bar-fill"
                style={{ width: `${(step / steps.length) * 100}%` }}
              ></div>
            </div>
            <div className="progress-text">
              Step {step} of {steps.length}
            </div>
          </div>
          {step === 1 && (
            <StudentInfo formData={formData} onNext={handleNext} onChange={handleFormChange} />
          )}
          {step === 2 && (
            <AcademicSkill formData={formData} onNext={handleNext} onPrev={handlePrev} onChange={handleFormChange} />
          )}
          {step === 3 && (
            <CourseSelection formData={formData} onNext={handleNext} onPrev={handlePrev} onChange={handleFormChange} />
          )}
          {step === 4 && (
            <PaymentConfirmation formData={formData} onPrev={handlePrev} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;