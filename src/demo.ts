import { GildedRose } from "./GildedRose";
import { Item } from "./Item";

const shop = new GildedRose([
  new Item("+5 Dexterity Vest", 10, 20),
  new Item("Aged Brie", 2, 0),
  new Item("Sulfuras, Hand of Ragnaros", 0, 80),
  new Item("Backstage passes to a TAFKAL80ETC concert", 15, 20),
  new Item("Conjured Mana Cake", 3, 6),
]);

for (let day = 0; day <= 5; day++) {
  console.log(`-------- jour ${day} --------`);
  for (const item of shop.items) {
    console.log(item.toString());
  }
  shop.updateQuality();
}
