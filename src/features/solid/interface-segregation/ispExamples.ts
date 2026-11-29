export const ispExamples = {
  component: `interface MagicalItem {
  castSpell(): void;
  fly(): void;
  heal(): void;
}

class Wand implements MagicalItem {
  castSpell() {
    console.log('Wand casts a spell');
  }

  fly() {
    // Not needed
  }

  heal() {
    // Not needed
  }
}

class Broom implements MagicalItem {
  castSpell() {
    // Not needed
  }

  fly() {
    console.log('Broom flies');
  }

  heal() {
    // Not needed
  }
}`,

  interfaces: `interface SpellCaster {
  castSpell(): void;
}

interface FlyingItem {
  fly(): void;
}

interface HealingItem {
  heal(): void;
}`,

  goodComponent: `class Wand implements SpellCaster {
  castSpell() {
    console.log('Wand casts a spell');
  }
}

class Broom implements FlyingItem {
  fly() {
    console.log('Broom flies');
  }
}

class Potion implements HealingItem {
  heal() {
    console.log('Potion heals');
  }
}`,

  usage: `const wand = new Wand();
const broom = new Broom();
const potion = new Potion();

wand.castSpell(); // Wand casts a spell
broom.fly();      // Broom flies
potion.heal();    // Potion heals`,
};
