import Title from "@/Components/ReuseableComponent/Title";
import LiveSectionClient from "./LiveSectionClient";
import TitleHeading from "@/Components/ReuseableComponent/TitleHeading";
import { getReels } from "@/services/api";
import { REELS_HEIGHT } from "@/data/Home/LiveSection/liveSection.data";
import SectionPreview from "@/Components/Home/SectionPreview";
import { reelPreview, reelsTitle } from "@/helpers/Home/sectionPreview.helpers";

async function LiveSection() {
  const reels = await getReels();

  return (
    <div>
      <TitleHeading>
        <Title>{reelsTitle(reels)}</Title>
      </TitleHeading>
      <LiveSectionClient reels={reels}>
        <SectionPreview items={reelPreview(reels)} className={REELS_HEIGHT} />
      </LiveSectionClient>
    </div>
  );
}

export default LiveSection;
