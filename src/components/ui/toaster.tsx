import { Toaster as SonnerToaster, toast } from "sonner";

/** The app's toasts, mounted once at the root. Their skin is in `styles.css`. */
export function Toaster() {
  return <SonnerToaster position="top-center" offset="max(1rem, env(safe-area-inset-top))" />;
}

export { toast };
