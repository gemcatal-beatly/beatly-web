import { DesktopHome } from './desktop/DesktopHome';

interface DesktopAppProps {
  onBack: () => void;
}

export function DesktopApp({ onBack }: DesktopAppProps) {
  return (
    <div className="min-h-screen">
      <DesktopHome />
    </div>
  );
}
