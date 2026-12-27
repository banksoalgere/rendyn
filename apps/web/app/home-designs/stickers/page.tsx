import { catalogueEntries } from '../../../lib/catalogue';
import { Frame, connectHref } from '../concepts/frame';
import { selection } from '../concepts/selection';
import { Sheet } from './sheet';

export const metadata = { title: 'Sticker Sheet · Rendyn', robots: { index: false, follow: false } };

const pieces = ['kibo-rating', 'switch', 'command-palette', 'file-upload', 'kibo-deck', 'magicui-confetti'];

export default function Stickers() {
  return (
    <Frame design="stickers">
      <Sheet pieces={pieces.map(selection)} total={catalogueEntries.length} connect={connectHref} />
    </Frame>
  );
}
