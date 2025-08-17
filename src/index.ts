import "reflect-metadata";
import type { Foo } from "./param-classes.js";
import { Inject } from "./decorators.js";

class classWithoutParams {
  main() {
    console.log("[PASSED] log from classWithoutParams");
  }
}

@Inject()
class classWithTwoClassParams {
  constructor(
    private foo1: Foo,
    private foo2: Foo,
  ) {}

  main() {
    console.log("[PASSED] log from classWithTwoClassParams");

    if (!this) throw new Error("[ERROR]: NO THIS");

    this.foo1.ok("classWithTwoClassParams", "foo1");
    this.foo2.ok("classWithTwoClassParams", "foo2");
  }
}

@Inject()
class classWithTwoPrimitiveParams {
  constructor(
    private foo: string,
    private bar: number,
  ) {}

  main() {
    console.log("[PASSED] log from classWithTwoPrimitiveParams");

    if (!this) throw new Error("[ERROR]: NO THIS");

    console.log(
      `All ok with foo ${this.foo} and bar ${this.bar} at classWithTwoPrimitiveParams`,
    );
  }
}

class classWithOneClassParamAndOnePrimitiveParam {
  constructor(
    private foo: Foo,
    private bar: string,
  ) {}

  main() {
    console.log("[PASSED] log from classWithOneClassParamAndOnePrimitiveParam");

    if (!this) throw new Error("[ERROR]: NO THIS");

    this.foo.ok("classWithOneClassParamAndOnePrimitiveParam", "foo");
    console.log(
      `All ok with bar ${this.bar} at classWithOneClassParamAndOnePrimitiveParam`,
    );
  }
}

class classWithTwoParamsSettedInTheConstructorDeclaretion {
  constructor(
    private foo: string = "string value",
    private bar: number = 69,
  ) {}

  main() {
    console.log(
      "[PASSED] log from classWithTwoParamsSettedInTheConstructorDeclaretion",
    );

    if (!this) throw new Error("[ERROR]: NO THIS");

    console.log(
      `All ok with foo ${this.foo} and bar ${this.bar} at classWithTwoParamsSettedInTheConstructorDeclaretion`,
    );
  }
}

class classWithTwoParamsSettedInTheConstructorScope {
  constructor(
    private foo: string,
    private bar: number,
  ) {
    this.foo = "string value";
    this.bar = 69;
  }

  main() {
    console.log(
      "[PASSED] log from classWithTwoParamsSettedInTheConstructorScope",
    );

    if (!this) throw new Error("[ERROR]: NO THIS");

    console.log(
      `All ok with foo ${this.foo} and bar ${this.bar} at classWithTwoParamsSettedInTheConstructorScope`,
    );
  }
}

export {
  classWithOneClassParamAndOnePrimitiveParam,
  classWithoutParams,
  classWithTwoClassParams,
  classWithTwoParamsSettedInTheConstructorDeclaretion,
  classWithTwoParamsSettedInTheConstructorScope,
  classWithTwoPrimitiveParams,
};
