export interface Lesson {
  id: string;
  title: string;
  fileName: string;
  content: string;
  partName: string;
}

export interface LessonGroup {
  part: string;
  lessons: Lesson[];
}
