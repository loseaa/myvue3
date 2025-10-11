export function computed(getter: () => any) {
    return new computedRefImpl(getter)
}

import { Dep } from './dep.js'
import { activeEffect, ReactiveEffect } from './effect.js'

class computedRefImpl {
    dirty = true
    _v_isRef = true
    _value!: any
    dep:Dep=new Dep()
    _effect: ReactiveEffect
    constructor(getter: () => any) {
        this._effect=new ReactiveEffect(getter,()=>{
            if(!this.dirty){
        
                this.dirty=true
                this.triggerComputedValue()
            }
        })
    }
    get value() {
        if (this.dirty) {
            // 这里两行的代码顺序不能变
            // 要先收集当前的activeEffect  然后再this.effect.run()
            // this.effect.run() 会修改activeEffect
            this.trackComputedValue()
            this._value = this._effect.run()
            //    end
            this.dirty = false
        }
        return this._value
    }
    // set value(newValue: any) {

    // }
    trackComputedValue(){
        if(activeEffect){
            this.dep.depend(activeEffect)
            
        }
    }
    triggerComputedValue(){
        if(this.dep){
            this.dep.notify()
        }
    }
}
