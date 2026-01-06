class Hero {
  static CLASS_DATA = {
    guerreiro: "espada",
    mago: "magia",
    monge: "artes marciais",
    ninja: "shuriken",
  };

  static VALID_CLASSES = Object.keys(Hero.CLASS_DATA);

  constructor(name, age, heroClass) {
    const normalizedClass = heroClass.toLowerCase();

    if (!Hero.VALID_CLASSES.includes(normalizedClass)) {
      throw new Error(
        `Classe inválida: ${heroClass}. Escolha entre: ${Hero.VALID_CLASSES.join(
          ", "
        )}`
      );
    }

    this.name = name;
    this.age = age;
    this.heroClass = normalizedClass;
  }

  atacar() {
    const weapon = Hero.CLASS_DATA[this.heroClass] || "sem arma";
    console.log(`o ${this.heroClass} atacou usando ${weapon}`);
  }
}

const aragorn = new Hero("Aragorn", 87, "Guerreiro");

aragorn.atacar();
