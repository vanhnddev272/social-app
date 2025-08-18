import Image from "next/image";

export default function TopBar() {
  return (
    <section className="sticky top-0 w-full bg-[#5858FA] flex justify-center items-center z-50">
      <Image src={"/images/Chello-logo.png"} alt="" width={160} height={80} />
    </section>
  );
}
