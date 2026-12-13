import type { Metadata } from 'next';
import { WebDevPage } from '../../ui/services/web/WebDevPage';

export const metadata: Metadata = {
  title: 'Desarrollo web | InnMinds',
  description:
    'Sitios web, tiendas en línea y plataformas a la medida: rápidas, animadas, optimizadas para SEO y listas para crecer con tu negocio.',
};

export default function DesarrolloWeb() {
  return <WebDevPage />;
}
