export function isArray(value: any): value is Array<any> {
    return Array.isArray(value)
}

export function isObject(value: any): value is Object {
    return typeof value === 'object' && value !== null
}

export function hasChanged(oldValue: any, newValue: any): boolean {
    return !Object.is(oldValue, newValue)
}