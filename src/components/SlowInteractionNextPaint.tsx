"use client";

import { delay } from "@/utils/utils";
import { useState } from "react";

export const SlowInteractionNextPaint = () => {
    const [open, setOpen] = useState(false);
    const slowToggle = async () => {
        await delay(1000);
        setOpen((prev) => !prev);
    };

    return (
        <div>
            <button type="button" onClick={slowToggle}>Toggle</button>
            {open && <p aria-hidden={!open}>This is showing</p>}
        </div>
    );
};
