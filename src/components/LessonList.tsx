import { Link } from 'react-router-dom';
import type { LessonGroup } from '../types';
import './LessonList.css';

interface LessonListProps {
  lessonGroups: LessonGroup[];
}

export default function LessonList({ lessonGroups }: LessonListProps) {
  return (
    <div className="lesson-list-container">
      <header className="header">
        <h1>Lưu Dịch TOEIC</h1>
        <p className="subtitle">Tổng hợp bài đọc</p>
      </header>

      <div className="lesson-groups">
        {lessonGroups.map((group) => (
          <div key={group.part} className="lesson-group">
            <h2 className="part-title">{group.part}</h2>
            <div className="lesson-cards">
              {group.lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to={`/lesson/${lesson.id}`}
                  className="lesson-card"
                >
                  <div className="lesson-card-content">
                    <h3>{lesson.title}</h3>
                    <span className="arrow">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
