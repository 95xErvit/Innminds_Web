import { Headers } from '../ui/Header';
import { Footer } from '../ui/Footer';

// Estructura común de las páginas de servicios.
// El contacto se hace con el formulario de la home (/#form).
export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Headers />
      <main>{children}</main>
      <Footer />
    </>
  );
}
