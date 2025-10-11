import { isObject } from '@myvue3/shares'
import { reactive } from './reactive.js'
import { hasChanged } from '@myvue3/shares/src/utils.js'
import { activeEffect, track, triger } from './effect.js'
import { Dep } from './dep.js'

class refImpl {
    rawValue: any
    _v_isRef = true
    dep: Dep = new Dep()
    constructor(public v: any) {
        if (isObject(v)) {
            this.rawValue = reactive(v)
        } else {
            this.rawValue = v
        }
    }
    get value() {
        this.trackRefValue()
        return this.rawValue
    }
    set value(newValue: any) {
        if (!hasChanged(this.rawValue, newValue)) return
        if (isObject(newValue)) {
            this.rawValue = reactive(newValue)
        } else {
            this.rawValue = newValue
        }

        this.triggerRefValue()
    }

    trackRefValue() {
        if (activeEffect) this.dep.depend(activeEffect)
    }
    triggerRefValue() {
        this.dep.notify()
    }
}

export function ref(v: any) {
    if (v && v._v_isRef) {
        return v
    }
    return new refImpl(v)
}

export function isRef(ref: any) {
    return !!(ref && ref._v_isRef)
}
