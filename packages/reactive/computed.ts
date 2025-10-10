export function computed(getter: () => any) {
    return new computedRefImpl(getter)
}

class computedRefImpl {
    dirty = true
    _value!: any
    constructor(private getter: () => any) {}
    get value() {
        if (this.dirty) {
            this._value = this.getter()
            this.dirty = false
        }
        return this._value
    }
    set value(newValue: any) {
        console.warn('computed is readonly')
    }
}