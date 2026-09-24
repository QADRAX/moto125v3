export type MotoGalleryItemImage = {
  url: string;
  id?: string | number | null;
  alternativeText?: string | null;
};

export type MotoGalleryItemProps = {
  image: MotoGalleryItemImage;
  motoName: string;
  index: number;
};
