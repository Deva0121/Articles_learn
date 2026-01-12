import { Suspense } from "react";
import WriteEditor from "./WriteEditor";

export default function Write() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-muted-foreground">Loading editor...</div>
            </div>
        }>
            <WriteEditor />
        </Suspense>
    );
}
