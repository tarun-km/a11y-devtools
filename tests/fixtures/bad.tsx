import { X } from 'lucide-react';

type Props = { onClose: () => void };

export function Close({ onClose }: Props) {
  return <button onClick={onClose as () => void}><X /></button>;
}
