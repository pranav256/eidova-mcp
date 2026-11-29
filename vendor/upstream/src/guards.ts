/** Narrows a value to `string`. */
export function isString<TValue>(value: TValue | string): value is string {
  return typeof value === "string";
}

/** Narrows a value to `number`. Values that are `NaN` still pass, as with `typeof`. */
export function isNumber<TValue>(value: TValue | number): value is number {
  return typeof value === "number";
}

/**
 * Narrows a value to a non-null object, arrays included.
 *
 * This is `typeof value === "object" && value !== null`. The old check also
 * passed `null`, which nearly every caller then had to exclude by hand, so the
 * null case is excluded here once.
 */
export function isObjectLike<TValue>(value: TValue): value is TValue & object {
  return typeof value === "object" && value !== null;
}

/** Narrows a value to a non-null object that is not an array. */
export function isRecordLike<TValue>(value: TValue): value is TValue & object {
  return isObjectLike(value) && !Array.isArray(value);
}

/**
 * Any value JSON can represent. The named value type for genuinely open
 * dictionaries, where `unknown` would erase what the keys map onto.
 */
export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

/** A JSON object: string keys onto `JsonValue`. */
export type JsonObject = { [key: string]: JsonValue };
