import { isObject } from '@myvue3/shares'
import { reactive } from './reactive.js'
import { hasChanged } from '@myvue3/shares/src/utils.js'
import { track, triger } from './effect.js'

class refImpl {
    rawValue: any
    constructor(public v: any) {
        if (isObject(v)) {
            this.rawValue = reactive(v)
        } else {
            this.rawValue = v
        }
    }
    get value() {
        track(this, 'value')
        return this.rawValue
    }
    set value(newValue: any) {
        if (!hasChanged(this.rawValue, newValue)) return
        if (isObject(newValue)) {
            this.rawValue = reactive(newValue)
        } else {
            this.rawValue = newValue
        }

        triger(this, 'value')
    }
}

export function ref(v: any) {
    return new refImpl(v)
}
