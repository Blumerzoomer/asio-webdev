import Image from "next/image";

export default function ManyChatImage() {
  return (
    <div className="flex justify-center mt-8 mb-12 px-4">
      <Image
        src="/images/manychat.svg"
        alt="ManyChat"
        width={800}
        height={340}
        className="w-[800px] h-[340px] object-contain"
      />
    </div>
  );
}

