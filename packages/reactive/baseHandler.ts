import { track, triger } from './effect.js'
import { reactive } from './reactive.js'

function createGet() {
    return (target: any, key: string) => {
        // 收集依赖
        track(target, key)
        console.log(target);
        return Reflect.get(target, key)
    }
}

function createSet() {
    return (target: any, key: string, value: any) => {
        // 触发更新
        let res = Reflect.set(target, key, value)
        triger(target, key)
        return res
    }
}
const get = createGet()
const set = createSet()

export default {
    get,
    set,
}
