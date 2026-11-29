import { apiGet } from "@/lib/api-client";

export type VideoDTO = {
  id: string;
  title: string;
  duration: string;
  views: string;
  date: string;
  thumbnail: string;
};

export async function getVideos(): Promise<VideoDTO[]> {
  const { videos } = await apiGet<{ videos: VideoDTO[] }>("/api/videos");
  return videos;
}

export async function searchVideos(query: string): Promise<VideoDTO[]> {
  const { videos } = await apiGet<{ videos: VideoDTO[] }>(
    `/api/videos?q=${encodeURIComponent(query)}`,
  );
  return videos;
}
