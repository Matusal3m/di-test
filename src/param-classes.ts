import { Inject, Injectable } from "./decorators.js";

@Injectable()
class Bar {}

@Injectable()
class Foo {
  constructor(private bar: Bar) {}

  ok(className: string, paramName: string) {
    if (!this.bar) {
      console.error("[ERROR]: NO THIS.BAR AT", className);
    }

    console.log(`everything ok with ${className} param ${paramName}`);
  }
}

export { Bar, Foo };
