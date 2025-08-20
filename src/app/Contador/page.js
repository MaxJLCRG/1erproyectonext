"use client"

import Button from "../components/Button";
import Input from "../components/Input";
import Title from "../components/Title";
import { useEffect, useState } from "react";

export default function Contador(){

    //Nos permite guardar y modificar variables con el setVarible
    const [cuenta, setCuenta] = useState(0);
    const [nombre, setNombre] = useState("");
    let [efecto, setEfecto] = useState(false)

    //Nos permite realizar una acción cada vez que algo en la pagina cambia
    useEffect(() => {
        //Codigo
        if (cuenta % 5 == 0){
            console.log("Soy multiplo de 5")
        }
    }, [cuenta])

    useEffect(() => {
        if (cuenta == 20){
            setCuenta(0)
        } else if (cuenta == -20){
            setCuenta(0)
        }
    }, [cuenta])

    function verCheck(event){
        setEfecto(event.target.checked)
        console.log(efecto)
    }


    function sumaResta(){
        efecto === false ? incrementar() : decrementar()
    }

    function incrementar(){
        setCuenta(cuenta + 1)
    }

    function decrementar(){
        setCuenta(cuenta - 1)
    }

    function verNombre(event){
        setNombre(event.target.value)
    }

    return(
        <>
            <Title title="Pagina del contador"></Title>
            <h2>Contador: {cuenta}</h2>
            {cuenta == 0 && <h2>Estamos en el valor 0</h2>}
            {cuenta == 15  && <h2>Estas a 5 clicks de reiniciar el contador</h2>}
            {cuenta == -15  && <h2>Estas a 5 clicks de reiniciar el contador</h2>}
            
            <Button text="Incrementar/Decrementar" onClick={sumaResta}></Button>
            <Input type="checkbox" onChange={verCheck}></Input>

            <Input onChange={verNombre}></Input>

            <h2>Hola: {nombre}</h2>
        </>
    )
}

/*
<Button onClick={incrementar} text="Incrementar"></Button>
<Button onClick={decrementar} text="Decrementar"></Button>
<Button onClick={ver} text="Ver estado de cuenta"></Button>
*/