import { reactive, effect, ref ,computed} from '@myvue3/reactive'

const obj = ref({
    name: 'zhangsan',
    age: 18,
})
// effect(() => {
//     document.getElementById("app")!.innerText = obj.value.name + "---" + obj.value.age;
//     console.log("effect run");
// });

let full= computed(() => {
    return obj.value.name + '---' + obj.value.age
})
 


effect(() => {
    document.getElementById('app')!.innerText =full.value
})
setTimeout(() => {
    obj.value.name = 'lisi'
}, 1000)
