# Programação de Funcionalidades

Implementação da aplicação descritas por meio dos requisitos codificados. 


### Tela Cadastro (RF-01)

Exemplo da tela de cadastro:

<img width="1891" height="950" alt="image" src="https://github.com/user-attachments/assets/b630fc90-55f9-492f-afce-caafb7c7dc19" /> 

#### Requisito atendido

RF-01 O sistema deve permitir que o usuário realize seu cadastro como cliente ou profissional.


#### Artefatos da funcionalidade

- cadastro.html
- css/auth.css
- js/app.js

#### Instruções de acesso

Abra um navegador de Internet e informe a seguinte URL: http://127.0.0.1:5500/cadastro.html

Ao clicar em “Cadastre-se” no canto superior direito da tela, terá acesso a página de cadastro.


#### Responsável

Renato

<hr>

### Tela perfil profissional e editar perfil (RF-02 e RF-03)

Tela perfil de profissional:

<img width="1891" height="942" alt="image" src="https://github.com/user-attachments/assets/af23c26a-2d1c-4d59-a4e3-6fac4c414f01" />

#### Requisito atendido

RF-02 O sistema deve permitir que o profissional cadastre os serviços que oferece.

RF-03 O sistema deve permitir que o profissional cadastre suas habilidades e experiências.

#### Artefatos da funcionalidade

- profissional-perfil.html
- css/dashboard.css
- js/app.js

#### Instruções de acesso

1.	Abra um navegador de Internet e informe a seguinte URL: http://127.0.0.1:5500/profissional-perfil.html
2. Acesse "Editar perfil" no menu lateral.
3. Preencha seu nome profissional e sua especialidade.
4. Informe o preço inicial que deseja cobrar pelo serviço.
5. Escreva sobre você, apresentando seu trabalho e sua experiência.
6. Cadastre suas habilidades, destacando o que você sabe fazer.
7. Informe seu endereço de atendimento, preenchendo rua, número, complemento, bairro, cidade e estado.
8. Salve as alterações para atualizar seu perfil na plataforma.

Responsável

Lucas


<hr>


### Filtro de pesquisa (RF-04)

<img width="1894" height="950" alt="image" src="https://github.com/user-attachments/assets/b128fe6e-f2a3-4b49-a994-fb5e696c35b1" />

#### Requisito atendido

RF-04 O sistema deve permitir que o cliente pesquise profissionais por tipo de serviço.

#### Artefatos da funcionalidade

- servicos.html
- css/global.css
- js/app.js

#### Instruções de acesso

1.	Abra um navegador de Internet e informe a seguinte URL: http://127.0.0.1:5500/servicos.html
2.	Ao clicar em "encontre serviços" no canto superior direito da tela, terá acesso a pagina de todos os profissionais e ao filtro de pesquisa.
3.	Digite o nome do profissional ou serviço que deseja ser obtido.
4.	Veja os resultados da sua pesquisa na tela.

Responsável

Luis Felipe

<hr>

### Tela visualização perfil do profissional (RF-05, RF-06 e RF-07)

<img width="1891" height="925" alt="image" src="https://github.com/user-attachments/assets/755cc0a0-a61d-45cb-9aab-d06a9ea6cf26" />

#### Requisito atendido

RF-05 O sistema deve permitir que o cliente visualize o perfil do profissional.

RF-06 O sistema deve permitir que o cliente consulte as avaliações de um profissional.

RF-07 O sistema deve permitir que o cliente entre em contato com um profissional.


#### Artefatos da funcionalidade

- perfil.html
- css/global.css
- js/app.s

#### Instruções de acesso

1.	Abra um navegador de Internet e informe a seguinte URL: http://127.0.0.1:5500/perfil.html?p=mariana
2.	Ao clicar na opção "encontre serviços" realize uma breve pesquisa conforme o serviço que deseja ser contratado ou profissional e ira aparecer os perfis dos profissionais.
3.	Ao localizar o perfil do profissional é possível enviar solicitações e avaliar o serviço prestado.

Responsável

Luis Gustavo

<hr>

### Tela de solicitações (RF-8)

Exemplo envio de solicitação

<img width="1897" height="953" alt="image" src="https://github.com/user-attachments/assets/9b623949-c69d-4beb-ba40-c210333ebf06" />

#### Requisito atendido

RF-08 O sistema deve permitir que o cliente envie uma solicitação de serviço para um profissional.

#### Artefatos da funcionalidade

- servicos.html
- solicitar.html
- css/global.css

#### Instruções de acesso

1.	Abra um navegador de Internet e informe a seguinte URL: http://127.0.0.1:5500/solicitar.html?p=bruno
2.	Na tela de pesquisa após localizar o profissional desejado, é possível visualizar seu perfil e realizar uma solicitação.
3.	Informar uma breve descrição, data, horário e um valor orçando o serviço que deseja ser contratado.
4.	Após o preenchimento dessas informações e necessário informar a forma de pagamento.
5.	Para concluir a solicitação basta selecionar a opção "enviar solicitação"

Responsável

Ana

<hr>

### Solicitações recebidas (RF-09 e RF-10)

<img width="1899" height="944" alt="image" src="https://github.com/user-attachments/assets/ed25baa1-a161-4584-a36a-f8e56853a290" />

#### Requisito atendido

RF-09 O sistema deve permitir que o profissional visualize as solicitações de serviço recebidas.

RF-10 O sistema deve permitir que o profissional aceite uma solicitação de serviço. 

#### Artefatos da funcionalidade

- Profissional-solicitacoes.htmll
- js/app.jss
- css/dasboard.css

#### Instruções de acesso

1.	Abra um navegador de Internet e informe a seguinte URL: http://127.0.0.1:5500/profissional-solicitacoes.html
2. Acesse a Área profissional: entre na sua conta e vá até o painel profissional.
3. Clique em "Solicitações recebidas": no menu localizado à esquerda da tela.
4. Localize a solicitação: procure o serviço que deseja aceitar. Neste exemplo, é Treino personalizado.
5. Confira as informações: leia a descrição do serviço, a data e o horário desejados pelo cliente, o orçamento e a forma de pagamento.
6. Clique em "Aceitar": depois de conferir todas as informações e decidir realizar o serviço, clique no botão preto Aceitar.
7. Pronto\! Sua solicitação será aceita pela plataforma.
8. Se não desejar realizar o serviço, basta clicar em Recusar.

Responsável

Luísa







