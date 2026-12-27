import type { ToolGuide } from './types';
import { constructionGuides } from './construction';
import { converterGuides } from './converters';
import { electricalGuides } from './electrical';
import { machiningGuides } from './machining';
import { mechanicsGuides } from './mechanics';
import { operationsGuides } from './operations';
import { systemsGuides } from './systems';

export type { GuideText, ToolGuide } from './types';

const toolGuides: Readonly<Record<string, ToolGuide>> = {
  ...electricalGuides,
  ...constructionGuides,
  ...machiningGuides,
  ...mechanicsGuides,
  ...systemsGuides,
  ...converterGuides,
  ...operationsGuides,
};

export const getToolGuide = (slug: string): ToolGuide | undefined => toolGuides[slug];
