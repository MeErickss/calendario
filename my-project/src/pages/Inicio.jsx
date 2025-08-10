import { Header } from "../components/Header"
import { Article } from "../components/Article"
import { Main } from "../components/Main"
import { Footer } from "../components/Footer"


export function Inicio(){
    return(
        <div className="w-screen h-screen overflow-y-auto">
            <Header/>
            <Article/>
            <Main/>
            <Footer/>
        </div>
    )
}