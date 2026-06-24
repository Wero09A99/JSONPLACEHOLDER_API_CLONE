import { Album } from './albums.seed';

export interface Photo {
  id: number;
  albumId: number;
  title: string;
  url: string;
  thumbnailUrl: string;
  album?: Album;
}

function generatePhotos(count: number): Photo[] {
  const photos: Photo[] = [];
  for (let i = 0; i < count; i++) {
    const albumId = (i % 100) + 1;
    photos.push({
      id: i + 1,
      albumId: albumId > 10 ? ((albumId - 1) % 10) + 1 : albumId,
      title: `photo ${i + 1}`,
      url: `https://via.placeholder.com/600/${(i + 1).toString(16).padStart(4, '0')}`,
      thumbnailUrl: `https://via.placeholder.com/150/${(i + 1).toString(16).padStart(4, '0')}`,
    });
  }
  return photos;
}

export const photosSeed: Photo[] = generatePhotos(500);
