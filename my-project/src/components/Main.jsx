import { Card } from "antd"

export function Main(){
    return(
        <div className="flex flex-wrap flex-col justify-center items-center text-center w-screen h-42 pt-24 gap-2 ">
            <span className="text-4xl font-bold">Categorias de Serviços</span>
            <span className="text-sm">Escolha o tipo de serviço que você procura</span>
            <div className="grid grid-cols-5 mt-12 gap-12 justify-center items-center text-center">
                <div>Barbearia</div>
                <div>Salão de Beleza</div>
                <div>Estética</div>
                <div>Nail Design</div>
                <div>Spa</div>
            </div>

            <div className="py-12 text-center">
                <h3 className="font-bold text-3xl">Estabelecimentos em Destaque</h3>
                <span className="text-sm">Os mais bem avaliados pelos nossos usuários</span>
                <div className="grid grid-cols-3 gap-12">
                    <Card
                        hoverable
                        style={{ width: 240 }}
                        cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
                    />

                    <Card
                        hoverable
                        style={{ width: 240 }}
                        cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
                    />

                    <Card
                        hoverable
                        style={{ width: 240 }}
                        cover={<img alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}
                    />
                </div>
                <div className="w-full text-left"><button className="bg-transparent text-blue-600 border-2 border-blue-600 p-4 mt-8 rounded-md">Ver Todos os Estabelecimentos</button></div>
            </div>

            <div>
                <h3 className="font-bold text-3xl">Como Funciona</h3>
                <span className="text-sm">Agendar nunca foi tão fácil</span>
                <div className="grid grid-cols-3">
                    <div>
                        1. Encontre o Estabelecimento
Busque por salões, barbearias e centros de estética próximos a você
                    </div>
                    <div>
2. Escolha Data e Horário
Selecione o serviço desejado e escolha o melhor horário disponível
                    </div>
                    <div>
3. Confirme seu Agendamento
Receba a confirmação e lembre-se do seu compromisso
                    </div>
                </div>
            </div>

            <div className="flex w-screen h-56 flex-col justify-center items-center bg-blue-600 text-white">
                <h3 className="font-bold text-3xl">Pronto para agendar seu próximo serviço?</h3>
                <span className="text-sm">Junte-se a milhares de pessoas que já descobriram a facilidade de agendar online</span>
                <div className="flex flex-row gap-2">
                    <button className="bg-white text-blue-500 font-bold rounded-md p-4">Buscar Estabelecimentos</button>
                    <button className="bg-blue-700 text-white font-bold rounded-md p-4">Criar Conta Grátis</button>
                </div>
            </div>
        </div>
    )
}