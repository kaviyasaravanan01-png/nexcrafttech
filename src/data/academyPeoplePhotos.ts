import fs from "node:fs";
import path from "node:path";
import { ACADEMY_MENTORS, STUDENT_STORIES } from "./academyPeople";

function publicFilePath(photo: string): string {
  return path.join(process.cwd(), "public", photo.replace(/^\//, ""));
}

export function resolveAcademyPhoto(photo: string): string {
  if (!photo) return "";
  return fs.existsSync(publicFilePath(photo)) ? photo : "";
}

export function listMissingAcademyPhotos(): string[] {
  const photos = [
    ...ACADEMY_MENTORS.map((mentor) => mentor.photo),
    ...STUDENT_STORIES.map((story) => story.photo),
  ];
  return photos.filter((photo) => photo && !fs.existsSync(publicFilePath(photo)));
}
