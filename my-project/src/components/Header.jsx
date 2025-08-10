export function Header(){
    return(
        <div className="flex w-screen fixed h-16 bg-neutral-100">
            <div className="flex w-full justify-evenly text-sm ">
                <div>logo</div>
                <button className="hover:text-blue-500 text-gray-700 font-bold">Inicio</button>
                <button className="hover:text-blue-500 text-gray-700 font-bold">Estabelecimentos</button>
                <button className="hover:text-blue-500 text-gray-700 font-bold">Meus Agendamentos</button>
                <button className="hover:text-blue-500 text-gray-700 font-bold">Cadastrar Estabelecimento</button>
                <button className="hover:text-blue-500 text-gray-700 font-bold">Gerenciar Estabelecimento</button>
            </div>
        </div>
    )
}