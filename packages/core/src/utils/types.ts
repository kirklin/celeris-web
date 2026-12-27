export type AnyFn = (...args: any[]) => any;

export type Recordable<T = any> = Record<string, T>;

export type DeepPartial<T> = {
  [P in keyof T]?: DeepPartial<T[P]>;
};
