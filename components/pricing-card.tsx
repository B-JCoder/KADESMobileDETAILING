import { Button } from "@/components/ui/button"
import { Check } from 'lucide-react'
import { cn } from "@/lib/utils"

export default function PricingCard({
  tier,
  sedanPrice,
  suvPrice,
  features,
  ctaService,
  className,
}: {
  tier: string
  sedanPrice: string
  suvPrice: string
  features: string[]
  ctaService: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-xl p-6 h-full flex flex-col",
        "border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold text-white drop-shadow">{tier}</h3>
        <div className="text-right text-sm text-white/90">
          <div className="font-medium">Sedans/Coupes: {sedanPrice}</div>
          <div className="opacity-80">SUVs/Trucks: {suvPrice}</div>
        </div>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-white/90">
        {features.map((f, i) => (
          <li key={i} className="flex gap-2">
            <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-[2px]" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-3">
        <Button
          asChild
          className="bg-emerald-600 hover:bg-emerald-700 shadow-md"
        >
          <a href={`#contact`} data-service={ctaService}>
            Book Now
          </a>
        </Button>
        <Button asChild variant="outline" className="bg-white/20 text-white">
          <a href="tel:16197877150">Call</a>
        </Button>
      </div>
      <div className="text-xs text-white/80 mt-3">
        Pricing varies by vehicle size/condition.
      </div>
    </div>
  )
}
