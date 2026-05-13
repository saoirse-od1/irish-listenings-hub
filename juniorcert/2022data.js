

const quizData = [


    { title:'Ceist 1',
      
      question:'Cén bhliain ina bhfuil Áine ar scoil?',
      type: 'radio',
  
      maxPoints:3,
      answers: [
        { answer: 'An chéad bhliain', points: 0 },
        { answer: 'An dara bliain',points: 0 },
        { answer: 'An tríú bliain', points: 3 },
      ],
      hiddenAnswers:[
        
       
    ],
    },
    {
      question:'Luaigh spórt amháin a imríonn Áine?',
      type: 'text',
  
     
     
      maxPoints:3,
      answers: [
        { answer: 'camógaíocht', points: 3 },
        { answer: 'sacar', points: 3 },
        { answer: 'imríonn Áine sacar', points: 3 },
        { answer: 'imríonn Áine camógaíocht', points: 3 },
        { answer: 'imríonn sí camógaíocht', points: 3 },
        { answer: 'imríonn sí sacar', points: 3 },

        


      ],
      hiddenAnswers:[
        { answer: 'imríonn Áine sacar', points: 3 },
        { answer: 'imríonn Áine camógaíocht', points: 3 },
        { answer: 'imríonn sí camógaíocht', points: 3 },
        { answer: 'imríonn sí sacar', points: 3 },
      ],
    },
    {
      question:'(c) Cén scór a fuair Áine sa chluiche camógaíochta anuraidh?' ,
      type: 'text',
      maxPoints:6,
      answers: [
        { answer: 'dhá chúl agus cúig chúilín', points: 6 },
        { answer: '2-5', points: 6 },

        { answer: '2 chúl agus 5 chúilín', points: 6},
        { answer: 'dhá chúl agus 5 chúilín', points: 6 },
        { answer: '2 chúl agus cúig chúilín', points: 6 },

        { answer: 'dhá chúl cúig chúilín', points: 6 },
        { answer: '2 chúl 5 chúilín', points: 6},
        { answer: 'dhá chúl 5 chúilín', points: 6 },
        { answer: '2 chúl cúig chúilín', points: 6 },

        { answer: 'dhá chúl, cúig chúilín', points: 6 },
        { answer: '2 chúl, 5 chúilín', points: 6},
        { answer: 'dhá chúl, 5 chúilín', points: 6 },
        { answer: '2 chúl, cúig chúilín', points: 6 },

        { answer: 'dhá chúl,cúig chúilín', points: 6 },
        { answer: '2 chúl,5 chúilín', points: 6},
        { answer: 'dhá chúl,5 chúilín', points: 6 },
        { answer: '2 chúl,cúig chúilín', points: 6 },

        { answer: '2 5', points: 6 },
        { answer: 'dhá chúl', points: 3 },
        { answer: '2 chúl', points: 3 },
        { answer: '5 chúl', points: 3 },
        { answer: 'cúig chúilín', points: 3 },


      ],
      hiddenAnswers:[
        { answer: '2 chúl agus 5 chúilín', points: 6},
        { answer: 'dhá chúl agus 5 chúilín', points: 6 },
        { answer: '2 chúl agus cúig chúilín', points: 6 },

        { answer: 'dhá chúl cúig chúilín', points: 6 },
        { answer: '2 chúl 5 chúilín', points: 6},
        { answer: 'dhá chúl 5 chúilín', points: 6 },
        { answer: '2 chúl cúig chúilín', points: 6 },

        { answer: 'dhá chúl, cúig chúilín', points: 6 },
        { answer: '2 chúl, 5 chúilín', points: 6},
        { answer: 'dhá chúl, 5 chúilín', points: 6 },
        { answer: '2 chúl, cúig chúilín', points: 6 },

        { answer: 'dhá chúl,cúig chúilín', points: 6 },
        { answer: '2 chúl,5 chúilín', points: 6},
        { answer: 'dhá chúl,5 chúilín', points: 6 },
        { answer: '2 chúl,cúig chúilín', points: 6 },
       
        { answer: '2 5', points: 6 },
        { answer: 'dhá chúl', points: 3 },
        { answer: '2 chúl', points: 3 },
        { answer: '5 chúl', points: 3 },
        { answer: 'cúig chúilín', points: 3 },
      ],
    },
    {
      question:'Cad a tharla d’Áine roimh dheireadh an chluiche?',
      type: 'text',
  
      maxPoints:3,
  
  
     answers: [
        { answer:'Ghortaigh sí a cos', points: 3 },
        { answer:'Bhris sí a cos ', points: 3 },
        { answer:'Baineadh den pháirc í', points: 3 },
        { answer:'Ghortaigh Áine a cos', points: 3 },
        { answer:'Bhris Áine a cos ', points: 3 },
        { answer:'Baineadh den pháirc í', points: 3 }
  
  ],
  hiddenAnswers:[
    { answer:'Ghortaigh Áine a cos', points: 3 },
    { answer:'Bhris Áine a cos ', points: 3 },
    { answer:'Baineadh den pháirc í', points: 3 }
    
  ],
  },
  {
  title:'Ceist 2',
  question: 'Cá háit a bhfuil Áras an Cheoil?',
  type: 'text',
  
  maxPoints:3,
  
  answers: [
  { answer: 'Leitir Ceanainn', points: 3 },
  { answer: 'Contae Dhún na nGall', points: 3 },
  { answer: 'Leitir Ceanainn Contae Dhún na nGall', points: 3 },
  { answer: 'Dhún na nGall', points: 3 },
  { answer: 'Leitir Ceanainn Dhún na nGall', points: 3 },
  { answer: ' i nDún na nGall', points: 3 },

    ],
    hiddenAnswers:[
        { answer: 'Leitir Ceanainn Contae Dhún na nGall', points: 3 },
        { answer: 'Dhún na nGall', points: 3 },
        { answer: 'Leitir Ceanainn Dhún na nGall', points: 3 },
        { answer: ' i nDún na nGall', points: 3 },
      
        
      ],
  
  },

    {
  question: 'Cad a bheidh ar siúl idir 6.30 – 8.00 p.m. ag Altan agus ag ceoltóirí an bhaile?',
  type: 'radio',
  
  maxPoints:3,
  
  
  answers: [
  { answer: 'Ranganna ceoil', points: 0 },
  { answer: 'Físeán ceoil', points: 0 },
  { answer: 'Seisiú ceoil', points: 3 },

  ],
  },
  {

  
    question:'Ainmnigh dhá uirlis cheoil atá luaite.',
    type: 'text',

    babyq:'1',
   
    maxPoints:3,
    answers: [
      { answer: 'Bodhrán', points: 3 },
      { answer: 'fidil', points: 3 },
      { answer: 'giotár', points: 3 },
      


    ],
    hiddenAnswers:[
     
    ],
  
},
  {
  question: '2.',
  type: 'text',
  
  maxPoints:3,
  
  
  answers: [
    { answer: 'Bodhrán', points: 3 },
    { answer: 'fidil', points: 3 },
    { answer: 'giotár', points: 3 },
  
  ],
  },
  
  
  {
  question: 'Cén mhéad a chosnóidh cúig rang ceoil?',
  type: 'text',
  maxPoints:3,
  
  answers: [
  { answer: 'Céad euro ', points: 3},
  { answer: '€100', points: 3 },
  { answer: '100 euro', points: 3 },

  { answer: 'Chósnóidh sé 100 euro', points: 3 },
  { answer: 'Chósnóidh cúig rang ceoil 100 euro', points: 3 },
  { answer: 'Chósnóidh rang ceoil 100 euro', points: 2 },
  { answer: 'Cósnóidh sé 100 euro', points: 3 },
  { answer: 'Cósnóidh cúig rang ceoil 100 euro', points: 3 },
  { answer: 'Cósnóidh rang ceoil 100 euro', points: 2 },

  { answer: 'Chósnóidh sé €100', points: 3 },
  { answer: 'Chósnóidh cúig rang ceoil €100', points: 3 },
  { answer: 'Chósnóidh rang ceoil €100', points: 2 },
  { answer: 'Cósnóidh sé €100', points: 3 },
  { answer: 'Cósnóidh cúig rang ceoil €100', points: 3 },
  { answer: 'Cósnóidh rang ceoil €100', points: 2 },

  { answer: 'Chósnóidh sé Céad euro', points: 3 },
  { answer: 'Chósnóidh cúig rang ceoil Céad euro', points: 3 },
  { answer: 'Chósnóidh rang ceoil Céad euro', points: 2 },
  { answer: 'Cósnóidh sé Céad euro', points: 3 },
  { answer: 'Cósnóidh cúig rang ceoil Céad euro', points: 3 },
  { answer: 'Cósnóidh rang ceoil Céad euro', points: 2 },

  { answer: 'Céad', points: 2},
  { answer: '100', points: 2 }
  ],
  hiddenAnswers:[
    { answer: '100 euro', points: 3 },

    { answer: 'Chósnóidh sé 100 euro', points: 3 },
    { answer: 'Chósnóidh cúig rang ceoil 100 euro', points: 3 },
    { answer: 'Chósnóidh rang ceoil 100 euro', points: 2 },
    { answer: 'Cósnóidh sé 100 euro', points: 3 },
    { answer: 'Cósnóidh cúig rang ceoil 100 euro', points: 3 },
    { answer: 'Cósnóidh rang ceoil 100 euro', points: 2 },
  
    { answer: 'Chósnóidh sé €100', points: 3 },
    { answer: 'Chósnóidh cúig rang ceoil €100', points: 3 },
    { answer: 'Chósnóidh rang ceoil €100', points: 2 },
    { answer: 'Cósnóidh sé €100', points: 3 },
    { answer: 'Cósnóidh cúig rang ceoil €100', points: 3 },
    { answer: 'Cósnóidh rang ceoil €100', points: 2 },
  
    { answer: 'Chósnóidh sé Céad euro', points: 3 },
    { answer: 'Chósnóidh cúig rang ceoil Céad euro', points: 3 },
    { answer: 'Chósnóidh rang ceoil Céad euro', points: 2 },
    { answer: 'Cósnóidh sé Céad euro', points: 3 },
    { answer: 'Cósnóidh cúig rang ceoil Céad euro', points: 3 },
    { answer: 'Cósnóidh rang ceoil Céad euro', points: 2 },
  
    { answer: 'Céad', points: 2},
    { answer: '100', points: 2 }
  ],
  },
  {
  title:'Ceist 3',
  question: 'Cé mhéad airgid atá á lorg ag Ruairí?',
  type: 'radio',
  maxPoints:3,
  
  
  answers: [
  { answer: "€8", points: 0},
  { answer: "€18", points: 0 },
  { answer: "€80", points: 3 },
  { answer: "€88", points: 0 },

  ],
  },
  
  {
  
  question: 'Cén fáth a bhfuil airgead á lorg ag Ruairí?',
  type: 'text',
  
  maxPoints:3,
  answers: [
  { answer: 'Chun cluiche ríomhaire a cheannach', points: 3 },
  { answer: 'do chluiche ríomhaire', points: 3 },
  { answer: 'Fifa 2022', points: 3 },
  { answer: 'Chun fifa a cheannach', points: 3 },
  { answer: 'Chun fifa 2022 a cheannach', points: 3 },
  { answer: 'Fifa', points: 3 },



  
  ],
  hiddenAnswers:[
    { answer: 'Chun fifa a cheannach', points: 3 },
    { answer: 'Chun fifa 2022 a cheannach', points: 3 },
    { answer: 'Fifa', points: 3 },
  

  ],
  },
  {
  question:'Luaigh dhá ábhar a bhfuair Ruairí teip iontu.',
  babyq:'1.',
  type: 'text',
  
  maxPoints:3,
  answers: [
  { answer: 'Béarla', points: 3 },
  { answer: 'Eolaíocht', points: 3 },
  { answer: 'Mata', points: 3 },

  { answer: 'Theip Ruairí Béarla', points: 3 },
  { answer: 'Theip Ruairí Eolaíocht', points: 3 },
  { answer: 'Theip Ruairí Mata', points: 3 },


  ],
  hiddenAnswers:[

    { answer: 'Theip Ruairí Béarla', points: 3 },
    { answer: 'Theip Ruairí Eolaíocht', points: 3 },
    { answer: 'Theip Ruairí Mata', points: 3 },

  
  
  ],
  },
  {
  question: '2.',
  type: 'text',
  
  maxPoints:3,
  answers: [
  { answer: 'Béarla', points: 3 },
  { answer: 'Eolaíocht', points: 3 },
  { answer: 'Mata', points: 3},

  { answer: 'Theip Ruairí Béarla', points: 3 },
  { answer: 'Theip Ruairí Eolaíocht', points: 3 },
  { answer: 'Theip Ruairí Mata', points: 3 },

  ],
  hiddenAnswers:[

    { answer: 'Theip Ruairí Béarla', points: 3 },
    { answer: 'Theip Ruairí Eolaíocht', points: 3 },
    { answer: 'Theip Ruairí Mata', points: 3 },
  ],
  },
  {
  question: 'Scríobh síos rud amháin a dhéanfaidh Ruairí má thugann a Mham seans eile dó.',
  type: 'text',
  maxPoints:3,
  answers: [
  { answer: 'Déanfaidh sé staidéar gach oíche ', points: 3 },
  { answer: 'Glanfaidh sé a sheomra ', points: 3 },
  { answer: 'Nífidh sé na gréithe gach lá', points: 3 },
  { answer: 'obair bhaile', points: 3 },
  { answer: 'Déanfaidh sé obair bhaile', points: 3 },
  { answer: 'Déanfaidh sé staidéar', points: 3 },
  { answer: 'Déanfaidh Ruairí a obair bhaile', points: 3 },
  { answer: 'Déanfaidh Ruairí a staidéar', points: 3 },
  { answer: 'staidéar', points: 3 },


  ],
  hiddenAnswers:[
    { answer: 'Déanfaidh sé obair bhaile', points: 3 },
    { answer: 'Déanfaidh sé staidéar', points: 3 },
    { answer: 'Déanfaidh Ruairí a obair bhaile', points: 3 },
    { answer: 'Déanfaidh Ruairí a staidéar', points: 3 },
    { answer: 'staidéar', points: 3 },
  
  ],
  },
  
  
  
  ]  
  