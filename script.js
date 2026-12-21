function converterMoeda() {

    // Captura dos valores informados pelo usuário
    const Valor = document.querySelector("#valor").value
    const MoedaDestino = document.querySelector("#moeda-destino").value

    // Definição das cotações fixas
    const Dolar = 5.00
    const Euro = 6.00
    const Libra = 7.25

    // Seleção dos elementos HTML
    const BandeiraMoeda = document.querySelector("#bandeira-moeda")
    const MensagemDeAviso = document.querySelector("#mensagem")
    const ValorConvertido = document.querySelector("#valor-convertido")
    const NomeMoeda = document.querySelector("#nome-moeda")
    const CotacaoMoeda = document.querySelector("#cotacao")


    // Validação do valor informado
    if (Valor === "" || Valor <= 0) {

        MensagemDeAviso.innerHTML = "Digite um valor válido!"
        MensagemDeAviso.style.color = "red"
        MensagemDeAviso.style.fontSize = "20px"

    }

    else {
        // Limpeza da mensagem de aviso
        MensagemDeAviso.innerHTML = ""

        if (MoedaDestino === "usd") {

            // Conversão de Real para Dólar
            const Resultado = Valor / Dolar


            // Formatação monetária
            ValorConvertido.innerHTML = Resultado.toLocaleString("pt-BR", {
                style: "currency",
                currency: "USD"
            })
            // Atualização da bandeira, nome e cotação
            BandeiraMoeda.src = "./assets/us.png"

            NomeMoeda.innerHTML = "Dólar americano"

            CotacaoMoeda.innerHTML = "1 USD = 5,00 BRL"

        }

        else if (MoedaDestino === "eur") {
            // Conversão de Real para Euro
            const ResultadoEuro = Valor / Euro



            // Formatação monetária
            ValorConvertido.innerHTML = ResultadoEuro.toLocaleString("pt-BR", {
                style: "currency",
                currency: "EUR"
            })
            // Atualização da bandeira, nome e cotação
            BandeiraMoeda.src = "./assets/eu.png"

            NomeMoeda.innerHTML = "Euro"

            CotacaoMoeda.innerHTML = "1 EUR = 6,00 BRL"

        }

        else if (MoedaDestino === "gbp") {

            // Conversão de Real para Libra
            const ResultadoLibra = Valor / Libra

            // Formatação monetária
            ValorConvertido.innerHTML = ResultadoLibra.toLocaleString("pt-BR", {
                style: "currency",
                currency: "GBP"
            })

            // Atualização da bandeira, nome e cotação
            BandeiraMoeda.src = "./assets/gb.png"

            NomeMoeda.innerHTML = "Libra esterlina"

            CotacaoMoeda.innerHTML = "1 GBP = 7,25 BRL"

        }

    }

}