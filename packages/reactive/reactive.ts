import { isObject } from '@myvue3/shares'
import baseHandler from './baseHandler.js'
export const reactiveMap = new WeakMap<object, any>()
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function reactive(obj: any) {
    if(isObject(obj)===false){
        return console.warn("reactive 只能接受对象类型")
    }
    return createReactive(obj, baseHandler, reactiveMap)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function createReactive(
    obj: object,
    baseHandler: ProxyHandler<any>,
    proxymap: WeakMap<object, any>
): any {
    // 如果就已经是响应式对象了，就直接返回
    if(proxymap.has(obj)){
        return proxymap.get(obj)
    }
    // 如果没有就新建一个
    const proxy = new Proxy(obj, baseHandler)
    //并加入缓存
    proxymap.set(obj, new Map())
    
    return proxy
}
