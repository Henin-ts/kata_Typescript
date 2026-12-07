import { AgedBrieUpdater } from "./AgedBrieUpdater";
import { BackstagePassUpdater } from "./BackstagePassUpdater";
import { DegradingItemUpdater } from "./DegradingItemUpdater";
import { Item } from "./Item";
import { ItemUpdater } from "./ItemUpdater";
import { SulfurasUpdater } from "./SulfurasUpdater";

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  private static readonly AGED_BRIE = "Aged Brie";
  private static readonly SULFURAS = "Sulfuras, Hand of Ragnaros";
  private static readonly BACKSTAGE_PASSES = "Backstage passes to a TAFKAL80ETC concert";
  private static readonly CONJURED_PREFIX = "Conjured";

  private readonly defaultUpdater: ItemUpdater = new DegradingItemUpdater(1);
  private readonly conjuredUpdater: ItemUpdater = new DegradingItemUpdater(2);
  private readonly updatersByName: Map<string, ItemUpdater> = new Map([
    [ItemUpdaterFactory.AGED_BRIE, new AgedBrieUpdater()],
    [ItemUpdaterFactory.SULFURAS, new SulfurasUpdater()],
    [ItemUpdaterFactory.BACKSTAGE_PASSES, new BackstagePassUpdater()],
  ]);

  updaterFor(item: Item): ItemUpdater {
    const updater = this.updatersByName.get(item.name);
    if (updater !== undefined) {
      return updater;
    }

    return item.name.startsWith(ItemUpdaterFactory.CONJURED_PREFIX)
      ? this.conjuredUpdater
      : this.defaultUpdater;
  }
}
