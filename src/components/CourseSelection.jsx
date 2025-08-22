import React, { useState, useEffect } from 'react';

function CourseSelection({ formData, onNext, onPrev }) {
  const [selectedCourses, setSelectedCourses] = useState(formData?.selectedCourses || []);
  const [completedCourses, setCompletedCourses] = useState(formData?.completedCourses || []);
  const [availableCoursesList, setAvailableCoursesList] = useState([]);

  useEffect(() => {
    updateAvailableCourses();
  }, [completedCourses]);

  const updateAvailableCourses = () => {
    let courses = [];
    if (
      completedCourses &&
      completedCourses.includes('Python') &&
      completedCourses.includes('Data Science')
    ) {
      courses.push('Deep Learning', 'NLP');
    }
    if (
      completedCourses &&
      completedCourses.includes('Neural Networks') &&
      completedCourses.includes('ML')
    ) {
      courses.push('Advanced Neural Networks', 'ML Optimization Techniques');
    }
    if (
      completedCourses &&
      completedCourses.includes('Big Data') &&
      completedCourses.includes('Cloud Computing')
    ) {
      courses.push('Big Data on Cloud', 'Distributed AI Systems');
    }
    if (
      completedCourses &&
      completedCourses.includes('Cybersecurity') &&
      completedCourses.includes('Blockchain')
    ) {
      courses.push('Secure AI Systems', 'Blockchain for Cybersecurity');
    }
    setAvailableCoursesList(courses);
  };

  const handleCourseClick = (course) => {
    if (selectedCourses.includes(course)) {
      setSelectedCourses(selectedCourses.filter((c) => c !== course));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext({ selectedCourses, completedCourses });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Course Selection</h2>
      <div>
        <label>Select AI/ML Courses:</label>
        <div>
          {availableCoursesList.map((course) => (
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
      <div className="button-container">
        <button type="button" onClick={onPrev} className="previous">Previous</button>
        <button type="submit">Next</button>
      </div>
    </form>
  );
}

export default CourseSelection;