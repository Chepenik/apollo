import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";

// Returns null until mounted. The server cannot know the screen size, so rendering
// a guess there caused a hydration error on phones.
export function useIsMobile(): boolean | null {
  const matches = useMediaQuery({ maxWidth: 767 });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? matches : null;
}
