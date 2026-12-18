import { AvatarCharacter } from './AvatarCharacter';
import { BookshelfWall } from './BookshelfWall';
import { GardenPatch } from './GardenPatch';
import { TeaCorner } from './TeaCorner';
import { WallResume } from './WallResume';
import { WindChime } from './WindChime';
import { WoodenCabin } from './WoodenCabin';
import { WorkDesk } from './WorkDesk';

interface DalatStudioProps {
  onOpenResume: () => void;
}

export function DalatStudio({ onOpenResume }: DalatStudioProps) {
  return (
    <group name="dalat-studio">
      <WoodenCabin />
      <WorkDesk />
      <BookshelfWall />
      <AvatarCharacter />
      <TeaCorner />
      <WallResume onOpenResume={onOpenResume} />
      <WindChime />
      <GardenPatch />
    </group>
  );
}
