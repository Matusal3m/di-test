import "reflect-metadata";
import { Bar, Foo } from "./param-classes.ts";
import { Inject } from "./decorators.ts";

function logChecker(value: any, label: string, className: string) {
  if (value) {
    console.log(`\n[PASSED] ${label}:${value} at ${className}`);
    return;
  }
  console.log(`\n[ERROR DETECTED] ${label}:${value} at ${className}`);
}

@Inject()
class classWithoutParams {
  main() {
    logChecker(true, "log", "classWithoutParams");
  }
}

@Inject()
class classWithTwoClassParams {
  constructor(
    private foo1: Foo,
    private bar1: Bar,
  ) {}

  main() {
    logChecker(this, "this", "classWithTwoClassParams");
    logChecker(this.foo1, "foo1", "classWithTwoClassParams");
    logChecker(this.foo1.bar, "foo1.bar", "classWithTwoClassParams");
    logChecker(this.bar1, "bar1", "classWithTwoClassParams");
  }
}

@Inject()
class classWithTwoPrimitiveParams {
  constructor(
    private foo: string,
    private bar: number,
  ) {}

  main() {
    logChecker(this, "this", "classWithTwoPrimitiveParams");
    logChecker(this.foo, "foo", "classWithTwoPrimitiveParams");
    logChecker(this.bar, "bar", "classWithTwoPrimitiveParams");
  }
}

@Inject()
class classWithOneClassParamAndOnePrimitiveParam {
  constructor(
    private foo: Foo,
    private bar: string,
  ) {}

  main() {
    logChecker(this, "this", "classWithOneClassParamAndOnePrimitiveParam");
    logChecker(this.foo, "foo", "classWithOneClassParamAndOnePrimitiveParam");
    logChecker(
      this.foo.bar,
      "foo.bar",
      "classWithOneClassParamAndOnePrimitiveParam",
    );
    logChecker(this.bar, "bar", "classWithOneClassParamAndOnePrimitiveParam");
  }
}

@Inject()
class classWithTwoParamsSettedInTheConstructorDeclaretion {
  constructor(
    private foo: string = "string value",
    private bar: number = 69,
  ) {}

  main() {
    logChecker(
      this,
      "this",
      "classWithTwoParamsSettedInTheConstructorDeclaretion",
    );
    logChecker(
      this.foo,
      "foo",
      "classWithTwoParamsSettedInTheConstructorDeclaretion",
    );
    logChecker(
      this.bar,
      "bar",
      "classWithTwoParamsSettedInTheConstructorDeclaretion",
    );
  }
}

@Inject()
class classWithTwoParamsSettedInTheConstructorScope {
  constructor(
    private foo: string,
    private bar: number,
  ) {
    this.foo = "string value";
    this.bar = 69;
  }

  main() {
    logChecker(this, "this", "classWithTwoParamsSettedInTheConstructorScope");
    logChecker(
      this.foo,
      "foo",
      "classWithTwoParamsSettedInTheConstructorScope",
    );
    logChecker(
      this.bar,
      "bar",
      "classWithTwoParamsSettedInTheConstructorScope",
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
