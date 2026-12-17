import { AvatarCharacter } from './AvatarCharacter';
import { BookshelfWall } from './BookshelfWall';
import { GardenPatch } from './GardenPatch';
import { TeaCorner } from './TeaCorner';
import { WoodenCabin } from './WoodenCabin';
import { WorkDesk } from './WorkDesk';

export function DalatStudio() {
  return (
    <group name="dalat-studio">
      <WoodenCabin />
      <WorkDesk />
      <BookshelfWall />
      <AvatarCharacter />
      <TeaCorner />
      <GardenPatch />
    </group>
  );
}
