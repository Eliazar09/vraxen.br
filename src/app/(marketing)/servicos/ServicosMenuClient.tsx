'use client';

import FlowingMenu from '@/components/ui/FlowingMenu';

interface Item {
  link: string;
  text: string;
  image: string;
}

export default function ServicosMenuClient({ items }: { items: Item[] }) {
  return (
    <FlowingMenu
      items={items}
      bgColor="#080809"
      textColor="#EFEEE8"
      marqueeBgColor="#EF0606"
      marqueeTextColor="#EFEEE8"
      borderColor="rgba(239,238,232,0.06)"
      speed={18}
    />
  );
}
