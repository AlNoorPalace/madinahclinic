import { Salad, Leaf, HandHeart, Droplets, Award, MessageCircle, Sparkles, Flower2, type LucideProps } from "lucide-react";

const map = { salad: Salad, leaf: Leaf, hands: HandHeart, cupping: Droplets, award: Award, chat: MessageCircle, sparkles: Sparkles, flower: Flower2 };
export type IconName = keyof typeof map;

export default function Icon({ name, size = "1em", ...rest }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C size={size} strokeWidth={1.7} aria-hidden {...rest} />;
}
