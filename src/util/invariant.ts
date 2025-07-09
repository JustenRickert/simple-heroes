// deno-lint-ignore no-explicit-any
export function invariant(value: any, ...msg: any[]): asserts value {
  if (!value) {
    console.error(...msg);
    throw new Error("ASSERTION_ERROR");
  }
}
