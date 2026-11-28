import { MotionController } from "@/components/motion/MotionController";

/**
 * Per-route wrapper. Rendering the motion controller here (rather than in the
 * root layout) keeps it inside the same hydration boundary as the page, so GSAP
 * never touches DOM that React has not hydrated yet. `display: contents` keeps
 * the wrapper out of layout.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div data-motion-root className="contents">
      {children}
      <MotionController />
    </div>
  );
}
