import { Item } from "./Item";
import { ItemUpdaterFactory } from "./ItemUpdaterFactory";

export class GildedRose {
  private readonly updaterFactory = new ItemUpdaterFactory();

  constructor(public items: Item[]) {}

  updateQuality(): void {
    for (const item of this.items) {
      this.updaterFactory.updaterFor(item).update(item);
    }
  }
}
