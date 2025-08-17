export class Container {
  private static instancesMap = new Map<any, any>();

  static registerClass(targetFromDecorator: any) {
    Reflect.defineMetadata(
      targetFromDecorator.prototype,
      targetFromDecorator,
      Container,
    );
  }

  static getClass(key: any) {
    return Reflect.getMetadata(key, this);
  }

  static registerInstance(key: any, value: any) {
    this.instancesMap.set(key, value);
  }

  static getInstance(key: any) {
    return this.instancesMap.get(key);
  }

  static getAllClasses() {
    const keys = Reflect.getMetadataKeys(Container);

    return keys.map((key) => this.getClass(key));
  }
}

export class DI {
  static new(target: any): any {
    const instantiableClass = DI.getInstantiableClass(target);
    const params = DI.getParams(instantiableClass);

    if (!params) {
      return Reflect.construct(instantiableClass, []);
    }

    const instantiatedParams = params.map(DI.instantiateAndDIParam);

    return Reflect.construct(instantiableClass, instantiatedParams);
  }

  private static instantiateAndDIParam(rawParam: any) {
    const param = DI.getInstantiableClass(rawParam);

    console.log(Object.hasOwn(rawParam, "prototype"));

    const hasParams = DI.getParams(param);

    if (hasParams) {
      return DI.new(param);
    }

    return Reflect.construct(param, []);
  }

  private static getInstantiableClass(target: any) {
    return Container.getClass(target.prototype);
  }

  private static getParams(target: any): Array<any> {
    return Reflect.getMetadata("design:paramtypes", target);
  }
}
