export let activeEffect: ReactiveEffect | null = null
import { reactiveMap } from './reactive.js'
import { isArray } from '@myvue3/shares'

export function track(target: object, key: string | symbol) {
    if (!activeEffect) return
    let depsMap = reactiveMap.get(target)
    if (!depsMap) {
        depsMap = new Map<string | symbol, Set<Function>>()
        reactiveMap.set(target, depsMap)
    }
    let deps = depsMap.get(key)
    if (!deps) {
        deps = new Set<ReactiveEffect>()
        depsMap.set(key, deps)
    }
    deps.add(activeEffect)

}

function trigereffects(effects: Set<ReactiveEffect>) {
    let arreffects=isArray(effects)?effects:[...effects]
    arreffects.forEach((effect) => {
        trigereffect(effect)
    })
}

function trigereffect(effect: ReactiveEffect) {
    effect.run()
}

export function triger(target: object, key: string | symbol) {
    
    
    const depsMap = reactiveMap.get(target)
    if (!depsMap) return
    const deps = depsMap.get(key)
    if (!deps) return
    trigereffects(deps)

}

class ReactiveEffect {
    private _fn: Function
    constructor(fn: Function) {
        this._fn = fn
    }
    run() {
        activeEffect = this
        return this._fn()
    }
}

export function effect(fn: Function) {
    const _effect = new ReactiveEffect(fn)
    _effect.run()
}
