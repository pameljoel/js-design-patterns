export type Pattern = {
  name: string;
  category: string;
  explanation: string;
  briefCode: string;
  simplestCode: string;
  mermaid?: string;
};

export const patternsData: Pattern[] = [
  {
    name: "Abstract Factory",
    category: "Creational",
    explanation:
      "Imagine a furniture shop. You want to buy a matching set of a chair and a sofa. You can choose between a 'Modern' style or a 'Victorian' style. The Abstract Factory ensures that if you choose 'Modern', you get both a Modern Chair and a Modern Sofa, preventing you from mixing styles accidentally.",
    briefCode: `// Abstract Factory (Simulated with base class)
class FurnitureFactory {
  createChair() { throw new Error("Method 'createChair()' must be implemented."); }
  createSofa() { throw new Error("Method 'createSofa()' must be implemented."); }
}

// Concrete Factories
class ModernFactory extends FurnitureFactory {
  createChair() { return new ModernChair(); }
  createSofa() { return new ModernSofa(); }
}

class VictorianFactory extends FurnitureFactory {
  createChair() { return new VictorianChair(); }
  createSofa() { return new VictorianSofa(); }
}

// Products
class ModernChair { sitOn() { return 'Sitting on a modern chair'; } }
class ModernSofa { lieOn() { return 'Lying on a modern sofa'; } }
class VictorianChair { sitOn() { return 'Sitting on a victorian chair'; } }
class VictorianSofa { lieOn() { return 'Lying on a victorian sofa'; } }

// Client Code
function furnishHome(factory) {
  const chair = factory.createChair();
  const sofa = factory.createSofa();
  console.log(chair.sitOn());
  console.log(sofa.lieOn());
}

console.log("Modern Furniture:");
furnishHome(new ModernFactory());

console.log("Victorian Furniture:");
furnishHome(new VictorianFactory());`,
    simplestCode: `const createModern = () => ({ chair: 'Modern Chair', sofa: 'Modern Sofa' });
const createVictorian = () => ({ chair: 'Victorian Chair', sofa: 'Victorian Sofa' });
console.log(createModern());`,
    mermaid: `classDiagram
    class FurnitureFactory {
        <<interface>>
        +createChair()
        +createSofa()
    }
    class ModernFactory {
        +createChair()
        +createSofa()
    }
    class VictorianFactory {
        +createChair()
        +createSofa()
    }
    FurnitureFactory <|-- ModernFactory
    FurnitureFactory <|-- VictorianFactory`,
  },
  {
    name: "Adapter",
    category: "Structural",
    explanation:
      "Think of a travel power adapter. You have a US plug (Client), but the wall socket is European (Service). The adapter sits in between, taking your US plug and fitting it into the European socket, allowing electricity to flow despite the incompatible interfaces.",
    briefCode: `class USPlug {
  connectUS() { return 'Connected to US'; }
}

class EuropeanSocket {
  connectEU() { return 'Connected to EU'; }
}

class Adapter {
  constructor(socket) { this.socket = socket; }
  connectUS() { 
    // Translates US call to EU call
    return this.socket.connectEU() + ' via Adapter'; 
  }
}

const euSocket = new EuropeanSocket();
const adapter = new Adapter(euSocket);
console.log(adapter.connectUS());`,
    simplestCode: `const euSocket = { plugInEU: () => 'EU Power' };
const adapter = { plugInUS: () => euSocket.plugInEU() };
console.log(adapter.plugInUS());`,
    mermaid: `classDiagram
    class Client
    class Adapter {
        +request()
    }
    class Adaptee {
        +specificRequest()
    }
    Client --> Adapter
    Adapter --> Adaptee`,
  },
  {
    name: "Builder",
    category: "Creational",
    explanation:
      "Imagine ordering a custom pizza. You don't just say 'Pizza'. You specify: 'Thin crust', 'Extra cheese', 'Pepperoni'. The Builder pattern lets you construct complex objects (the pizza) step-by-step, allowing you to create different types of pizzas (Veggie, Meat Lovers) using the same construction process.",
    briefCode: `class PizzaBuilder {
  constructor() { this.pizza = {}; }
  setCrust(crust) { this.pizza.crust = crust; return this; }
  addTopping(topping) { 
    this.pizza.toppings = this.pizza.toppings || [];
    this.pizza.toppings.push(topping); 
    return this; 
  }
  build() { return this.pizza; }
}

const myPizza = new PizzaBuilder()
  .setCrust('Thin')
  .addTopping('Cheese')
  .addTopping('Pepperoni')
  .build();
console.log(myPizza);`,
    simplestCode: `const build = () => ({ crust: 'Thin', toppings: ['Cheese'] });
console.log(build());`,
    mermaid: `classDiagram
    class Director
    class Builder {
        +buildPart()
    }
    class Product
    Director --> Builder
    Builder --> Product`,
  },
  {
    name: "Factory Method",
    category: "Creational",
    explanation:
      "Think of a logistics company. Initially, they only use Trucks. Later, they add Ships. The Factory Method defines a way to create a 'Transport' vehicle, but lets the subclasses (RoadLogistics, SeaLogistics) decide which specific vehicle (Truck or Ship) to create.",
    briefCode: `class Logistics {
  // Factory Method
  createTransport() { throw new Error('Override me'); }
  
  planDelivery() {
    const transport = this.createTransport();
    return transport.deliver();
  }
}

class RoadLogistics extends Logistics {
  createTransport() { return new Truck(); }
}

class SeaLogistics extends Logistics {
  createTransport() { return new Ship(); }
}

class Truck { deliver() { return 'Deliver by land'; } }
class Ship { deliver() { return 'Deliver by sea'; } }

console.log(new RoadLogistics().planDelivery());`,
    simplestCode: `const create = (type) => type === 'sea' ? 'Ship' : 'Truck';
console.log(create('sea'));`,
    mermaid: `classDiagram
    class Creator {
        +factoryMethod()
    }
    class ConcreteCreator {
        +factoryMethod()
    }
    class Product
    class ConcreteProduct
    Creator <|-- ConcreteCreator
    Product <|-- ConcreteProduct
    ConcreteCreator ..> ConcreteProduct`,
  },
  {
    name: "Prototype",
    category: "Creational",
    explanation:
      "Think of cell division or cloning Dolly the sheep. Instead of building a new cell from scratch (which is complex), the body simply copies an existing cell. The Prototype pattern creates new objects by cloning an existing one.",
    briefCode: `const sheep = {
  name: 'Dolly',
  clone() {
    return { ...this, name: this.name + ' Clone' };
  }
};

const clone = sheep.clone();
console.log(clone.name); // Dolly Clone`,
    simplestCode: `const proto = { x: 1 };
const clone = Object.create(proto);`,
    mermaid: `classDiagram
    class Prototype {
        +clone()
    }
    class ConcretePrototype {
        +clone()
    }
    Prototype <|-- ConcretePrototype`,
  },
  {
    name: "Singleton",
    category: "Creational",
    explanation:
      "Think of a country's government. There can only be one official government at a time. The Singleton pattern ensures a class has only one instance and provides a global point of access to it (like 'The Government').",
    briefCode: `class Government {
  constructor() {
    if (Government.instance) {
      return Government.instance;
    }
    Government.instance = this;
    this.leader = 'President';
  }
}

const gov1 = new Government();
const gov2 = new Government();
console.log(gov1 === gov2); // true`,
    simplestCode: `const singleton = { instance: true };
// Always use 'singleton'`,
    mermaid: `classDiagram
    class Singleton {
        -static instance
        -constructor()
        +static getInstance()
    }`,
  },
  {
    name: "Bridge",
    category: "Structural",
    explanation:
      "Think of a remote control and a TV. The remote (Abstraction) and the TV (Implementation) are separate. You can change the remote (add new buttons) without changing the TV, and you can change the TV (new model) without changing the remote. The Bridge pattern connects them.",
    briefCode: `class Remote {
  constructor(device) { this.device = device; }
  togglePower() { 
    if (this.device.isEnabled()) this.device.disable();
    else this.device.enable();
  }
}

class TV {
  constructor() { this.on = false; }
  enable() { this.on = true; console.log('TV On'); }
  disable() { this.on = false; console.log('TV Off'); }
  isEnabled() { return this.on; }
}

const tv = new TV();
const remote = new Remote(tv);
remote.togglePower();`,
    simplestCode: `const device = { turnOn: () => 'On' };
const remote = (dev) => dev.turnOn();
remote(device);`,
    mermaid: `classDiagram
    class Abstraction {
        -impl
    }
    class Implementation
    Abstraction o-- Implementation`,
  },
  {
    name: "Composite",
    category: "Structural",
    explanation:
      "Think of a delivery box. A box can contain products, but it can also contain smaller boxes, which in turn contain products. The Composite pattern lets you treat individual objects (products) and compositions of objects (boxes) uniformly.",
    briefCode: `class Box {
  constructor() { this.children = []; }
  add(child) { this.children.push(child); }
  getPrice() {
    return this.children.reduce((sum, child) => sum + child.getPrice(), 0);
  }
}

class Product {
  constructor(price) { this.price = price; }
  getPrice() { return this.price; }
}

const box = new Box();
box.add(new Product(10));
box.add(new Product(20));
console.log(box.getPrice()); // 30`,
    simplestCode: `const item = { price: 10 };
const box = { items: [item], price: () => 10 };`,
    mermaid: `classDiagram
    class Component {
        +operation()
    }
    class Leaf {
        +operation()
    }
    class Composite {
        +add()
        +remove()
        +operation()
    }
    Component <|-- Leaf
    Component <|-- Composite
    Composite o-- Component`,
  },
  {
    name: "Decorator",
    category: "Structural",
    explanation:
      "Think of a plain coffee. You can 'decorate' it by adding milk, then sugar, then whipped cream. Each layer adds new flavor (behavior) without altering the original coffee cup structure.",
    briefCode: `class Coffee {
  cost() { return 5; }
}

const milk = (coffee) => ({
  cost: () => coffee.cost() + 2
});

const sugar = (coffee) => ({
  cost: () => coffee.cost() + 1
});

let myCoffee = new Coffee();
myCoffee = milk(myCoffee);
myCoffee = sugar(myCoffee);
console.log(myCoffee.cost()); // 8`,
    simplestCode: `const hello = () => 'Hello';
const loud = (fn) => () => fn().toUpperCase();
console.log(loud(hello)());`,
    mermaid: `classDiagram
    class Component
    class Decorator
    Component <|-- Decorator
    Decorator o-- Component`,
  },
  {
    name: "Facade",
    category: "Structural",
    explanation:
      "Think of a home theater system. To watch a movie, you have to turn on the TV, the speakers, the DVD player, and dim the lights. A 'Facade' is like a single 'Watch Movie' button on a smart remote that does all these complex steps for you.",
    briefCode: `class HomeTheaterFacade {
  constructor(tv, sound, lights) {
    this.tv = tv;
    this.sound = sound;
    this.lights = lights;
  }
  watchMovie() {
    this.lights.dim();
    this.tv.on();
    this.sound.on();
    console.log('Movie started');
  }
}

const homeTheater = new HomeTheaterFacade(new TV(), new Sound(), new Lights());
homeTheater.watchMovie();`,
    simplestCode: `const complex = () => 'Done';
const simple = () => complex();`,
    mermaid: `classDiagram
    class Facade
    class SubsystemA
    class SubsystemB
    Facade --> SubsystemA
    Facade --> SubsystemB`,
  },
  {
    name: "Flyweight",
    category: "Structural",
    explanation:
      "Think of a forest in a video game. Instead of storing the texture and shape for every single one of the million trees (which would crash the game), you store one 'Tree Model' and reuse it, only changing the position for each instance.",
    briefCode: `class TreeType {
  constructor(name, color) { this.name = name; this.color = color; }
  draw(x, y) { console.log(\`Drawing \${this.name} at \${x}, \${y}\`); }
}

class TreeFactory {
  static types = {};
  static getType(name, color) {
    const key = name + color;
    if (!this.types[key]) {
      this.types[key] = new TreeType(name, color);
    }
    return this.types[key];
  }
}

const type = TreeFactory.getType('Oak', 'Green');
type.draw(10, 20);
type.draw(30, 40); // Reuses same object`,
    simplestCode: `const cache = {};
const get = (k) => cache[k] || (cache[k] = {});`,
    mermaid: `classDiagram
    class FlyweightFactory {
        +getFlyweight()
    }
    class Flyweight {
        +operation(extrinsicState)
    }
    FlyweightFactory o-- Flyweight`,
  },
  {
    name: "Proxy",
    category: "Structural",
    explanation:
      "Think of a credit card. It represents the cash in your bank account. You use the card (Proxy) to pay, and the bank (Real Subject) handles the actual money transfer. It controls access to your funds.",
    briefCode: `const realImage = {
  display: () => console.log('Displaying massive image')
};

const proxyImage = {
  display: () => {
    console.log('Checking access rights...');
    realImage.display();
  }
};

proxyImage.display();`,
    simplestCode: `const target = { x: 1 };
const proxy = new Proxy(target, { get: () => 'intercepted' });`,
    mermaid: `classDiagram
    class Subject
    class RealSubject
    class Proxy
    Subject <|-- RealSubject
    Subject <|-- Proxy
    Proxy --> RealSubject`,
  },
  {
    name: "Chain of Responsibility",
    category: "Behavioral",
    explanation:
      "Think of calling tech support. Level 1 support tries to fix it. If they can't, they pass it to Level 2. If Level 2 can't, they pass it to Level 3. The request travels along a chain until someone handles it.",
    briefCode: `class Handler {
  setNext(next) { this.next = next; return next; }
  handle(req) { if (this.next) return this.next.handle(req); }
}

class Level1 extends Handler {
  handle(req) {
    if (req === 'simple') return 'Solved by Level 1';
    return super.handle(req);
  }
}

class Level2 extends Handler {
  handle(req) {
    if (req === 'complex') return 'Solved by Level 2';
    return super.handle(req);
  }
}

const chain = new Level1();
chain.setNext(new Level2());
console.log(chain.handle('complex'));`,
    simplestCode: `const h1 = (r) => r ? 'h1' : null;
const h2 = (r) => 'h2';
const chain = (r) => h1(r) || h2(r);`,
    mermaid: `classDiagram
    class Handler {
        +setNext()
        +handle()
    }
    class ConcreteHandler1
    class ConcreteHandler2
    Handler <|-- ConcreteHandler1
    Handler <|-- ConcreteHandler2
    Handler o-- Handler`,
  },
  {
    name: "Command",
    category: "Behavioral",
    explanation:
      "Think of a restaurant. You give your order to a waiter (Invoker). The waiter writes it on a slip (Command). The slip contains all info needed. The waiter passes it to the chef (Receiver) who cooks the meal. You don't talk to the chef directly.",
    briefCode: `class Light {
  turnOn() { console.log('Light is ON'); }
}

class TurnOnCommand {
  constructor(light) { this.light = light; }
  execute() { this.light.turnOn(); }
}

const light = new Light();
const command = new TurnOnCommand(light);
command.execute(); // Light is ON`,
    simplestCode: `const command = () => console.log('Do it');
command();`,
    mermaid: `classDiagram
    class Invoker
    class Command {
        +execute()
    }
    class Receiver {
        +action()
    }
    Invoker --> Command
    Command --> Receiver`,
  },
  {
    name: "Iterator",
    category: "Behavioral",
    explanation:
      "Think of an MP3 player. You can press 'Next' or 'Previous' to go through songs. You don't need to know how the songs are stored (array, list, tree) inside the player; you just iterate through them.",
    briefCode: `const playlist = ['Song 1', 'Song 2', 'Song 3'];

// Using built-in iterator
for (const song of playlist) {
  console.log(song);
}`,
    simplestCode: `const arr = [1, 2];
arr.forEach(x => console.log(x));`,
    mermaid: `classDiagram
    class Iterator {
        +next()
        +hasNext()
    }
    class Aggregate {
        +createIterator()
    }`,
  },
  {
    name: "Mediator",
    category: "Behavioral",
    explanation:
      "Think of an Air Traffic Control tower. Pilots don't talk to every other plane to avoid collisions. They talk to the Tower (Mediator), which coordinates everyone. This reduces chaos and dependencies between planes.",
    briefCode: `class Tower {
  notify(sender, event) {
    if (sender instanceof Airplane) {
      console.log('Tower: Copy that, ' + event);
    }
  }
}

class Airplane {
  constructor(tower) { this.tower = tower; }
  requestLanding() {
    this.tower.notify(this, 'Requesting landing');
  }
}

const tower = new Tower();
const plane = new Airplane(tower);
plane.requestLanding();`,
    simplestCode: `const mediator = { msg: (m) => console.log(m) };
mediator.msg('Hello');`,
    mermaid: `classDiagram
    class Mediator
    class Colleague
    Mediator --> Colleague
    Colleague --> Mediator`,
  },
  {
    name: "Memento",
    category: "Behavioral",
    explanation:
      "Think of a 'Save Game' feature or 'Undo' in a text editor. You save the current state of the game (Memento) so you can restore it later if you die or make a mistake.",
    briefCode: `class Editor {
  constructor() { this.content = ''; }
  type(words) { this.content += words; }
  save() { return this.content; }
  restore(state) { this.content = state; }
}

const editor = new Editor();
editor.type('Hello');
const saved = editor.save();
editor.type(' World');
console.log(editor.content); // Hello World
editor.restore(saved);
console.log(editor.content); // Hello`,
    simplestCode: `const save = (state) => JSON.stringify(state);
const restore = (str) => JSON.parse(str);`,
    mermaid: `classDiagram
    class Originator {
        +save()
        +restore()
    }
    class Memento {
        -state
    }
    Originator --> Memento`,
  },
  {
    name: "Observer",
    category: "Behavioral",
    explanation:
      "Think of subscribing to a YouTube channel. When the channel (Subject) uploads a new video, all subscribers (Observers) get a notification automatically. You don't have to check the channel every minute.",
    briefCode: `class Channel {
  constructor() { this.subs = []; }
  subscribe(sub) { this.subs.push(sub); }
  upload(video) { 
    console.log('Uploading ' + video);
    this.subs.forEach(s => s.notify(video)); 
  }
}

class User {
  notify(video) { console.log('New video: ' + video); }
}

const channel = new Channel();
channel.subscribe(new User());
channel.upload('Design Patterns 101');`,
    simplestCode: `const listeners = [console.log];
listeners.forEach(fn => fn('Event fired'));`,
    mermaid: `classDiagram
    class Subject {
        +attach()
        +detach()
        +notify()
    }
    class Observer {
        +update()
    }
    Subject --> Observer`,
  },
  {
    name: "State",
    category: "Behavioral",
    explanation:
      "Think of a traffic light. It behaves differently depending on its state. If Red, it stops cars. If Green, it lets them go. The light changes its behavior when its internal state changes.",
    briefCode: `class TrafficLight {
  constructor() { this.state = new RedLight(); }
  setState(state) { this.state = state; }
  sign() { this.state.sign(); }
}

class RedLight {
  sign() { console.log('STOP'); }
}

class GreenLight {
  sign() { console.log('GO'); }
}

const light = new TrafficLight();
light.sign(); // STOP
light.setState(new GreenLight());
light.sign(); // GO`,
    simplestCode: `const states = { a: () => 'A', b: () => 'B' };
let current = 'a';
console.log(states[current]());`,
    mermaid: `classDiagram
    class Context {
        -state
        +request()
    }
    class State {
        +handle()
    }
    Context o-- State`,
  },
  {
    name: "Strategy",
    category: "Behavioral",
    explanation:
      "Think of a navigation app. You want to go to the airport. You can choose a 'Car' strategy, a 'Bus' strategy, or a 'Walk' strategy. The goal is the same (get to airport), but the algorithm (route/time) is different.",
    briefCode: `class Navigator {
  setStrategy(strategy) { this.strategy = strategy; }
  buildRoute(A, B) { return this.strategy.route(A, B); }
}

class CarStrategy {
  route(A, B) { return 'Fastest route by car'; }
}

class WalkStrategy {
  route(A, B) { return 'Scenic route on foot'; }
}

const nav = new Navigator();
nav.setStrategy(new CarStrategy());
console.log(nav.buildRoute('Home', 'Work'));`,
    simplestCode: `const strategies = { add: (a,b)=>a+b, sub: (a,b)=>a-b };
console.log(strategies['add'](1,2));`,
    mermaid: `classDiagram
    class Context {
        -strategy
        +executeStrategy()
    }
    class Strategy {
        +execute()
    }
    Context o-- Strategy`,
  },
  {
    name: "Template Method",
    category: "Behavioral",
    explanation:
      "Think of baking a cake. The recipe (Template) says: 'Mix ingredients', 'Bake', 'Cool'. You can't change the order, but you can change *what* you mix (Chocolate vs Vanilla) or *how long* you bake. The structure is fixed, steps are customizable.",
    briefCode: `class CakeRecipe {
  bakeCake() {
    this.mix();
    this.bake();
    this.cool();
  }
  mix() { throw 'Override me'; }
  bake() { console.log('Baking for 30 mins'); }
  cool() { console.log('Cooling down'); }
}

class ChocolateCake extends CakeRecipe {
  mix() { console.log('Mixing Chocolate'); }
}

new ChocolateCake().bakeCake();`,
    simplestCode: `const run = (step) => { console.log('Start'); step(); console.log('End'); };
run(() => console.log('Custom Step'));`,
    mermaid: `classDiagram
    class AbstractClass {
        +templateMethod()
        +primitiveOperation1()
        +primitiveOperation2()
    }
    class ConcreteClass {
        +primitiveOperation1()
        +primitiveOperation2()
    }
    AbstractClass <|-- ConcreteClass`,
  },
  {
    name: "Visitor",
    category: "Behavioral",
    explanation:
      "Think of an insurance agent visiting different buildings. He visits a House and sells home insurance. He visits a Factory and sells fire insurance. The buildings don't change, but the visitor performs different actions depending on the building type.",
    briefCode: `class House { accept(visitor) { visitor.visitHouse(this); } }
class Factory { accept(visitor) { visitor.visitFactory(this); } }

class InsuranceAgent {
  visitHouse(house) { console.log('Selling home insurance'); }
  visitFactory(factory) { console.log('Selling fire insurance'); }
}

const buildings = [new House(), new Factory()];
const agent = new InsuranceAgent();
buildings.forEach(b => b.accept(agent));`,
    simplestCode: `const visit = (node) => console.log('Visiting ' + node);
visit('Node');`,
    mermaid: `classDiagram
    class Visitor {
        +visitElementA()
        +visitElementB()
    }
    class Element {
        +accept(visitor)
    }
    Visitor --> Element`,
  },
  {
    name: "Interpreter",
    category: "Behavioral",
    explanation:
      "Think of a musician reading sheet music. The notes are a language. The musician (Interpreter) reads the notes and translates them into sounds. The pattern defines a grammar for a language and an interpreter to execute it.",
    briefCode: `class Context {
  constructor(input) { this.input = input; this.output = 0; }
}

class AddExpression {
  interpret(context) { context.output += 1; }
}

class SubtractExpression {
  interpret(context) { context.output -= 1; }
}

// Interpret "1 + 1 - 1"
const context = new Context();
const tree = [new AddExpression(), new AddExpression(), new SubtractExpression()];
tree.forEach(exp => exp.interpret(context));
console.log(context.output); // 1`,
    simplestCode: `const interpret = (code) => eval(code);
console.log(interpret('1+1'));`,
    mermaid: `classDiagram
    class AbstractExpression {
        +interpret()
    }
    class TerminalExpression
    class NonTerminalExpression
    AbstractExpression <|-- TerminalExpression
    AbstractExpression <|-- NonTerminalExpression
    NonTerminalExpression o-- AbstractExpression`,
  },
];
