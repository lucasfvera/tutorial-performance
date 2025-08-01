"use client";

import { delay } from "@/utils/utils";
import { useState } from "react";

export const SlowInteractionNextPaint = () => {
    const [open, setOpen] = useState(false);
    const slowToggle = async () => {
        await delay(300);
        setOpen((prev) => !prev);
    };

    return (
        <div>
            <button onClick={slowToggle}>Toggle</button>
            {open && <p>This is showing</p>}
        </div>
    );
};
