/* ==========================================================================
   KNOW NEW NOW — Content & Knowledge Data
   Centralized data makes it easy to add new quizzes, facts, articles, and playlists.
   ========================================================================== */

window.KNN_DATA = {
  dailyDose: [
    {
      type: 'Fact',
      icon: '💡',
      text: 'The Moon experiences "moonquakes" caused by tidal stresses from Earth’s gravity.',
      answer: null
    },
    {
      type: 'Riddle',
      icon: '🧩',
      text: 'What has keys but can’t open locks?',
      answer: 'A Piano!'
    },
    {
      type: 'Did You Know?',
      icon: '🌍',
      text: 'Octopuses have three hearts, nine brains, and blue copper-based blood.',
      answer: null
    },
    {
      type: 'Tech Trivia',
      icon: '💻',
      text: 'The first computer "bug" was an actual moth found inside the Harvard Mark II computer in 1947.',
      answer: null
    },
    {
      type: 'Riddle',
      icon: '🧩',
      text: 'The more you take away from me, the bigger I get. What am I?',
      answer: 'A hole!'
    },
    {
      type: 'Science',
      icon: '⚡',
      text: 'A single bolt of lightning contains enough energy to toast about 100,000 slices of bread.',
      answer: null
    }
  ],

  quizQuestions: [
    {
      question: 'Which planet is known as the Red Planet?',
      options: ['Earth', 'Mars', 'Venus', 'Jupiter'],
      correctIndex: 1,
      category: 'Space',
      explanation: 'Mars looks reddish because its surface is rich in iron oxide (rust).'
    },
    {
      question: 'What does "SQL" stand for in Database Management Systems (DBMS)?',
      options: [
        'Structured Query Language',
        'Simple Question Logic',
        'System Quality Layer',
        'Sequential Query List'
      ],
      correctIndex: 0,
      category: 'DBMS',
      explanation: 'SQL (Structured Query Language) is the standard language for managing and querying relational databases.'
    },
    {
      question: 'In Generative AI, what does "LLM" stand for?',
      options: [
        'Linear Learning Machine',
        'Large Language Model',
        'Local Logic Module',
        'Linked Layer Memory'
      ],
      correctIndex: 1,
      category: 'AI',
      explanation: 'Large Language Models are deep-learning models trained on massive text datasets to understand and generate language.'
    },
    {
      question: 'Which HTML tag is used to create a hyperlink?',
      options: ['<link>', '<a>', '<href>', '<url>'],
      correctIndex: 1,
      category: 'Web',
      explanation: 'The <a> (anchor) tag defines a hyperlink, with the destination specified in the href attribute.'
    },
    {
      question: 'What is the value of Pi (π) rounded to two decimal places?',
      options: ['3.12', '3.14', '3.16', '3.18'],
      correctIndex: 1,
      category: 'Math',
      explanation: 'Pi (π) is approximately 3.14159, which rounds to 3.14.'
    }
  ],

  articles: [
    {
      title: 'Automation Article: NMakePoster',
      category: 'Automation',
      description: 'How automation workflows simplify poster creation and repetitive creative tasks.',
      image: 'images/Automation.png',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7338059879510589441/'
    },
    {
      title: 'Content Creation Using AI Tools',
      category: 'Generative AI',
      description: 'Practical ways students and creators can use Generative AI tools for faster, smarter content.',
      image: 'images/genai.png',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7342044169495842816/'
    }
  ],

  playlists: [
    {
      title: 'Generative AI Playlist',
      category: 'AI',
      description: 'Learn AI concepts, tools, and real-world applications step by step.',
      image: 'images/genai.png',
      url: 'https://www.youtube.com/watch?v=UlVxUzAsQTE&list=PLX0jYgx3WmNJkxqQLp6BsJNDCvEZySfEQ&pp=gAQB0gcJCbAEOCosWNin'
    },
    {
      title: 'DBMS Playlist',
      category: 'Computer Science',
      description: 'Master Database Management Systems, normalization, keys, and SQL.',
      image: 'images/dbms.png',
      url: 'https://www.youtube.com/watch?v=LYLAaI4nxrs&list=PLX0jYgx3WmNImrunlhDoIo-_rAENbwvxV&pp=gAQB'
    },
    {
      title: 'Math Playlist',
      category: 'Mathematics',
      description: 'Clear, student-friendly math explanations and problem-solving walkthroughs.',
      image: 'images/Math.jpg',
      url: 'https://www.youtube.com/watch?v=eSQOcWjezYQ&list=PLX0jYgx3WmNLCfAThPDMWhqGbQepBO9Oj'
    },
    {
      title: 'Canva Design Playlist',
      category: 'Design',
      description: 'Create clean posters, thumbnails, and presentations using Canva.',
      image: 'images/canva.jpg',
      url: 'https://www.youtube.com/watch?v=kCz-mG9LCwM&list=PLX0jYgx3WmNIssHWaEBd7c-I88MHeYRoY&pp=gAQB'
    }
  ],

  localTopics: {
    'generative ai': {
      title: 'Generative AI',
      extract: 'Generative artificial intelligence refers to AI systems capable of generating text, images, audio, or code in response to prompts by learning patterns from large datasets.'
    },
    'dbms': {
      title: 'Database Management System (DBMS)',
      extract: 'A Database Management System is software that enables users to define, create, maintain, and control access to structured databases efficiently and securely.'
    },
    'automation': {
      title: 'Automation',
      extract: 'Automation is the use of technology and software workflows to perform repetitive tasks with minimal human intervention, improving speed and consistency.'
    }
  }
};

