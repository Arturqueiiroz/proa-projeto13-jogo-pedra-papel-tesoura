// Selecionando os elementos do DOM
const container = document.querySelector(".container"),
      userResult = document.querySelector(".user_result img"),
      cpuResult = document.querySelector(".cpu_result img"),
      resultText = document.querySelector(".result"),
      optionImages = document.querySelectorAll(".option_image");

// Faz um loop por cada opção de imagem clicável
optionImages.forEach((image, index) => {
    image.addEventListener("click", (e) => {
        
        // Adiciona a classe 'active' à opção clicada
        image.classList.add("active");

        // Remove a classe 'active' das outras opções não clicadas
        optionImages.forEach((image2, index2) => {
            if (index !== index2) {
                image2.classList.remove("active");
            }
        });

        // Configuração inicial enquanto ocorre a animação
        userResult.src = cpuResult.src = "images/rock.png";
        resultText.textContent = "Aguarde...";

        // Adiciona a classe 'start' para iniciar a animação
        container.classList.add("start");

        // Define um atraso (timeout) para calcular o resultado depois da animação
        setTimeout(() => {
            // Remove a classe 'start' após 2.5 segundos para parar a animação
            container.classList.remove("start");

            // Pega o caminho (src) da imagem clicada pelo usuário e aplica no resultado
            let imageSrc = e.target.querySelector("img").src;
            userResult.src = imageSrc;

            // Gera um número aleatório entre 0 e 2 (0 = Pedra, 1 = Papel, 2 = Tesoura)
            let randomNumber = Math.floor(Math.random() * 3);
            
            // Array com os caminhos das imagens da CPU
            let cpuImages = ["images/rock.png", "images/paper.png", "images/scissors.png"];
            
            // Define a imagem da CPU de acordo com o número aleatório gerado
            cpuResult.src = cpuImages[randomNumber];

            // Define os valores para letras (R = Rock/Pedra, P = Paper/Papel, S = Scissors/Tesoura)
            let cpuValue = ["R", "P", "S"][randomNumber];
            let userValue = ["R", "P", "S"][index];

            // Cria um objeto com todos os resultados possíveis
            let outcomes = {
                RR: "Empate",
                RP: "CPU",
                RS: "Você",
                PP: "Empate",
                PR: "Você",
                PS: "CPU",
                SS: "Empate",
                SR: "CPU",
                SP: "Você",
            };

            // Procura o valor no objeto baseado nas escolhas unidas (ex: "RP" -> Você jogou R, CPU jogou P)
            let outComeValue = outcomes[userValue + cpuValue];

            // Exibe a mensagem final
            resultText.textContent = userValue === cpuValue ? "Empate!" : `${outComeValue} Ganhou!`;

        }, 2500); // 2.5 segundos de animação
    });
});