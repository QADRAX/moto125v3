import { useSlots } from "../../../../../types/useSlots.js";
import type { HomeViewProps } from "./HomeView.type.js";
import { homeViewStyles } from "./HomeView.styles.js";

/**
 * Home page view: featured hero grid + category article sections.
 */
export function HomeView({
  featured,
  categories,
  className,
  sx,
  slots,
  slotProps,
}: HomeViewProps) {
  const slot = useSlots(homeViewStyles, { slots, slotProps, className, sx });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.featuredGrid.Component
        {...slot.featuredGrid.props}
        hero={featured.hero}
        items={featured.items}
      />
      {categories.map((category) => (
        <slot.categorySection.Component
          key={category.title}
          {...slot.categorySection.props}
          title={category.title}
          moreHref={category.moreHref}
          articles={category.articles}
        />
      ))}
    </slot.root.Component>
  );
}
