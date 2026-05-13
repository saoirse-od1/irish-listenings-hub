

const quizData = [


  { title:'Ceist 1',
    
    question: 'Cá bhfuil Seán ina chónaí?',
    type: 'text',

    maxPoints:3,
    answers: [
      { answer: 'Corcaigh', points: 3 },
      { answer: 'cathair chorcaí ',points: 3 },
      { answer: ' lasmuigh de chathair Chorcaí ', points: 3 },
      { answer: 'faoin tuath', points: 3 },
    ],
    hiddenAnswers:[
      
     
  ],
  },
  {
    question: 'Scríobh síos dhá phointe eolais faoi dheirfiúr Sheáin',
    type: 'text',

    babyq:'1',
   
    maxPoints:3,
    answers: [
      { answer: 'Cáit is ainm d', points: 3 },
      { answer: 'Cáit is ainm di', points: 3 },
      { answer: 'tá sí fiche bliain d’aois', points: 3 },
      { answer: 'tá sí fiche bliain daois', points: 3 },
      { answer: 'tá sí fiche bliain d aois', points: 3 },
      { answer: 'fiche bliain d aois', points: 2 },
      { answer: "fiche bliain d'aois", points: 2 },
      { answer: "fiche bliain d'aois", points: 2 },
      { answer: 'is imreoir haca í', points: 3 },
      { answer: 'imreoir haca', points: 2 },
      { answer: 'imríonn sí le foireann na hÉireann.', points: 3 },
    ],
    hiddenAnswers:[
      { answer: 'Cáit is ainm d', points: 3 },
      { answer: 'tá sí fiche bliain daois', points: 3 },
      { answer: 'tá sí fiche bliain d aois', points: 3 },
      { answer: 'imreoir haca', points: 2 },
      { answer: 'fiche bliain d aois', points: 2 },
      { answer: "fiche bliain d'aois", points: 2 },
      { answer: "fiche bliain d'aois", points: 2 },
     
    ],
  },
  {
    question: '2.',
    type: 'text',
    maxPoints:3,
    answers: [
      { answer: 'Cáit is ainm d', points: 3 },
      { answer: 'Cáit is ainm di', points: 3 },
      { answer: 'tá sí fiche bliain d’aois', points: 3 },
      { answer: 'tá sí fiche bliain daois', points: 3 },
      { answer: 'tá sí fiche bliain d aois', points: 3 },
      { answer: 'fiche bliain d aois', points: 2 },
      { answer: "fiche bliain d'aois", points: 2 },
      { answer: "fiche bliain d'aois", points: 2 },
      { answer: 'is imreoir haca í', points: 3 },
      { answer: 'imreoir haca', points: 2 },
      { answer: 'imríonn sí le foireann na hÉireann.', points: 3 },
    ],
    hiddenAnswers:[
      { answer: 'Cáit is ainm d', points: 3 },
      { answer: 'tá sí fiche bliain daois', points: 3 },
      { answer: 'tá sí fiche bliain d aois', points: 3 },
      { answer: 'imreoir haca', points: 2 },
      { answer: 'fiche bliain d aois', points: 2 },
      { answer: "fiche bliain d'aois", points: 2 },
      { answer: "fiche bliain d'aois", points: 2 },
     
    ],
  },
  {
    question: 'Cén spórt a bhfuil suim mhór ag Seán ann?',
    type: 'text',

    maxPoints:3,


   answers: [
      { answer:'Snámh', points: 3 },

],
},
{
question: 'Cad é an dáta deireanach le haghaidh na n-iarratas? 2 mharc',
type: 'radio',

maxPoints:3,

answers: [
{ answer: 'Dul chuig an linn snámha ar a sé a chlog ar maidin', points: 0 },
{ answer: 'Haca a imirt le foireann na hÉireann sna Cluichí Oilimpeacha', points: 0 },
{ answer: 'Snámharsonnah Éireannsna Cluichí Oilimpeacha', points: 3},
  ],
hiddenAnswers:[
  'Dul chuig an linn snámha ar a sé a chlog ar maidin',
  'Haca a imirt le foireann na hÉireann sna Cluichí Oilimpeacha'
      
     
  ],


},
  {
title: 'Cesit 2',
question: 'Cén aois í Róise Bean Uí Néill inniu? 3 mharc',
type: 'text',

maxPoints:3,


answers: [
{ answer: 'Céad bliain d’aois', points: 3 },
{ answer: '100', points: 3 },
],
},
{
question: 'Cé a sheol an litir speisialta chuig Róise Bean Uí Néill ?',
type: 'radio',

maxPoints:3,


answers: [
{ answer: 'A cuid páistí', points: 0 },
{ answer: 'A cuid garpháistí', points: 0 },
{ answer: 'Uachtarán na hÉireann', points: 3 },
],
},
{
question: 'Cá háit a bhfuil Róise Bean Uí Néill ina cónaí?',
type: 'radio',

maxPoints:3,


answers: [
{ answer: 'Lena páistí i Meiriceá', points:0 },
{ answer: 'Lena garpháistí san Astráil', points:0 },
{ answer: 'Ar Árainn Mhór, i gCo. Dhún na nGall', points:3 },

],
},


{
question: 'Cé mhéad garpháiste atá ag Róise?',
type: 'text',
maxPoints:3,

answers: [
{ answer: 'Ceathrar', points: 0 },
{ answer: 'deichniúr', points: 3 },
{ answer: 'Céad', points: 0 },
],
},
{
question: 'Cad a bheidh ar siúl i halla an phobail anocht.',
type: 'text',
maxPoints:3,


answers: [
{ answer: "Cóisir", points: 3 },
],
},

{
title: 'Ceist 3',
question: 'Cad air a raibh Síle ag féachaint ar an teilifís?',
type: 'radio',

maxPoints:3,
answers: [
{ answer: 'Ar scannán', points: 0 },
{ answer: 'Ar réamhaisnéis na haimsire', points: 3 },
{ answer: 'Ar Thír na nÓg', points: 0 },

],
},
{
question:'Tabhair pointe amháin eolais faoin aimsir anocht.',
type: 'text',

maxPoints:3,
answers: [
{ answer: 'Níl cuma rómhaith ar chúrsaí ', points: 3 },
{ answer: 'sa tuaisceart agus san iarthar a bheidh an aimsir is measa', points: 3 },
{ answer: 'beidh gaoth láidir ann', points: 3 },
{ answer: 'beidh báisteach throm ann', points: 3 },

],
},
{
question: 'Cá rachaidh Síle agus a cairde anocht?',
type: 'text',

maxPoints:3,
answers: [
{ answer: 'Ag rince', points: 2 },
{ answer: 'Tír na nÓg', points: 2 },
{ answer: 'Amach lena cairde', points: 2 },
{ answer: 'amach', points: 2 },
],
},
{
question: 'Tabhair dhá phointe eolais faoi Thír na nÓg.',
type: 'text',
babyq:"1",
maxPoints:3,
answers: [
{ answer: 'Bíonn craic ann', points: 3 },
{ answer: 'bíonn an t-atmaisféar go maith', points: 3 },
{ answer: 'bíonn rince ann', points: 3 },

],
},
{
  question: '2.',
  type: 'text',
  babyq:"1",
  maxPoints:3,
  answers: [
  { answer: 'Bíonn craic ann', points: 3 },
  { answer: 'bíonn an t-atmaisféar go maith', points: 3 },
  { answer: 'bíonn rince ann', points: 3 },
  
  ],
  },


]  
