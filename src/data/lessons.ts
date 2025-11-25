import type { LessonGroup } from '../types';

export const lessonFiles = [
  'Part 5 01.txt',
  'Part 5 02.txt',
  'Part 5 03.txt',
  'Part 5 04.txt',
  'Part 5 05.txt',
  'Part 6 01.txt',
  'Part 6 02.txt',
  'Part 6 03.txt',
  'Part 6 04.txt',
  'Part 6 05.txt',
  'Part 7 01.txt',
  'Part 7 02.txt',
  'Part 7 03.txt',
  'Part 7 04.txt',
];

export async function loadLessons(): Promise<LessonGroup[]> {
  const lessons = await Promise.all(
    lessonFiles.map(async (fileName) => {
      const response = await fetch(`/luudichtoeic/${fileName}`);
      const content = await response.text();
      const parts = fileName.replace('.txt', '').split(' ');
      const partName = parts[0] + ' ' + parts[1]; // "Part 5"
      const lessonNumber = parts[2]; // "01"
      return {
        id: fileName.replace('.txt', '').replace(/ /g, '-').toLowerCase(),
        title: `${partName} - Bài ${lessonNumber}`,
        fileName,
        content,
        partName,
      };
    })
  );

  // Group by part
  const grouped: { [key: string]: LessonGroup } = {};
  lessons.forEach((lesson) => {
    const part = lesson.partName;
    if (!grouped[part]) {
      grouped[part] = { part, lessons: [] };
    }
    grouped[part].lessons.push(lesson);
  });

  return Object.values(grouped);
}
