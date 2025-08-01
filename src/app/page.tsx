import { SlowInteractionNextPaint } from "@/components/SlowInteractionNextPaint";
import { delay } from "@/utils/utils";
import Link from "next/link";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default async function Home() {
    await delay(500);

    return (
        <main>
            <Suspense>
                <IntentionalLayoutShift />
            </Suspense>
            <div>Hello world!</div>
            <SlowInteractionNextPaint />
            <Link href={"/about"}>About page</Link>
        </main>
    );
}

const IntentionalLayoutShift = async () => {
    const test = await (async () => {
        await delay(600);
        return true;
    })();
    return (
        test && <p style={{ height: "100px" }}>Something to shift the layout</p>
    );
};
