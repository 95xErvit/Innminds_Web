import type { Metadata } from 'next';
import { GamesPage } from '../../ui/services/games/GamesPage';

export const metadata: Metadata = {
  title: 'Desarrollo de videojuegos | InnMinds',
  description:
    'Desarrollamos videojuegos móviles 2D y 3D: desde el análisis de la idea y el diseño del juego hasta la publicación en Google Play y App Store.',
};

export default function Videojuegos() {
  return <GamesPage />;
}
