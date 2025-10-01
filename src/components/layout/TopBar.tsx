import Image from "next/image";
import TextType from "../common/TextType";

export default function TopBar() {
  return (
    <section className="sticky top-0 w-full bg-[#5858FA] flex flex-col justify-center items-center z-50">
      <Image src={"/images/Chello-logo.png"} alt="" width={160} height={80} />
      <TextType
        text={["Say Hi to Your Fans", "with Chello"]}
        typingSpeed={75}
        pauseDuration={1500}
        showCursor={true}
        cursorCharacter="|"
      />
    </section>
  );
}
