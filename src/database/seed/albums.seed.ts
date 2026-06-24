import { User } from './users.seed';
import { Photo } from './photos.seed';

export interface Album {
  id: number;
  userId: number;
  title: string;
  user?: User;
  photos?: Photo[];
}

function generateAlbums(): Album[] {
  const titles = [
    'quidem molestiae enim',
    'sunt qui excepturi placeat culpa',
    'omnis laborum odio',
    'non esse culpa molestiae omnis sed optio',
    'eaque aut omnis a',
    'natus impedit quibusdam illo est',
    'quibusdam autem aliquid et et quia',
    'qui fuga est a eum',
    'saepe unde necessitatibus rem',
    'distinctio laborum qui',
  ];

  return titles.map((title, i) => ({
    id: i + 1,
    userId: (i % 10) + 1,
    title,
  }));
}

export const albumsSeed: Album[] = generateAlbums();
