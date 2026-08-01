function openTab(tabId) {
        // Esconde todos os conteúdos
            const contents = document.querySelectorAll('.tab-content');
                contents.forEach(content => {
                        content.classList.remove('active');
                            });

                                // Tira a marcação de ativo de todos os botões
                                    const buttons = document.querySelectorAll('.tab-btn');
                                        buttons.forEach(button => {
                                                button.classList.remove('active');
                                                    });

                                                        // Mostra o conteúdo da aba clicada
                                                            document.getElementById(tabId).classList.add('active');

                                                                // Marca o botão correspondente como ativo
                                                                    const activeButton = Array.from(buttons).find(btn => btn.getAttribute('onclick').includes(tabId));
                                                                        if (activeButton) {
                                                                                activeButton.classList.add('active');
                                                                                    }
                                                                                    }
                                                                                    
}