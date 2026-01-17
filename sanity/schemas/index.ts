import { page } from "./page";
import { siteSettings } from "./siteSettings";
import { navigation } from "./navigation";
import { hero } from "./blocks/hero";
import { features } from "./blocks/features";
import { cta } from "./blocks/cta";
import { textBlock } from "./blocks/textBlock";
import { imageGallery } from "./blocks/imageGallery";

export const schemaTypes = [
  // Documents
  page,
  siteSettings,
  navigation,
  // Blocks
  hero,
  features,
  cta,
  textBlock,
  imageGallery,
];
