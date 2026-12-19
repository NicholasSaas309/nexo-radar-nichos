/* Nexo · Cidades por estado para prospecção. Inclui capital + cidades do interior/regiões com público
 * (não só as mais famosas). "porte" (2–5) = tamanho de mercado aproximado por população/economia
 * (base: ranking populacional IBGE). Serve para ordenar onde há mais volume de negócios locais. */
window.NEXO_UF_LABEL = {
  AC: 'Acre', AL: 'Alagoas', AP: 'Amapá', AM: 'Amazonas', BA: 'Bahia', CE: 'Ceará', DF: 'Distrito Federal',
  ES: 'Espírito Santo', GO: 'Goiás', MA: 'Maranhão', MT: 'Mato Grosso', MS: 'Mato Grosso do Sul',
  MG: 'Minas Gerais', PA: 'Pará', PB: 'Paraíba', PR: 'Paraná', PE: 'Pernambuco', PI: 'Piauí',
  RJ: 'Rio de Janeiro', RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul', RO: 'Rondônia', RR: 'Roraima',
  SC: 'Santa Catarina', SP: 'São Paulo', SE: 'Sergipe', TO: 'Tocantins'
};
window.NEXO_CITIES = {
  AC: [['Rio Branco', 5], ['Cruzeiro do Sul', 3], ['Sena Madureira', 2], ['Tarauacá', 2]],
  AL: [['Maceió', 5], ['Arapiraca', 4], ['Palmeira dos Índios', 3], ['Rio Largo', 3], ['União dos Palmares', 2]],
  AP: [['Macapá', 5], ['Santana', 3], ['Laranjal do Jari', 2], ['Oiapoque', 2]],
  AM: [['Manaus', 5], ['Parintins', 3], ['Itacoatiara', 3], ['Manacapuru', 3], ['Coari', 2]],
  BA: [['Salvador', 5], ['Feira de Santana', 4], ['Vitória da Conquista', 4], ['Camaçari', 3], ['Itabuna', 3], ['Juazeiro', 3], ['Lauro de Freitas', 3], ['Ilhéus', 3], ['Barreiras', 3], ['Porto Seguro', 3]],
  CE: [['Fortaleza', 5], ['Caucaia', 4], ['Juazeiro do Norte', 4], ['Maracanaú', 3], ['Sobral', 3], ['Crato', 3], ['Itapipoca', 2]],
  DF: [['Brasília (Plano Piloto)', 5], ['Taguatinga', 4], ['Ceilândia', 4], ['Águas Claras', 4], ['Gama', 3], ['Sobradinho', 3]],
  ES: [['Vitória', 5], ['Vila Velha', 4], ['Serra', 4], ['Cariacica', 4], ['Cachoeiro de Itapemirim', 3], ['Linhares', 3], ['Colatina', 3], ['Guarapari', 3]],
  GO: [['Goiânia', 5], ['Aparecida de Goiânia', 4], ['Anápolis', 4], ['Rio Verde', 3], ['Luziânia', 3], ['Águas Lindas de Goiás', 3], ['Valparaíso de Goiás', 3], ['Catalão', 3], ['Itumbiara', 3]],
  MA: [['São Luís', 5], ['Imperatriz', 4], ['São José de Ribamar', 3], ['Timon', 3], ['Caxias', 3], ['Codó', 3], ['Açailândia', 2]],
  MT: [['Cuiabá', 5], ['Várzea Grande', 4], ['Rondonópolis', 4], ['Sinop', 3], ['Tangará da Serra', 3], ['Cáceres', 3], ['Sorriso', 3]],
  MS: [['Campo Grande', 5], ['Dourados', 4], ['Três Lagoas', 3], ['Corumbá', 3], ['Ponta Porã', 3], ['Naviraí', 2]],
  MG: [['Belo Horizonte', 5], ['Uberlândia', 4], ['Contagem', 4], ['Juiz de Fora', 4], ['Betim', 4], ['Montes Claros', 4], ['Uberaba', 3], ['Ribeirão das Neves', 3], ['Governador Valadares', 3], ['Ipatinga', 3], ['Sete Lagoas', 3], ['Divinópolis', 3], ['Poços de Caldas', 3], ['Pouso Alegre', 3]],
  PA: [['Belém', 5], ['Ananindeua', 4], ['Santarém', 4], ['Marabá', 3], ['Castanhal', 3], ['Parauapebas', 3], ['Abaetetuba', 3], ['Altamira', 2]],
  PB: [['João Pessoa', 5], ['Campina Grande', 4], ['Santa Rita', 3], ['Patos', 3], ['Bayeux', 3], ['Sousa', 2]],
  PR: [['Curitiba', 5], ['Londrina', 4], ['Maringá', 4], ['Ponta Grossa', 4], ['Cascavel', 4], ['São José dos Pinhais', 3], ['Foz do Iguaçu', 3], ['Colombo', 3], ['Guarapuava', 3], ['Paranaguá', 3], ['Toledo', 3], ['Apucarana', 3]],
  PE: [['Recife', 5], ['Jaboatão dos Guararapes', 4], ['Olinda', 4], ['Caruaru', 4], ['Petrolina', 3], ['Paulista', 3], ['Cabo de Santo Agostinho', 3], ['Garanhuns', 3], ['Vitória de Santo Antão', 3]],
  PI: [['Teresina', 5], ['Parnaíba', 4], ['Picos', 3], ['Floriano', 3], ['Piripiri', 2]],
  RJ: [['Rio de Janeiro', 5], ['São Gonçalo', 4], ['Duque de Caxias', 4], ['Nova Iguaçu', 4], ['Niterói', 4], ['Campos dos Goytacazes', 4], ['Belford Roxo', 3], ['São João de Meriti', 3], ['Petrópolis', 3], ['Volta Redonda', 3], ['Macaé', 3], ['Cabo Frio', 3], ['Nova Friburgo', 3], ['Angra dos Reis', 3]],
  RN: [['Natal', 5], ['Mossoró', 4], ['Parnamirim', 4], ['São Gonçalo do Amarante', 3], ['Ceará-Mirim', 2]],
  RS: [['Porto Alegre', 5], ['Caxias do Sul', 4], ['Canoas', 4], ['Pelotas', 4], ['Santa Maria', 4], ['Gravataí', 3], ['Novo Hamburgo', 3], ['Viamão', 3], ['São Leopoldo', 3], ['Passo Fundo', 3], ['Rio Grande', 3], ['Bento Gonçalves', 3], ['Santa Cruz do Sul', 3]],
  RO: [['Porto Velho', 5], ['Ji-Paraná', 4], ['Ariquemes', 3], ['Vilhena', 3], ['Cacoal', 3], ['Rolim de Moura', 2]],
  RR: [['Boa Vista', 5], ['Rorainópolis', 2], ['Caracaraí', 2]],
  SC: [['Florianópolis', 5], ['Joinville', 4], ['Blumenau', 4], ['Itajaí', 4], ['Chapecó', 4], ['Criciúma', 4], ['São José', 3], ['Balneário Camboriú', 4], ['Jaraguá do Sul', 3], ['Lages', 3], ['Brusque', 3], ['Palhoça', 3]],
  SP: [['São Paulo', 5], ['Guarulhos', 4], ['Campinas', 4], ['São Bernardo do Campo', 4], ['Santo André', 4], ['Osasco', 4], ['Ribeirão Preto', 4], ['Sorocaba', 4], ['São José dos Campos', 4], ['Santos', 4], ['São José do Rio Preto', 4], ['Piracicaba', 3], ['Jundiaí', 3], ['Bauru', 3], ['Franca', 3], ['Mogi das Cruzes', 3], ['Taubaté', 3], ['Limeira', 3], ['Presidente Prudente', 3], ['Americana', 3], ['Marília', 3], ['Araraquara', 3]],
  SE: [['Aracaju', 5], ['Nossa Senhora do Socorro', 3], ['Lagarto', 3], ['Itabaiana', 3], ['São Cristóvão', 2]],
  TO: [['Palmas', 5], ['Araguaína', 4], ['Gurupi', 3], ['Porto Nacional', 3], ['Paraíso do Tocantins', 2]]
};
