import { reactive,effect,ref } from "@myvue3/reactive";
const obj = ref("sadwdasddasd");
// effect(() => {
//     document.getElementById("app")!.innerText = obj.value.name + "---" + obj.value.age;
//     console.log("effect run");
// });

effect(() => {
    document.getElementById("app")!.innerText = obj.value+obj.value.name;
    console.log("effect run");
}  );
setTimeout(() => {
    obj.value = {
        name: "lisi",
    };
}, 1000);
