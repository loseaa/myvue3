export let activeEffect: ReactiveEffect | null = null
import { Dep } from './dep.js'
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
        deps = new Dep().subscribers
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

export class ReactiveEffect {
    private _fn: Function
    private scheduler?:Function|undefined
    constructor(fn: Function,scheduler?:Function) {
        this._fn = fn
        this.scheduler=scheduler
    }
    run() {
        activeEffect = this
        console.log(activeEffect);
        
        let res= this._fn()
        this.scheduler?.()
        return res
    }
}

export function effect(fn: Function) {
    const _effect = new ReactiveEffect(fn)
    _effect.run()
}
