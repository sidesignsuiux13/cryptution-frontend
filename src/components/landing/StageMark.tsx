import {
  BookOpen,
  ChartCandlestick,
  TrendingUp,
  Compass,
  ChartSpline,
  Target,
  Landmark,
  ClipboardCheck,
  Award,
} from "@/components/icons";

const journey = [BookOpen, ChartCandlestick, TrendingUp];
const shortCourse = [BookOpen, ClipboardCheck, Award];
const ladder = [Compass, ChartSpline, Target, Landmark];

export function TraderIcon({ index }: { index: number }) {
  const Icon = ladder[index];
  return <Icon aria-hidden width={22} height={22} />;
}
export function StageMark({
  index,
  trader = false,
  course = false,
}: {
  index: number;
  trader?: boolean;
  course?: boolean;
}) {
  const icons = trader ? ladder : course ? shortCourse : journey;
  const Icon = icons[index];
  return (
    <div className="stage-mark" aria-hidden>
      {!trader && (
        <span className="stage-icon">
          <Icon width={28} height={28} />
        </span>
      )}
      <span className="stage-progress">
        {icons.map((_, step) => (
          <i key={step} data-complete={step <= index} />
        ))}
      </span>
      {!trader && <span className="stage-index">0{index + 1}</span>}
    </div>
  );
}
