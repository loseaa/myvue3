import type { ReactiveEffect } from "./effect.js"

export class Dep{
    subscribers: Set<ReactiveEffect>
    constructor(){
        this.subscribers=new Set()
    }
    depend(effect:ReactiveEffect){
        if(effect){
            this.subscribers.add(effect)
        }
    }
    notify(){
        this.subscribers.forEach(effect=>{
            effect.run()
        })
    }
}