import { BaseItemUpdater } from "./BaseItemUpdater";
import { Item } from "./Item";

export class AgedBrieUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    this.increaseQuality(item);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.increaseQuality(item);
  }
}
