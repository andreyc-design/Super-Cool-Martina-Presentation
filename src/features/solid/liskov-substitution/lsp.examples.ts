export const lspExamples = {
  component: `class MagicalCreature {
  move() {
    console.log('Creature moves');
  }

  fly() {
    console.log('Creature flies');
  }
}

class Owl extends MagicalCreature {
  fly() {
    console.log('Owl flies');
  }
}

class HouseElf extends MagicalCreature {
  fly() {
    throw new Error('House elf cannot fly!');
  }
}`,

  usage: `function makeCreatureFly(creature: MagicalCreature) {
  creature.fly();
}

const owl = new Owl();
const houseElf = new HouseElf();

makeCreatureFly(owl);      // Owl flies
makeCreatureFly(houseElf); // Error!`,

  interfaces: `interface MagicalCreature {
  move(): void;
}

interface FlyingCreature extends MagicalCreature {
  fly(): void;
}`,

  goodComponent: `class Owl implements FlyingCreature {
  move() {
    console.log('Owl moves');
  }

  fly() {
    console.log('Owl flies');
  }
}

class HouseElf implements MagicalCreature {
  move() {
    console.log('House elf apparates');
  }
}`,

  goodUsage: `function moveCreature(creature: MagicalCreature) {
  creature.move();
}

function makeCreatureFly(creature: FlyingCreature) {
  creature.fly();
}

const owl = new Owl();
const houseElf = new HouseElf();

moveCreature(owl);      // Owl moves
moveCreature(houseElf); // House elf apparates

makeCreatureFly(owl);   // Owl flies`,
};
