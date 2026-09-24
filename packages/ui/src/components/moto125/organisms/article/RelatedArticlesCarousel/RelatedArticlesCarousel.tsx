"use client";



import { Box } from "../../../../generic/atoms/layout/Box/Box.js";

import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { mergeSlotProps } from "../../../../../types/slots.js";

import { useSlots } from "../../../../../types/useSlots.js";

import type { RelatedArticlesCarouselProps } from "./RelatedArticlesCarousel.type.js";

import { relatedArticlesCarouselStyles } from "./RelatedArticlesCarousel.styles.js";



/**

 * Carousel of related article cards; articles are chosen by the host (e.g. shared tags).

 */

export function RelatedArticlesCarousel({

  articles,

  title,

  moreHref = "/articulos",

  moreLabel,

  intervalMs = 5000,

  className,

  slots,

  slotProps,

}: RelatedArticlesCarouselProps) {

  const m = useUiMessages();

  const resolvedTitle = title ?? m.related.carouselTitle;

  const resolvedMoreLabel = moreLabel ?? m.common.more;



  const slot = useSlots(relatedArticlesCarouselStyles, {

    slots,

    slotProps,

    className,

    extras: {

      moreLink: { href: moreHref, children: resolvedMoreLabel },

      carousel: {

        ariaLabel: m.related.carouselAria,

        intervalMs,

      },

    },

  });



  if (!articles.length) return null;



  const headerProps = mergeSlotProps(

    {

      children: resolvedTitle,

      action: <slot.moreLink.Component {...slot.moreLink.props} />,

    },

    slot.header.props as Record<string, unknown>,

  );



  return (

    <slot.root.Component {...slot.root.props}>

      <Box sx={{ mt: "xl", spaceY: "md" }}>

        <slot.headerWrap.Component {...slot.headerWrap.props}>

          <slot.header.Component {...headerProps} />

        </slot.headerWrap.Component>

      </Box>

      <slot.carouselWrap.Component {...slot.carouselWrap.props}>

        <slot.carousel.Component {...slot.carousel.props}>

          {articles.map((a) => (

            <slot.card.Component

              key={a.documentId ?? a.id}

              {...slot.card.props}

              article={a}

              emphasis

            />

          ))}

        </slot.carousel.Component>

      </slot.carouselWrap.Component>

    </slot.root.Component>

  );

}

