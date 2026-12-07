import { Item } from "./Item";
import { ItemUpdater } from "./ItemUpdater";

/**
 * Template of a daily update: the quality changes, the sell-in date decreases,
 * then an expired item gets a second quality adjustment.
 * Subclasses only define how their quality evolves.
 */
export abstract class BaseItemUpdater implements ItemUpdater {
  private static readonly MIN_QUALITY = 0;
  private static readonly MAX_QUALITY = 50;

  update(item: Item): void {
    this.updateQualityForTheDay(item);
    item.sellIn--;

    if (this.isExpired(item)) {
      this.updateQualityOnceExpired(item);
    }
  }

  protected abstract updateQualityForTheDay(item: Item): void;

  protected abstract updateQualityOnceExpired(item: Item): void;

  protected increaseQuality(item: Item): void {
    if (item.quality < BaseItemUpdater.MAX_QUALITY) {
      item.quality++;
    }
  }

  protected decreaseQuality(item: Item, amount: number): void {
    item.quality = Math.max(BaseItemUpdater.MIN_QUALITY, item.quality - amount);
  }

  protected resetQuality(item: Item): void {
    item.quality = BaseItemUpdater.MIN_QUALITY;
  }

  private isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }
}
