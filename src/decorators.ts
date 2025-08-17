import "reflect-metadata";
import { Container, DI } from "./core";

export function Injectable() {
  return (target: any) => {
    Container.registerClass(target);
  };
}

export function Inject() {
  return (target: any) => {
    Container.registerClass(target);
    console.log({
      params: Reflect.getMetadata("design:paramkeys", target),
    });
  };
}
