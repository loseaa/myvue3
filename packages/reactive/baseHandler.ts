import { track, triger } from "./effect.js"

function createGet() {
    return (target: any, key: string) => {
        // 收集依赖
        track(target, key)
        return Reflect.get(target, key)
    }
}

function createSet() {
    return (target: any, key: string, value: any) => {
        // 触发更新
        triger(target, key)
        return Reflect.set(target, key, value)
    }
}
const get = createGet()
const set = createSet()

export default {
    get,
    set,
}
