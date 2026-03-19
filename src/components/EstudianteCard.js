import React from 'react'
import {View, Text, TouchableOpacity, StyleSheet} from  'react-native'

const EstudianteCard = ({estudiante, onPress}) => {
    const esActivo = estudiante.estado === "activo";
    return(
        <TouchableOpacity 
            style={{styles.card}}
            onPress={onPress}
            // también tenemos onLongPress
        >
            <View>
                <Text>{estudiante.nombre}</Text>
                <Text>{estudiante.curso}</Text>
                <Text>{estudiante.fecha}</Text>
            </View>
            <View>
                <Text>{esActivo ? 'Activo' : 'Inactivo'}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        flexDirection: 'row', 
        // margin horizontal: nos activa el scroll del componente
        marginHorizontal: 16, //px
        marginVertical: 6
    }, 
    name: {
        fontSize: 15,
        color: 'red',
        marginBottom: 2,
        fontWeigth: '700'
    }
})

export default EstudianteCard