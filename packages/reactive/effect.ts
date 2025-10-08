export let activeEffect: Function | null = null

export function track(target: object, key: string | symbol) {

}

export function triger(target: object, key: string | symbol) {

}


class ReactiveEffect {
    private _fn: Function
    constructor(fn: Function) {
        this._fn = fn
    }
    run(){
        activeEffect = this._fn
        return this._fn()
    }
}