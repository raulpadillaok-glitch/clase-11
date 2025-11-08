import React from "react";
import { Entity } from "aframe-react";
import type { HelloNameProps } from "../interfaces/HelloNamePropsInterface";

const HelloName: React.FC<HelloNameProps> = ({name}) => {
    return (
        <Entity
          text = {{
            value: 'imagenes porporcionadas para el uso de react son de formato 360 para que se pueda utilizar las libresiaras corespondiantes para le parendizaje de las librerias y su uso frecuentes'+name,
            align: 'center',
            width: 6,
            color: 'orange'
          }}
          position={{x:0, y:2, z:-3}}
        />
    )
}

export default HelloName;