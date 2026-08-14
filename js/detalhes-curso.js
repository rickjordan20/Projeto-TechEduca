const conteudoCurso = document.getElementById("conteudoCurso")

const mensagemCarregamento = document.getElementById("mensagemCarregamento")

// LER a URL do navegador
const url = new URLSearchParams(window.location.search)
// PEGA O ID PELA URL ACIMA
const idCurso = Number(url.get("id"));

async function carregarDetalhesCurso(){
    try{
        const resposta = await fetch("../data/cursos.json")

        if(!resposta){
            console.log("Não foi possível carregar os cursos")
            mensagemCarregamento.textContent =  
                "Não foi possível carregar os cursos"
        }

        const cursos = await resposta.json()
        //investigar
        const cursoEncontrado = cursos.find(
            curso => curso.id === idCurso
        )

        if(!cursoEncontrado){
            mensagemCarregamento.textContent = "Curso não encontrado"
        }

        mostrarCurso(cursoEncontrado)

    }catch(error){
        console.error(error)
    }
}

function mostrarCurso(curso){
    mensagemCarregamento.textContent = ""

    conteudoCurso.innerHTML = `
         <h3> ${curso.título} </h3>
            <img src=${curso.img} width="55" heigth="55">
            <p> ${curso.desc} </p>
            <p><strong>CH: <strong> ${curso.ch}  </p>
            <p><strong>Publico Alvo: <strong> ${curso.publico}  </p>
            <p><strong>Conteudo: <strong> ${curso.conteudo}  </p>
            <p><strong>Modalidade: <strong> ${curso.modalidade}  </p>
            <p><strong>Nivel: <strong> ${curso.nivel}  </p>
            </a>
    `
}

