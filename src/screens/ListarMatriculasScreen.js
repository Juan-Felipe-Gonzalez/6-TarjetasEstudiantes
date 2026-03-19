import {SafeAreaView} from 'react-native-safe-area-context'
import {View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity, StatusBar } from  'react-native'

import { estudiantesIniciales } from '../data/estudiantesData'
import EstudianteCard from '../components/EstudianteCard'
import { useEffect, useState } from 'react'

const ListarMatriculasScreen = ({navigation, route}) => {

    const [estudiantes, setEstudiantes] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [cargando, setCargando] = useState(true);
    const [filtro, SetFiltro] = useState('todos');

    
    useEffect(() => {
        setCargando(true);

        const timer = setTimeout(() => {
            setEstudiantes(estudiantesIniciales)
            setCargando(false)
        }, 1500);

        return () => clearTimeout(timer);
    }, [])

    useEffect(() => {
        // Nuevo estudiante
        if(route.params?.nuevoEstudiante) {
            // setEstudiantes(...estudiantes, route.params.nuevoEstudiante);
            setEstudiantes(prev => [route.params.nuevoEstudiante, ...prev]);
        }

        // Se renderiza cada que hay un nuevoEstudiante
    }, [route.params.nuevoEstudiante])

    return (
        <SafeAreaView>
            <StatusBar>
                <View>
                    
                </View>
                <View>
                    <Text>Matrícula de estudiantes</Text>
                </View>
                <TouchableOpacity onPress={() => Navigator.navigate('NuevaMatricula')}>
                    <Text>Agregar student</Text>
                </TouchableOpacity>
            </StatusBar>
        </SafeAreaView>
    )
}

export default ListarMatriculasScreen