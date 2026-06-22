import NavBarMain from "@/components/NavbarMain";
import Image from "next/image";

export default function Page() {
  return (
    <div>
      <NavBarMain />

      <Image
        className="mx-auto mt-8"
        src="https://images.pexels.com/photos/36579653/pexels-photo-36579653.jpeg"
        alt="cc"
        width={150}
        height={150}
      />
      <br />
      <Image
        className="mx-auto mt-8"
        src="https://cdn-icons-png.flaticon.com/128/18020/18020043.png"
        alt="cc"
        width={150}
        height={150}
      />

      ABOUT PAGE
    </div>
  );
}
