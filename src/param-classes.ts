import { Inject, Injectable } from "./decorators.ts";

@Injectable()
class Bar {}

@Injectable()
class Foo {
  constructor(public bar: Bar) {}
}

export { Bar, Foo };
