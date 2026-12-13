import type { Metadata } from 'next';
import { UxUiPage } from '../../ui/services/uxui/UxUiPage';

export const metadata: Metadata = {
  title: 'Diseño UX/UI | InnMinds',
  description:
    'Investigación de usuarios, wireframes, prototipos interactivos y sistemas de diseño para productos digitales que tus usuarios aman usar.',
};

export default function DisenoUxUi() {
  return <UxUiPage />;
}
