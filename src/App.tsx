import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import LessonList from './components/LessonList';
import LessonDetail from './components/LessonDetail';
import { loadLessons } from './data/lessons';
import type { LessonGroup } from './types';
import './App.css';

function App() {
  const [lessonGroups, setLessonGroups] = useState<LessonGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLessons().then((groups) => {
      setLessonGroups(groups);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Đang tải bài học...</p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LessonList lessonGroups={lessonGroups} />} />
        <Route
          path="/lesson/:id"
          element={<LessonDetail lessonGroups={lessonGroups} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
