(() => {
  const readingByGrade = [
    [
      {
        title: 'The new class pet',
        passage: [
          'Our class has a new pet. It is a small brown rabbit called Bean. Its cage is next to the window. Every morning, Leo gives Bean fresh water. After lunch, Sara brings it a carrot. On Fridays, the whole class helps clean the cage.',
        ],
        questions: [
          ['What animal is Bean?', 'A rabbit', 'A cat', 'A mouse'],
          ['Who gives Bean water?', 'Leo', 'Sara', 'The teacher'],
          ['When does the class clean the cage?', 'On Fridays', 'Every morning', 'After lunch every day'],
        ],
      },
      {
        title: 'A rainy Saturday',
        passage: [
          'Mia and her brother Tom want to ride their bikes on Saturday. When they look outside, it is raining. Mum makes hot chocolate, and the children build a little house with chairs and blankets. They read comics inside it. In the afternoon, the rain stops, so they go out on their bikes.',
        ],
        questions: [
          ['Why do the children stay inside at first?', 'It is raining.', 'Their bikes are broken.', 'They have school.'],
          ['What do they read inside their little house?', 'Comics', 'A recipe', 'A map'],
          ['When do they ride their bikes?', 'In the afternoon', 'Before breakfast', 'On Sunday'],
        ],
      },
      {
        title: 'A note for Sam',
        passage: [
          'Hi Sam! Your football bag is by the front door. Take it to school today. Your water bottle is already inside the bag, but your blue shirt is still on the sofa. Put it in the bag before you leave. Dad will meet you at the school gate after practice. Love, Mum.',
        ],
        questions: [
          ['Where is the football bag?', 'By the front door', 'On the sofa', 'At the school gate'],
          ['What does Sam still need to put in the bag?', 'The blue shirt', 'The water bottle', 'The note'],
          ['Who will meet Sam after practice?', 'Dad', 'Mum', 'A friend'],
        ],
      },
      {
        title: 'The fruit stall',
        passage: [
          'Amy and her grandad go to the market on Sunday. Amy wants to make a fruit salad. She buys two apples, three bananas and a bag of grapes. Grandad buys some oranges for juice. At home, Amy washes the fruit before cutting it. She saves some salad for her sister.',
        ],
        questions: [
          ['Where do Amy and her grandad go?', 'To the market', 'To the park', 'To the library'],
          ['What does Grandad buy?', 'Oranges', 'Apples', 'Bananas'],
          ['What does Amy do before cutting the fruit?', 'She washes it.', 'She makes orange juice.', 'She eats it.'],
        ],
      },
    ],
    [
      {
        title: 'A birthday plan',
        passage: [
          'On Friday, Rosa and her friends planned to have a picnic in the park for her birthday. Rosa had already packed the sandwiches when her dad saw dark clouds in the sky. Instead of cancelling the party, he helped her move it to the garage.',
          'They hung paper stars, spread a blanket on the floor, and played the same games they had planned for the park. When the rain finally started, nobody minded. Rosa said it felt like having a picnic inside a tent.',
        ],
        questions: [
          ['Why did Rosa move the party?', 'It looked like it was going to rain.', 'The park was closed.', 'Her friends forgot to come.'],
          ['What did the group keep from the first plan?', 'The games', 'The place', 'The weather'],
          ['How did Rosa feel about the new plan?', 'She enjoyed it.', 'She wanted to go home.', 'She thought it was too noisy.'],
        ],
      },
      {
        title: 'A different way to school',
        passage: [
          'Every day, Noah and his mum used to drive to school. One Monday, their car would not start. They decided to walk along the river instead. On the way, they heard birds and found a little bridge that Noah had never noticed from the road.',
          'The walk took fifteen minutes longer than the drive, but Noah arrived smiling. When the car was fixed, he asked if they could still walk on Wednesdays. Now he packs his bag the night before, so they can leave earlier.',
        ],
        questions: [
          ['Why did they walk on Monday?', 'Their car would not start.', 'The road was closed.', 'Noah missed the school bus.'],
          ['What did Noah notice for the first time?', 'A little bridge', 'A school gate', 'A car park'],
          ['Why does Noah get his bag ready the night before?', 'So they can leave earlier.', 'So his mum can carry it.', 'So he can take a different bag.'],
        ],
      },
      {
        title: 'The school swap',
        passage: [
          'The school is holding a book swap on Thursday. Bring a book from home that you have finished and would like another child to read. A teacher will check that the book is clean and has all its pages. If it is ready to swap, you will get a ticket.',
          'After lunch, visit the hall and use your ticket to choose a different book. If you have no book to bring, you can still come and read in the quiet corner.',
        ],
        questions: [
          ['Which book is ready to swap?', 'A clean book with all its pages', 'A book with a missing page', 'A dirty book from the playground'],
          ['What is the ticket for?', 'Choosing a different book', 'Entering school in the morning', 'Buying lunch'],
          ['Can you visit the hall without a book to swap?', 'Yes, you can read in the quiet corner.', 'Yes, but only before lunch.', 'No, you must stay outside.'],
        ],
      },
      {
        title: 'The thirsty plant',
        passage: [
          'Eva planted two beans in separate pots. She put both pots on the same sunny shelf and gave them the same amount of water at first. The next week, she watered only the pot with a yellow sticker. The plant in that pot stayed green, but the leaves in the other pot began to droop.',
          'Eva watered the second plant again. It looked better the next day. She wrote down what happened so she could tell her group at school.',
        ],
        questions: [
          ['What was the same for both pots?', 'Their place on the shelf', 'Their stickers', 'Their water in the second week'],
          ['What happened to the leaves of the plant without water?', 'They began to droop.', 'They grew much longer.', 'They turned into flowers.'],
          ['Why did Eva write down what happened?', 'To tell her group about it.', 'To remember where she bought the pots.', 'To send a letter to a farmer.'],
        ],
      },
    ],
    [
      {
        title: 'The small library',
        passage: [
          'In Lina’s neighbourhood, the nearest library was across a busy road. Some children could only go there when an adult was free to take them. Lina and her friend Omar asked a shopkeeper if they could put a small shelf of books beside the shop door. He agreed, as long as they kept the books dry and tidy.',
          'At first, the shelf was nearly empty. Then neighbours began bringing comics, stories and picture books. Lina noticed that the youngest children liked choosing their own books. She moved the picture books to the bottom shelf, where everyone could reach them.',
        ],
        questions: [
          ['What problem did Lina and Omar want to solve?', 'Some children found it difficult to get to the library.', 'The shopkeeper had too many books.', 'The pictures in the books were too small.'],
          ['What was the shopkeeper’s condition?', 'They had to keep the books dry and tidy.', 'They had to pay for each book.', 'Only adults could use the shelf.'],
          ['Why did Lina move the picture books?', 'So younger children could reach them.', 'So the books would be closer to the window.', 'So there would be more room at the bottom.'],
        ],
      },
      {
        title: 'A garden for insects',
        passage: [
          'The school garden looked neat, but few insects visited it. A gardener explained that some insects need flowers for food and long grass for shelter. The pupils decided to leave one corner wild. They planted flowers that bloom at different times of year and put up a sign explaining why they were not cutting the grass.',
          'A week passed and very little seemed to change. By the end of the month, though, the pupils had seen bees and three kinds of butterfly. They made a chart to record each visit and planned to compare their notes again in autumn.',
        ],
        questions: [
          ['Why did the pupils put up a sign?', 'To explain why the grass was left long.', 'To tell people to cut the grass.', 'To advertise flowers for sale.'],
          ['Why might flowers that bloom at different times help insects?', 'Food is available for more of the year.', 'All the flowers can be picked on the same day.', 'The flowers grow taller than the grass.'],
          ['What is the main idea of the text?', 'Small changes can make a garden better for insects.', 'A neat garden always attracts butterflies.', 'Plants grow faster in autumn.'],
        ],
      },
      {
        title: 'The missing sound',
        passage: [
          'A group of pupils were making a radio story about a storm. They had recorded the voices, but they still needed a sound for rain. Leo tried shaking a box of pencils. It was loud, yet everyone said it sounded like pencils and nothing else.',
          'Amina found a paper bag and poured dry rice into it a little at a time. When they listened to the recording, the rice sounded like drops hitting a roof. The group kept Amina’s recording. Leo wrote down both ideas, so they could remember which sounds might be useful in future stories.',
        ],
        questions: [
          ['Why did the group reject the first recording?', 'It did not sound like rain.', 'The microphone was turned off.', 'It was too short to hear.'],
          ['What gave the effect of rain on a roof?', 'Dry rice falling into a paper bag', 'Water falling into a box', 'Pencils hitting a roof'],
          ['Why did Leo write down both ideas?', 'Either sound might be useful in another story.', 'He wanted to buy more rice.', 'He had forgotten which story his group was making.'],
        ],
      },
      {
        title: 'Taking turns at the park',
        passage: [
          'Last term, two classes often wanted to use the outdoor table at the same time. One group liked drawing there, while the other used it for board games. At first, the teacher let whichever group arrived first use it. The younger pupils usually lost because their lunch break started a few minutes later.',
          'At the next class meeting, the pupils suggested a weekly timetable: one group would use the table on Monday and Wednesday, and the other on Tuesday and Thursday. They left Friday free for a shared activity. After two weeks, both groups said the new plan was fairer.',
        ],
        questions: [
          ['Why did the first system disadvantage the younger pupils?', 'Their break started later.', 'Their games took longer.', 'Their classroom was smaller.'],
          ['What made Friday different?', 'Both groups could use the time together.', 'Nobody could go outside.', 'Only the younger pupils could use the table.'],
          ['Which best describes the new system?', 'It gives both groups a chance to use the table.', 'It gives the table to the first group every day.', 'It stops everyone playing board games.'],
        ],
      },
    ],
  ];

  function shuffled(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  }

  function generateQuestions(level, count) {
    const readings = readingByGrade[level - 1] || readingByGrade[0];
    return shuffled(readings).flatMap(({ title, passage, questions }) =>
      questions.map(([question, answer, ...distractors]) => ({
        type: 'eng-lect',
        text: `<article class="reading-card" lang="en">
          <h3 class="reading-card__title">${title}</h3>
          <div class="reading-card__passage">${passage.map(paragraph => `<p>${paragraph}</p>`).join('')}</div>
          <div class="reading-card__question"><p>${question}</p></div>
        </article>`,
        answer,
        options: shuffled([answer, ...distractors]),
        input: 'choice',
      }))
    ).slice(0, count);
  }

  const modules = [{
    id: 'eng-lect',
    name: 'Comprensió lectora en anglès',
    desc: 'Llegeix textos en anglès i respon preguntes de 4t, 5è o 6è de primària.',
    category: 'ang',
    levels: ['4t de primària', '5è de primària', '6è de primària'],
    questionCounts: [6, 9, 12],
    gen: level => generateQuestions(level, 1)[0],
    generateQuestions,
  }];

  if (typeof window.addModules === 'function') window.addModules(modules);
  else window._PENDING_ENG_MODULES_ = modules;
})();
