import Image from "next/image";

export default function Loading() {
    return <Image
        src={"/Loading.svg"}
        width={500}
        height={500}
        alt="Loading"
        className="m-auto"
    />;
}
