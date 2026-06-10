import Carta from './components/carta.jsx';
const App = () => {
    return (
        <div className="flex flex-col items-center justify-center bg-gray-100 min-h-screen p-8">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">Ejercicio de Props</h1>
            <h2 className="text-xl text-gray-700 mb-8">Perfiles de usuario</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                <Carta nombre="Juan Pérez" rol="Usuario" estado={false} />
                <Carta nombre="María Gómez" rol="Admin" estado={true}/>
                <Carta nombre="Pedro López" rol="Super Admin" estado={true}/>
                <Carta nombre="Ana López" estado={true}/>
            </div>
        </div>
    );
}

export default App;