import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  icon: LucideIcon;
  trend: number;
};

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
}: StatCardProps) {
  const positive = trend >= 0;
  const TrendIcon = positive ? TrendingUp : TrendingDown;

  return (
    <article className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm">
      <div className="rounded-2xl bg-black p-3 text-yellow-500">
        <Icon size={24} aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <p
        className={`flex items-center gap-1 text-sm font-semibold ${
          positive ? "text-green-600" : "text-red-600"
        }`}
      >
        <TrendIcon size={16} aria-hidden />
        {trend.toLocaleString("es-AR", { signDisplay: "always" })}%
      </p>
    </article>
  );
}
