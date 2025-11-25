import { useParams, Link, useNavigate } from 'react-router-dom';
import type { LessonGroup } from '../types';
import './LessonDetail.css';
import { useEffect } from 'react';

interface LessonDetailProps {
  lessonGroups: LessonGroup[];
}

export default function LessonDetail({ lessonGroups }: LessonDetailProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const allLessons = lessonGroups.flatMap((group) => group.lessons);
  const currentIndex = allLessons.findIndex((lesson) => lesson.id === id);
  const lesson = allLessons[currentIndex];

  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!lesson) {
    return (
      <div className="lesson-detail-container">
        <div className="not-found">
          <h2>Không tìm thấy bài học</h2>
          <Link to="/" className="btn-home">
            Về trang chủ
          </Link>
        </div>
      </div>
    );
  }

  // Format content - replace "br" with horizontal line
  const formatContent = (content: string) => {
    const lines = content.split('\n');
    
    return lines.map((line, index) => {
      const trimmed = line.trim();
      
      // If line is "br", add horizontal line
      if (trimmed === 'br') {
        return (
          <div key={index} className="separator">
            <hr />
          </div>
        );
      }
      
      // Normal line
      return (
        <span key={index}>
          {line}
          <br />
        </span>
      );
    });
  };

  return (
    <div className="lesson-detail-container">
      <header className="lesson-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Về trang chủ
        </button>
        <h1 className="lesson-title">{lesson.title}</h1>
      </header>

      <article className="lesson-content">
        <div className="content-text">{formatContent(lesson.content)}</div>
      </article>

      <nav className="lesson-navigation">
        {prevLesson && (
          <Link to={`/lesson/${prevLesson.id}`} className="nav-btn prev-btn">
            <span className="nav-arrow">←</span>
            <div className="nav-label">
              <span className="nav-text">Bài trước</span>
              <span className="nav-title">{prevLesson.title}</span>
            </div>
          </Link>
        )}
        {nextLesson && (
          <Link to={`/lesson/${nextLesson.id}`} className="nav-btn next-btn">
            <div className="nav-label">
              <span className="nav-text">Bài tiếp</span>
              <span className="nav-title">{nextLesson.title}</span>
            </div>
            <span className="nav-arrow">→</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
