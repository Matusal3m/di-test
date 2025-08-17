import "reflect-metadata";
import { DI } from "./core";

export function Injectable() {
  return (_: any) => {};
}

export function Inject() {
  return (target: any) => {
    const instance = DI.new(target);
    instance.main();
  };
}
