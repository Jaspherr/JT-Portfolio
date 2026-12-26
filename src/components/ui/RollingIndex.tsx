import { padIndex } from "@/lib/utils";

type RollingIndexProps = {
  value: number;
  className?: string;
};

export default function RollingIndex({ value, className }: RollingIndexProps) {
  const [tens, ones] = padIndex(value);

  return (
    <span className={className} aria-hidden="true">
      {tens}
      <span className="rolling-digit" data-before={value - 1}>
        <span>{ones}</span>
      </span>
    </span>
  );
}
