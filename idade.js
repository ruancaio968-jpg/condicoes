/*var vel = 70
console.log(`A velocidade do seu carro é ${vel} km/h`)
if(vel > 60) {// é uma condição simples 
    console.log(`Você ultrapassou a velocidade permitida, MULTADO`)
}
console.log(`Dirija sempre usando sinto de segurança `)
*/

let idades = [11 , 15, 18, 20, 25]
for (let i = 0; i < idades.length; i++){
    if (idades[i] < 18){
        console.log(`A idade ${idades[i]} é menor de idade`)
    }else if (idades[i] >= 18 && idades[i] < 60){
        console.log(`A idade ${idades[i]} é adulta`)
    }else{
        console.log(`A idade ${idades[i]} é idosa`)
    }
}