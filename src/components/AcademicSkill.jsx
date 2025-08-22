import React, { useState } from 'react';

function AcademicSkill({ formData, onNext, onPrev }) {
  const [selectedCourses, setSelectedCourses] = useState(formData?.completedCourses || []);
  const [currentYear, setCurrentYear] = useState(formData?.currentYear || '');
  const [certification, setCertification] = useState(formData?.certification || null);

  const courses = [
    'Python',
    'Data Science',
    'Neural Networks',
    'ML',
    'Cloud Computing',
    'Big Data',
    'Cybersecurity',
    'Blockchain',
  ];

  const handleCourseClick = (course) => {
    if (selectedCourses.includes(course)) {
      setSelectedCourses(selectedCourses.filter((c) => c !== course));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const handleYearChange = (e) => {
    setCurrentYear(e.target.value);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf' && file.size <= 5 * 1024 * 1024) {
      setCertification(file);
    } else {
      alert('Invalid file. Please upload a PDF file (max 5MB).');
      e.target.value = null;
      setCertification(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({
      currentYear,
      completedCourses: selectedCourses,
      certification,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Academic & Skill Level</h2>
      <div>
        <label>Current Year:</label>
        <select value={currentYear} onChange={handleYearChange}>
          <option value="">Select Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>
      </div>
      <div>
        <label>AI/ML Courses Completed:</label>
        <div>
          {courses.map((course) => (
            <button
              key={course}
              type="button"
              onClick={() => handleCourseClick(course)}
              style={{
                backgroundColor: selectedCourses.includes(course) ? 'lightblue' : 'white',
                margin: '5px',
                padding: '8px 12px',
                border: '1px solid #ccc',
                borderRadius: '4px',
              }}
            >
              {course}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label>Upload Past Certification (PDF, max 5MB):</label>
        <input type="file" accept=".pdf" onChange={handleFileChange} />
      </div>
      <div className="button-container">
        <button type="button" onClick={onPrev} className="previous">Previous</button>
        <button type="submit">Next</button>
      </div>
    </form>
  );
}

export default AcademicSkill;