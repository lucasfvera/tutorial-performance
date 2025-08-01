import { SlowInteractionNextPaint } from "@/components/SlowInteractionNextPaint";
import { delay } from "@/utils/utils";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function About() {
    await delay(500);

    return (
        <main>
            <div>About page</div>
            <SlowInteractionNextPaint />
            <Link href={"/"}>Home page</Link>
        </main>
    );
}
