const Carta = ({nombre, rol = "no asignado" , estado }) => {
    return (
        <div className="bg-white p-4 rounded-md shadow-md">
            <h3 className="text-lg font-bold">{nombre}</h3>
            <p className="text-gray-700">estado {estado ? "activo" : "inactivo"} </p>
            <p className="text-gray-700">rol: {rol} </p>

        </div>
    );
}
export default Carta;