console.log("hello")
let nomEquipement = "Swicth Cisco 2960";
let nombrePorts = 24;
let estActif = true;
let adresseIP = "192.168.4.254";
let debit = 1000.5;

console.log("Nom :",nomEquipement)
console.log("nombre de ports:",nombrePorts)
console.log("actif :",estActif)
console.log("adresse IP:",adresseIP)
console.log("debit:" + debit + "Mbps")

let motDePasse = "Cyber2024!"
let longeur = motDePasse.length

console.log("mot de passe : ", motDePasse)
console.log("longeur : ", longeur + " caractère")

if (longeur < 6){
    console.log("sécurité faible")
    console.log("recommandation : utilisez au moins 6 caractère")
} else if (longeur < 10){
    console.log("sécurité moyenne")
    console.log("recommandation : utilisez au moins 10 caractère")
} else{
    console.log("sécurité forte")
}

let débit = 1001
let vitesse = débit

console.log("débit : ", débit)
console.log("vitesse : ", vitesse + " Mbps" )

if(vitesse === 0){
    console.log("ERROR aucune connexion")
}else{
        if(vitesse < 10){
            console.log("connexion lente")
            console.log("vérifier les câbles")

        } else if (vitesse < 100){
            console.log("connexion correct")
            console.log("débit standart")

        } else if(vitesse < 1000){
            console.log("conexion rapide")
            console.log("bon débit")

        }else if (vitesse >= 1000){
        console.log("connexion trés rapide")
    }
}


let décompte = 10

for (let i = 0; décompte > 0; i++){
    console.log("décompte : ", décompte)
    décompte --
}

let ports = [20, 80, 443, 3306, 8080];
console.log(ports[2])

for (let i = 0; i < ports.length; i++){
    console.log("port n°" + ports[i])
}





let serveur = ["8.8.8.8", "1.1.1.1", "208.67.222.222", "192.168.1.1", "10.0.0.1"];


for (let i = 0; i < serveur.length; i++){
    console.log("ping vers " + serveur[i])
    console.log("temps de réponse : " + i*15 + "ms")
    totalServeur ++ 
}

console.log("Total : " + totalServeur ++)
   