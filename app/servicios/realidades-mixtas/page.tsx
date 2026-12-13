import type { Metadata } from 'next';
import { XrPage } from '../../ui/services/xr/XrPage';

export const metadata: Metadata = {
  title: 'Realidades mixtas (AR, MR y VR) | InnMinds',
  description:
    'Experiencias de realidad aumentada, mixta y virtual para retail, inmobiliaria, educación, industria, marketing y turismo.',
};

export default function RealidadesMixtas() {
  return <XrPage />;
}
