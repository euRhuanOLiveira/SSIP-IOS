/**
 * ARQUIVO DE MANUTENÇÃO DE DADOS - SEFAZ ILHÉUS
 */

export const FISCAL_CONFIG = {
  ANO_VIGENTE: "2025",
  ORGAO_EMISSOR: "Secretaria Municipal da Fazenda",
  CIDADE: "Ilhéus",
  UF: "BA",
  VALOR_UFM: 1.00 
};

export const SERVICES_DB = [
  // --- GRUPO: ATOS E SERVIÇOS ---
  { id: 'as-01', category: 'atos-servicos', segment: 'PROTOCOLO', description: 'Alteração/Baixa/Inscrição no Cadastro Mobiliário', value: 85.00, unit: 'processo' },
  { id: 'as-02', category: 'atos-servicos', segment: 'PROTOCOLO', description: 'Alteração/Baixa/Inscrição/Transferência no Cadastro Imobiliário', value: 85.00, unit: 'processo' },
  { id: 'as-04', category: 'atos-servicos', segment: 'PROTOCOLO', description: 'Desmembramento e Unificação de Imóvel (por unidade)', value: 85.00, unit: 'unidade' },
  { id: 'as-14', category: 'atos-servicos', segment: 'PROTOCOLO', description: 'Qualquer outra natureza', value: 85.00, unit: 'processo' },
  { id: 'as-20', category: 'atos-servicos', segment: 'CONSULTA/CÓPIA/DESARQUIVAMENTO', description: 'Cópias reprográficas de qualquer natureza (por lauda)', value: 85.00, unit: 'lauda' },
  { id: 'as-26', category: 'atos-servicos', segment: 'CERTIDÃO', description: 'Lançamento, valor venal', value: 85.00, unit: 'unidade' },
  { id: 'as-27', category: 'atos-servicos', segment: 'CERTIDÃO', description: 'Revisão de declaração de avaliação', value: 300.00, unit: 'unidade' },
  { id: 'as-28', category: 'atos-servicos', segment: 'CERTIDÃO', description: 'Habite-se, por unidade imobiliária', value: 49.19, unit: 'unidade' },
  { id: 'as-30', category: 'atos-servicos', segment: 'CERTIDÃO', description: 'Atestado de qualquer natureza', value: 85.00, unit: 'atestado' },
  { id: 'as-31', category: 'atos-servicos', segment: 'INSCRIÇÃO NO CADASTRO DE FORNECEDORES', description: 'Registro de MEI', value: 0.00, unit: 'inscrição' },
  { id: 'as-32', category: 'atos-servicos', segment: 'INSCRIÇÃO NO CADASTRO DE FORNECEDORES', description: 'Registro de ME e EPP', value: 172.47, unit: 'inscrição' },
  { id: 'as-33', category: 'atos-servicos', segment: 'INSCRIÇÃO NO CADASTRO DE FORNECEDORES', description: 'Registro de Outras empresas', value: 1405.17, unit: 'inscrição' },

  // --- GRUPO: EQUIPAMENTO OU ESPAÇO PÚBLICO ---
  { id: 'eq-01', category: 'equipamentos', segment: 'ESPORTES E CULTURA', description: 'Ginásio de Esportes (por evento)', value: 2935.07, unit: 'evento', locations: ['Ginásio de Esportes Herval Soledade'] },
  { id: 'eq-02', category: 'equipamentos', segment: 'ESPORTES E CULTURA', description: 'Estádio Municipal “Mário Pessoa” (campo de futebol, uso por terceiros)', value: 2935.07, unit: 'evento', locations: ['Estádio Municipal “Mário Pessoa”'] },
  { id: 'eq-03', category: 'equipamentos', segment: 'ESPORTES E CULTURA', description: 'Teatro Municipal “Cine-Teatro Ilhéos” (por evento)', value: 2935.07, unit: 'evento', locations: ['Teatro Municipal de Ilhéus'] },
  { id: 'eq-04', category: 'equipamentos', segment: 'ESPORTES E CULTURA', description: 'Teatro Municipal “Cine-Teatro Ilhéos” (uso por escolas particulares e ballet)', value: 1500.00, unit: 'evento', locations: ['Teatro Municipal de Ilhéus'] },
  { id: 'eq-05', category: 'equipamentos', segment: 'ESPORTES E CULTURA', description: 'Concha Acústica (por evento)', value: 2935.07, unit: 'evento', locations: ['Concha Acústica de Ilhéus'] },
  
  { id: 'eq-06', category: 'equipamentos', segment: 'TURISMO E LAZER', description: 'Balneário Tororomba (por evento)', value: 1467.53, unit: 'evento', locations: ['Balneário Tororomba / Olivença'] },
  { id: 'eq-07', category: 'equipamentos', segment: 'TURISMO E LAZER', description: 'Balneário Tororomba (ingresso individual adulto até 59 anos)', value: 7.00, unit: 'ingresso', locations: ['Balneário Tororomba'] },
  { id: 'eq-08', category: 'equipamentos', segment: 'TURISMO E LAZER', description: 'Balneário Tororomba (ingresso individual criança)', value: 3.50, unit: 'ingresso', locations: ['Balneário Tororomba'] },

  { id: 'eq-09', category: 'equipamentos', segment: 'INFRAESTRUTURA', description: 'Utilização/locação de usina asfáltica (por hora/máquina)', value: 1467.53, unit: 'hora/máquina', locations: ['Usina Asfáltica'] },
  { id: 'eq-10', category: 'equipamentos', segment: 'INFRAESTRUTURA', description: 'Praça para treinamento de autoescola (por mês)', value: 440.26, unit: 'mês', locations: ['Município de Ilhéus'] },

  { id: 'eq-11', category: 'equipamentos', segment: 'AMBULANTES', description: 'Ambulante sem ponto fixo', value: 80.00, unit: 'mês', locations: ['Centro; Cidade Nova; Jardim Atlântico; Pontal; São Francisco; São Sebastião'] },
  { id: 'eq-12', category: 'equipamentos', segment: 'AMBULANTES', description: 'Ambulante sem ponto fixo', value: 50.00, unit: 'mês', locations: ['Hernani Sá; Conquista; Boa Vista; Iguape; Jardim Savóia; Malhado; Nelson Costa; Teresópolis'] },
  { id: 'eq-13', category: 'equipamentos', segment: 'AMBULANTES', description: 'Ambulante sem ponto fixo', value: 30.00, unit: 'mês', locations: ['NSV; Ilhéus II; Esperança; Basílio; Barra do Itaípe; Banco da Vitória; São Domingos; Salobrinho; Olivença; São Miguel; Tapera; Vilela; Vila Cachoeira; Vila Nazaré'] },

  { id: 'eq-14', category: 'equipamentos', segment: 'BANCAS E BARRACAS', description: 'Banca ou barraca desmontável em área sem cobertura (m²)', value: 60.00, unit: 'm²/mês', locations: ['Central de Abastecimento do Malhado e entorno'] },
  { id: 'eq-15', category: 'equipamentos', segment: 'BANCAS E BARRACAS', description: 'Banca ou barraca desmontável em área sem cobertura (m²)', value: 40.00, unit: 'm²/mês', locations: ['Central de Abastecimento da URBIS e entorno'] },
  { id: 'eq-16', category: 'equipamentos', segment: 'BANCAS E BARRACAS', description: 'Banca ou barraca desmontável em área sem cobertura (m²)', value: 70.00, unit: 'm²/mês', locations: ['Shopping Popular e entorno'] },
  { id: 'eq-17', category: 'equipamentos', segment: 'BANCAS E BARRACAS', description: 'Banca ou barraca desmontável em área sem cobertura (m²)', value: 70.00, unit: 'm²/mês', locations: ['Mercado de Artesanato'] },
  { id: 'eq-18', category: 'equipamentos', segment: 'BANCAS E BARRACAS', description: 'Banca ou barraca desmontável junto a ruas e passeios (m²)', value: 80.00, unit: 'm²/mês', locations: ['Centro; Cidade Nova; Jardim Atlântico; Pontal; São Francisco; São Sebastião'] },
  { id: 'eq-19', category: 'equipamentos', segment: 'BANCAS E BARRACAS', description: 'Banca ou barraca desmontável junto a ruas e passeios (m²)', value: 60.00, unit: 'm²/mês', locations: ['Hernani Sá; Conquista; Boa Vista; Iguape; Jardim Savóia; Malhado; Nelson Costa; Teresópolis'] },
  { id: 'eq-20', category: 'equipamentos', segment: 'BANCAS E BARRACAS', description: 'Banca ou barraca desmontável junto a ruas e passeios (m²)', value: 50.00, unit: 'm²/mês', locations: ['NSV; Ilhéus II; Esperança; Basílio; Barra do Itaípe; Banco da Vitória; São Domingos; Salobrinho; Olivença; São Miguel; Tapera; Vilela; Vila Cachoeira; Vila Nazaré'] },
  { id: 'eq-21', category: 'equipamentos', segment: 'BANCAS E BARRACAS', description: 'Banca ou barraca desmontável junto a ruas e passeios (m²)', value: 90.00, unit: 'm²/mês', locations: ['Avenida Soares Lopes'] },

  // --- GRUPO: OBITUÁRIO ---
  { id: 'ob-01', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Taxa de Licença para construção', value: 220.13, unit: 'licença' },
  { id: 'ob-02', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Inumação em cova, jazigo e mausoléu - Adulto', value: 278.83, unit: 'unidade' },
  { id: 'ob-03', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Inumação em cova, jazigo e mausoléu – Criança (08-13 anos)', value: 190.78, unit: 'unidade' },
  { id: 'ob-04', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Inumação em cova, jazigo e mausoléu – Criança até 07 anos', value: 0.00, unit: 'unidade' },
  { id: 'ob-05', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Inumação/exumação cova rasa - (Indigente)', value: 0.00, unit: 'unidade' },
  { id: 'ob-06', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Inumação em ossuário', value: 100.00, unit: 'unidade' },
  { id: 'ob-07', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Exumação/inclusive de ossada', value: 145.75, unit: 'unidade' },
  { id: 'ob-08', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Transferência de restos mortais', value: 101.26, unit: 'unidade' },
  { id: 'ob-09', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Aforamento sepultura (Cemitério N. S. Vitória) - 1ª solicitação', value: 570.87, unit: 'unidade' },
  { id: 'ob-10', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Aforamento sepultura (Cemitério da Barreira) - 1ª solicitação', value: 440.26, unit: 'unidade' },
  { id: 'ob-11', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Aforamento sepultura (Cemitério do Basílio)', value: 366.88, unit: 'unidade' },
  { id: 'ob-12', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Aforamento sepultura (demais cemitérios) - 1ª solicitação', value: 220.13, unit: 'unidade' },
  { id: 'ob-13', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Foro anual sepultura (Cemitério N. S. Vitória)', value: 146.75, unit: 'ano' },
  { id: 'ob-14', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Foro anual sepultura (Cemitério da Barreira)', value: 132.08, unit: 'ano' },
  { id: 'ob-15', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Foro anual sepultura (Cemitério do Basílio)', value: 117.40, unit: 'ano' },
  { id: 'ob-16', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Foro anual sepultura (demais cemitérios)', value: 73.38, unit: 'ano' },
  { id: 'ob-17', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Transferência de titularidade', value: 704.42, unit: 'unidade' },
  { id: 'ob-18', category: 'obituario', segment: 'ATOS E SERVIÇOS FUNERÁRIOS', description: 'Outros serviços não relacionados', value: 220.13, unit: 'unidade' },

  // --- GRUPO: MEIO AMBIENTE ---
  { id: 'ma-01', category: 'meio-ambiente', segment: 'SOLICITAÇÕES/PROCESSOS', description: 'Autorização Ambiental', value: 500.00, unit: 'autorização' },
  { id: 'ma-02', category: 'meio-ambiente', segment: 'SOLICITAÇÕES/PROCESSOS', description: 'Autorização som do tipo “Paredão”*', value: 1200.00, unit: 'evento' },
  { id: 'ma-03', category: 'meio-ambiente', segment: 'SOLICITAÇÕES/PROCESSOS', description: 'Autorização uso de som - Evento Familiar/Beneficente**', value: 0.00, unit: 'evento' },
  { id: 'ma-04', category: 'meio-ambiente', segment: 'SOLICITAÇÕES/PROCESSOS', description: 'Supressão indivíduos arbóreo nativo – área particular***', value: 300.00, unit: 'árvore' }
];
