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
      {
        title: "A library card",
        passage: [
          "Ella goes to the library with her dad. A woman at the desk gives Ella a green library card. Ella chooses a book about whales. She puts it in her yellow bag. She can keep it for two weeks. At home, she reads the first page to Dad.",
        ],
        questions: [
          ["Who goes with Ella?", "Her dad", "Her brother", "Her teacher"],
          ["What is the book about?", "Whales", "Birds", "Horses"],
          ["How long can Ella keep it?", "Two weeks", "One day", "One month"],
        ],
      },
      {
        title: "Max and the missing boot",
        passage: [
          "Max is ready to go to the park, but he cannot find his left boot. He looks under the bed and behind the door. His dog, Pip, is sleeping on a mat in the kitchen. Next to Pip is the boot. Max takes it and gives Pip a gentle pat.",
        ],
        questions: [
          ["Which boot is missing?", "The left one", "The right one", "Both boots"],
          ["Where does Max find it?", "Next to Pip", "Under the bed", "Behind the door"],
          ["What is Pip doing?", "Sleeping", "Eating", "Running"],
        ],
      },
      {
        title: "Soup for lunch",
        passage: [
          "Today Ben makes tomato soup with his aunt. She cuts the tomatoes, and Ben puts them in a pot. They add water and a little salt. While the soup cooks, Ben puts two bowls on the table. They eat the soup with bread.",
        ],
        questions: [
          ["Who cuts the tomatoes?", "Ben’s aunt", "Ben", "Ben’s dad"],
          ["What does Ben put on the table?", "Two bowls", "Two cups", "Two plates"],
          ["What do they eat with the soup?", "Bread", "Rice", "Salad"],
        ],
      },
      {
        title: "A ticket to the zoo",
        passage: [
          "Jade and Kim are going to the zoo. Their bus leaves at ten. Jade has two tickets in her pocket. At the zoo, they look at the map. Kim wants to see the penguins first. The penguins are near the big pond.",
        ],
        questions: [
          ["When does the bus leave?", "At ten", "At eight", "At twelve"],
          ["Where are the tickets?", "In Jade’s pocket", "In Kim’s bag", "On the bus seat"],
          ["What does Kim want to see first?", "The penguins", "The elephants", "The monkeys"],
        ],
      },
      {
        title: "The yellow kite",
        passage: [
          "Finn has a yellow kite with a long red tail. He takes it to a field behind his house. There is no wind in the morning. After lunch, the trees begin to move in the wind. Finn runs across the field, and the kite flies above him.",
        ],
        questions: [
          ["What colour is the kite’s tail?", "Red", "Yellow", "Green"],
          ["Where does Finn take the kite?", "To a field", "To the beach", "To school"],
          ["Why does the kite fly after lunch?", "The wind starts to blow.", "Finn gives it a new tail.", "The rain starts."],
        ],
      },
      {
        title: "Painting the fence",
        passage: [
          "Nina and her grandpa paint the garden fence. Grandpa uses a big brush. Nina has a small brush for the corners. They paint the fence white. When a black cat walks near the wet fence, Nina calls it away. They leave the brushes in a bucket.",
        ],
        questions: [
          ["What colour do they paint the fence?", "White", "Black", "Blue"],
          ["What does Nina paint with her small brush?", "The corners", "The gate handle", "The bucket"],
          ["Why does Nina call the cat away?", "The paint is wet.", "The cat is hungry.", "The bucket is empty."],
        ],
      },
      {
        title: "Breakfast in the tent",
        passage: [
          "Dan and his cousin Ava sleep in a tent in the garden. In the morning, Ava opens the door of the tent. Dan goes to the kitchen and brings back two bananas and some milk. They sit on a blanket and eat breakfast outside.",
        ],
        questions: [
          ["Where is the tent?", "In the garden", "At the beach", "In a forest"],
          ["Who brings the food?", "Dan", "Ava", "Dad"],
          ["What fruit do they eat?", "Bananas", "Pears", "Apples"],
        ],
      },
      {
        title: "A card for Grandma",
        passage: [
          "Ivy makes a birthday card for Grandma. She folds a piece of purple paper and draws a big flower on the front. Inside the card, she writes her name. She puts the card in a small envelope. At the party, Grandma opens it before she cuts the cake.",
        ],
        questions: [
          ["What does Ivy draw?", "A flower", "A cake", "A star"],
          ["What colour is the paper?", "Purple", "Pink", "White"],
          ["When does Grandma open the card?", "Before she cuts the cake", "After everyone goes home", "Before the party starts"],
        ],
      },
      {
        title: "The swimming lesson",
        passage: [
          "On Tuesday, Ali has a swimming lesson. He puts a towel and his goggles in a blue bag. At the pool, the teacher gives each child a board that floats. Ali holds his board and kicks his feet. After the lesson, he dries his hair with his towel.",
        ],
        questions: [
          ["What day is the lesson?", "Tuesday", "Friday", "Sunday"],
          ["What does the teacher give each child?", "A board", "A towel", "A bag"],
          ["What does Ali do while holding the board?", "Kicks his feet", "Dries his hair", "Puts on his shoes"],
        ],
      },
      {
        title: "A bird at the window",
        passage: [
          "On a cold morning, Rose sees a bird outside the window. It has a red chest. She puts some seeds on a plate in the garden and goes inside. The bird lands on the plate and eats a few seeds. Rose watches quietly from the window.",
        ],
        questions: [
          ["What colour is the bird’s chest?", "Red", "Blue", "White"],
          ["Where does Rose put the seeds?", "On a plate", "In a box", "Under a chair"],
          ["What does Rose do while the bird eats?", "She watches quietly.", "She holds the bird.", "She moves the plate."],
        ],
      },
      {
        title: "At the bakery",
        passage: [
          "Oli goes to the bakery with his sister. They buy a loaf of bread and three small rolls. The woman at the counter puts the rolls in a paper bag. Oli carries the bread home. His sister puts the rolls on a plate for lunch.",
        ],
        questions: [
          ["Who goes with Oli?", "His sister", "His cousin", "His mum"],
          ["How many rolls do they buy?", "Three", "Two", "Four"],
          ["What does Oli carry home?", "The loaf of bread", "A cake", "The plate"],
        ],
      },
      {
        title: "The classroom clock",
        passage: [
          "The clock in the classroom stops at nine. At ten, Jack looks at it and thinks the lesson has just started. Miss Bell shows him the time on her watch. After school, she puts a new battery in the clock. It works again the next morning.",
        ],
        questions: [
          ["What time does the clock stop?", "Nine", "Ten", "Eleven"],
          ["How does Miss Bell show Jack the time?", "On her watch", "On her phone", "On the board"],
          ["What does Miss Bell put in the clock?", "A new battery", "A new bell", "A new hand"],
        ],
      },
      {
        title: "The purple umbrella",
        passage: [
          "It starts to rain as Mei leaves school. She has a small purple umbrella. Her friend Sophie has no umbrella, so they walk together under Mei’s. They stop at Sophie’s door first. Sophie says thank you, and Mei walks the rest of the way home.",
        ],
        questions: [
          ["Whose umbrella is it?", "Mei’s", "Sophie’s", "The teacher’s"],
          ["Why do they share it?", "Sophie has no umbrella.", "Mei cannot open it.", "Sophie has a bigger umbrella."],
          ["Where do they stop first?", "At Sophie’s door", "At Mei’s door", "At a shop"],
        ],
      },
      {
        title: "The beach bag",
        passage: [
          "Lucas and his mum pack a bag for the beach. Mum puts in a bottle of water and two towels. Lucas adds a bucket and a toy boat. At the beach, he fills the bucket with wet sand and makes a castle. He leaves the boat in the bag.",
        ],
        questions: [
          ["What does Mum pack?", "Two towels", "A toy boat", "A bucket"],
          ["What does Lucas use to make a castle?", "Wet sand", "Dry leaves", "Small stones"],
          ["Which toy stays in the bag?", "The boat", "The bucket", "The spade"],
        ],
      },
      {
        title: "The school garden",
        passage: [
          "Every Thursday, Class Four works in the school garden. This week, they pick some lettuce. Mr Fox shows them how to wash the leaves. The children take the lettuce to the kitchen. The cook uses it to make a salad for lunch.",
        ],
        questions: [
          ["What do the children pick?", "Lettuce", "Tomatoes", "Carrots"],
          ["Who shows them how to wash it?", "Mr Fox", "The cook", "A parent"],
          ["What does the cook make?", "A salad", "A soup", "A sandwich"],
        ],
      },
      {
        title: "A picnic for two",
        passage: [
          "Lily and Rob take lunch to the park. Lily has a cheese sandwich, and Rob has an egg sandwich. They sit under a tree near the pond. A duck walks towards them. They keep their lunch on the blanket and watch the duck go back into the water.",
        ],
        questions: [
          ["What is in Rob’s sandwich?", "Egg", "Cheese", "Tomato"],
          ["Where do Lily and Rob sit?", "Under a tree", "On a bridge", "Beside the gate"],
          ["Which animal do they watch?", "A duck", "A dog", "A rabbit"],
        ],
      },
      {
        title: "The small torch",
        passage: [
          "It is dark in the garden shed. Mum asks Will to get a small pot from the shelf. Will takes his torch and goes into the shed. The pot is behind a pair of gloves. He finds it and brings it to Mum.",
        ],
        questions: [
          ["What does Will take into the shed?", "A torch", "A candle", "A pot"],
          ["What is in front of the pot?", "A pair of gloves", "A box", "A bag"],
          ["Who asks for the pot?", "Mum", "Dad", "His sister"],
        ],
      },
      {
        title: "A toy for the cat",
        passage: [
          "Zoe finds an empty cardboard box. She cuts a small door in one side and puts a soft cloth inside. Her cat, Dot, walks into the box. Soon Dot is asleep. Zoe puts the box near her desk so the cat can stay close while she reads.",
        ],
        questions: [
          ["What does Zoe put in the box?", "A soft cloth", "A ball", "A bowl of milk"],
          ["What does Dot do in the box?", "Falls asleep", "Eats a snack", "Plays with a ball"],
          ["Where does Zoe put the box?", "Near her desk", "In the garden", "By the front door"],
        ],
      },
      {
        title: "The red hat",
        passage: [
          "Tom is going to a football match. He leaves his red hat on the table while he ties his shoes. His sister puts the hat in his bag so he will remember it. At the football field it is cold. Tom opens his bag and finds the hat.",
        ],
        questions: [
          ["What colour is Tom’s hat?", "Red", "Blue", "Black"],
          ["Who puts it in his bag?", "His sister", "His dad", "His coach"],
          ["Why is the hat useful at the field?", "It is cold.", "It is raining hard.", "It is very sunny."],
        ],
      },
      {
        title: "The toy shop window",
        passage: [
          "Nora and her brother stop at a toy shop. In the window, a train goes round a little track. There is also a yellow bus, but it does not move. Nora likes the train best. Her brother counts the three trees next to the track.",
        ],
        questions: [
          ["Which toy moves?", "The train", "The bus", "A car"],
          ["What colour is the bus?", "Yellow", "Red", "Green"],
          ["How many trees does Nora’s brother count?", "Three", "Two", "Five"],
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
      {
        title: "The early bus",
        passage: [
          "Marta usually catches the bus at eight, but on Tuesday she needed to be at school early for choir practice. She left home before her brother and reached the bus stop at half past seven. The bus did not come.",
          "Then Marta noticed a sign on the shelter. The early bus stopped outside the bakery on Tuesdays. She hurried there and arrived just in time.",
        ],
        questions: [
          ["Why did Marta leave early?", "She had choir practice.", "She wanted to buy bread.", "Her brother needed the bus."],
          ["Where did she learn about the change?", "From a sign on the shelter", "From her brother", "From the bus driver"],
          ["Where did the early bus stop that day?", "Outside the bakery", "Outside the school", "At the usual shelter"],
        ],
      },
      {
        title: "Care for the park",
        passage: [
          "Four friends met at the park to pick up litter. They brought gloves and two bags. One bag was for paper and the other was for plastic. A strong wind kept blowing wrappers across the grass.",
          "To stop them from escaping again, two friends held the bags open while the others picked up the litter. By lunch, the grass around the swings was clean.",
        ],
        questions: [
          ["Why did they bring two bags?", "To separate paper from plastic.", "To carry their lunch.", "To share one bag between all four."],
          ["What made their job harder?", "The wind", "The rain", "The swings"],
          ["How did the friends solve the problem?", "They held the bags open for each other.", "They stopped until lunch.", "They put the wrappers under the swings."],
        ],
      },
      {
        title: "A visit to the theatre",
        passage: [
          "At the theatre, Jo wanted to sit at the front. Aunt Lucy pointed to the numbers on their tickets and showed Jo that their seats were in row H. From there, Jo could see the whole stage.",
          "During the play, actors carried a large paper moon above the doors. Jo was glad to sit far enough back to see it rise.",
        ],
        questions: [
          ["How did Aunt Lucy find their seats?", "She read their tickets.", "She chose the first free seats.", "She asked an actor."],
          ["What rose above the doors?", "A paper moon", "A lamp", "A painted tree"],
          ["Why was Jo happy with row H?", "Jo could see the whole stage.", "Jo could talk during the play.", "Jo was closer to the actors."],
        ],
      },
      {
        title: "The map in the bottle",
        passage: [
          "Ben and Ana were walking by the sea when they found a plastic bottle with a piece of paper inside. Ben thought it might be a treasure map. Ana opened it and read the words. It was a list of things to buy, with a small drawing of a fish.",
          "They took the bottle to a recycling bin and kept the drawing to show their little cousin.",
        ],
        questions: [
          ["What did Ben think was inside?", "A treasure map", "A letter from his cousin", "A photo"],
          ["What was actually written on the paper?", "A shopping list", "A message asking for help", "Directions to the bin"],
          ["Why did they keep the drawing?", "To show their cousin", "To sell it at a shop", "To put it back in the sea"],
        ],
      },
      {
        title: "The quiet carriage",
        passage: [
          "Sofia was taking a train with her uncle. She sat down and took out a game that played music. Her uncle pointed to a sign that said ‘Quiet carriage’. A woman nearby was reading and another passenger was asleep.",
          "Sofia turned off the sound. She still played the game and used her finger to count the points.",
        ],
        questions: [
          ["What did Sofia take out?", "A game", "A book", "A sign"],
          ["What did she do after her uncle pointed to the sign?", "She turned off the sound.", "She moved to another carriage.", "She put the game on the floor."],
          ["Why was it helpful to keep the carriage quiet?", "Some passengers were sleeping or reading.", "The train was moving slowly.", "The game needed new batteries."],
        ],
      },
      {
        title: "An invitation for the wrong day",
        passage: [
          "Hugo made invitations for his skating party. He wrote Saturday on every card. Later, his mum checked their booking and saw that the rink was booked for Sunday. Hugo had already given the cards to his friends.",
          "He sent them a new message with the correct day and asked them to reply. By evening, everyone had read it.",
        ],
        questions: [
          ["What day was the rink booked?", "Sunday", "Saturday", "Friday"],
          ["Why did Hugo send a message?", "To tell his friends the correct day.", "To move the party to a new rink.", "To ask his friends to bring skates."],
          ["How did he find out whether friends had seen the change?", "He asked them to reply.", "He checked the booking again.", "He sent them another card by post."],
        ],
      },
      {
        title: "The school radio",
        passage: [
          "Once a week, two pupils read the school news over a loudspeaker. This week, Priya and Max wrote the news together. Max read the first part too fast during practice, and Priya could not write down the date.",
          "They drew lines on the page to show where to pause. On Friday, Max used the lines and everyone heard the date clearly.",
        ],
        questions: [
          ["What did Max do too fast?", "He read the news.", "He wrote the date.", "He drew the lines."],
          ["What did the lines help him do?", "Pause while reading", "Draw a picture", "Find a missing word"],
          ["Why did Priya have trouble writing down the date at first?", "Max spoke too quickly.", "The loudspeaker was broken.", "The date was wrong."],
        ],
      },
      {
        title: "A bridge of paper",
        passage: [
          "In class, Omar tried to make a bridge from one sheet of paper. He set it across two books, but the paper bent when he put a toy car on it. Tess suggested folding the paper like a fan.",
          "They tried again with the same books and car. This time the folded paper stayed up. The teacher asked them to draw both bridges in their notebooks.",
        ],
        questions: [
          ["What made the first bridge bend?", "The toy car’s weight", "A drop of water", "A heavy book on top"],
          ["What did they change for the second test?", "The way the paper was folded", "The toy car", "The books"],
          ["Why did they use the same car again?", "To compare how the two paper shapes worked.", "To test a different kind of toy.", "To make the bridge longer."],
        ],
      },
      {
        title: "The missing label",
        passage: [
          "At the school fair, Imani arranged cakes on a table. One cake had nuts in it. The label fell off while she was setting up, and she could not tell which plate it belonged to.",
          "She asked the person who baked the cakes. They checked together and put the label back before anyone bought a slice.",
        ],
        questions: [
          ["Why was there a label on one cake?", "It contained nuts.", "It cost less than the other cakes.", "It was a prize."],
          ["Why did Imani ask the baker?", "She did not know which cake had nuts.", "She wanted a new table.", "She needed more plates."],
          ["When did they put the label back?", "Before anyone bought a slice", "After the fair ended", "After all the cakes were sold"],
        ],
      },
      {
        title: "A wet morning at camp",
        passage: [
          "On the second day of camp, Alex woke up to the sound of rain. The group had planned a walk to the lake, but the path was too muddy. Their leader found a dry place under a large roof near the kitchen.",
          "The group made leaf prints there, using leaves they had collected the day before. After lunch, they checked the path again.",
        ],
        questions: [
          ["Why did the group postpone its walk?", "The path was too muddy.", "Nobody knew the way.", "The lake was closed."],
          ["What did they make instead?", "Leaf prints", "A map of the lake", "A new kitchen roof"],
          ["When had they collected the leaves?", "The day before", "After lunch that day", "The next week"],
        ],
      },
      {
        title: "Returning the wrong book",
        passage: [
          "Adam put a book in the library return box. Later that day, he found his library book on his desk. He realised he had returned his sister’s copy by mistake.",
          "Adam went back to the library. He described the book and its blue cover to the librarian, who found it in the return box. Then he handed over the correct copy.",
        ],
        questions: [
          ["Whose book did Adam return first?", "His sister’s", "The librarian’s", "His friend’s"],
          ["How did Adam notice the mistake?", "His library book was still on his desk.", "His sister called him from the library.", "The librarian sent him a message."],
          ["What helped the librarian find the book?", "Adam described its cover.", "Adam had the key to the box.", "His sister came to collect it."],
        ],
      },
      {
        title: "A new lunch table",
        passage: [
          "At lunch, Eli sat by the window every day. One Thursday, he saw a new pupil standing with her tray and looking for a seat. The chair beside Eli was empty, but his bag was on it.",
          "He moved the bag and asked the pupil to sit down. They found out they both liked drawing animals.",
        ],
        questions: [
          ["Why was the new pupil standing?", "She was looking for a seat.", "She was waiting for food.", "She was reading a menu."],
          ["What did Eli move?", "His bag", "His tray", "The whole table"],
          ["What did both pupils enjoy?", "Drawing animals", "Playing chess", "Cooking"],
        ],
      },
      {
        title: "The lost parcel",
        passage: [
          "A delivery driver left a parcel at number twelve. Ada noticed that the parcel was for number twenty-one, on the other side of the street. Her dad went with her to return it.",
          "Their neighbour opened the door and smiled. The parcel held a pair of walking shoes she needed for a trip the next morning.",
        ],
        questions: [
          ["What went wrong with the delivery?", "The parcel went to the wrong house.", "The parcel was empty.", "The driver took the parcel away."],
          ["Who went with Ada?", "Her dad", "Her teacher", "The driver"],
          ["Why did the neighbour need the parcel soon?", "She was going on a trip the next morning.", "She wanted to return the shoes that evening.", "She had to leave for school immediately."],
        ],
      },
      {
        title: "The football boots",
        passage: [
          "Leo wanted to play in the school football match. On the morning of the match, one lace broke as he tied his boots. His friend Kai had a spare lace in his bag, but it was bright yellow and much longer than the old one.",
          "Leo used it and tucked the extra length into his boot so he would not trip.",
        ],
        questions: [
          ["What broke?", "A shoelace", "A football", "A goalpost"],
          ["Who lent Leo a spare lace?", "Kai", "The coach", "His brother"],
          ["Why did Leo tuck in the extra length?", "So he would not trip.", "So he could hide the colour.", "So Kai could find it later."],
        ],
      },
      {
        title: "A bell in the garden",
        passage: [
          "When Grace moved into her new house, she heard a tiny bell every afternoon. At first, she thought it came from an ice cream van. One day she saw a grey cat walking along the garden wall.",
          "A bell hung from the cat’s collar. The cat stopped on the wall as soon as the neighbour opened a bag of food.",
        ],
        questions: [
          ["What did Grace first think made the sound?", "An ice cream van", "The neighbour’s door", "A bird"],
          ["What actually made the sound?", "A bell on a cat’s collar", "A bell on the garden gate", "A toy on the wall"],
          ["Why did the cat probably stop?", "It heard the bag of food.", "The wall ended.", "The bell was broken."],
        ],
      },
      {
        title: "The class calendar",
        passage: [
          "The class calendar showed a museum trip on Friday. On Wednesday, the museum called to say it would open later than usual. The teacher kept the trip on Friday but changed the time.",
          "She wrote the new departure time in red on the calendar. Ellie saw the red numbers and told her group that they would leave at eleven.",
        ],
        questions: [
          ["What changed about the trip?", "The time", "The day", "The museum"],
          ["Why did the teacher change the plan?", "The museum would open later.", "The bus was already waiting.", "The pupils had another trip that day."],
          ["What time would the class leave?", "At eleven", "At nine", "At twelve"],
        ],
      },
      {
        title: "The windy race",
        passage: [
          "The pupils made small boats to race in a shallow pool. Adil’s boat had a tall paper sail. On its first trip, a gust of wind pushed the boat onto its side.",
          "Adil replaced the tall sail with a shorter one. His boat moved more slowly after the change, but this time it reached the other end without tipping over.",
        ],
        questions: [
          ["What happened on the first trip?", "The boat tipped onto its side.", "The sail caught fire.", "The boat reached the end first."],
          ["What did Adil change?", "He used a shorter sail.", "He made the pool deeper.", "He added a second boat."],
          ["What was better about the second trip?", "The boat stayed upright.", "The boat moved faster.", "There was no wind at all."],
        ],
      },
      {
        title: "Signs for the sale",
        passage: [
          "The art club planned to sell postcards near the school entrance. Several people walked straight past the table because they thought the cards were only on display.",
          "Jo made a large sign saying ‘Postcards, one pound each’. More people stopped after the sign went up, and one parent bought three cards to send to friends.",
        ],
        questions: [
          ["Why did people walk past at first?", "They thought the cards were only on display.", "They had already bought cards.", "The entrance was closed."],
          ["What did Jo put on the sign?", "The price of the postcards", "A list of club members", "The school timetable"],
          ["What happened after Jo put up the sign?", "More people stopped at the table.", "The club moved to another school.", "Nobody could see the table."],
        ],
      },
      {
        title: "Water for the birds",
        passage: [
          "During a hot week, Aisha saw birds looking for water in dry puddles. She filled a shallow dish and put it by a bush. After an hour, the dish was empty even though she had not seen a bird drink from it.",
          "Aisha noticed water under the dish. There was a small crack, so she replaced it with a bowl that did not leak.",
        ],
        questions: [
          ["Why did Aisha put out a dish?", "To give birds water.", "To collect leaves.", "To feed a neighbour’s cat."],
          ["What made the first dish empty?", "Water leaked through a crack.", "A bird drank all the water.", "The wind blew the dish away."],
          ["What did Aisha do next?", "She replaced the dish with a bowl.", "She dropped the dish in a puddle.", "She moved the bush."],
        ],
      },
      {
        title: "The class photo",
        passage: [
          "Before the class photo, everyone stood in a single row. The photographer could not fit the whole class into the picture from where she stood. She asked the taller pupils to stand at the back and the others to sit on a bench in front.",
          "Now everyone’s face was visible, and she took the photo before it started to rain.",
        ],
        questions: [
          ["What was the problem with the first row?", "It was too wide for the picture.", "The pupils were facing the wrong way.", "The bench was broken."],
          ["Who stood at the back?", "The taller pupils", "The photographer", "The pupils on the bench"],
          ["When did she take the photo?", "Before the rain started", "While everyone was indoors", "After the rain stopped"],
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
      {
        title: "A shorter route",
        passage: [
          "When the council opened a new footpath, Julia expected her walk to school to become shorter. The route was shorter on the map, but it climbed a steep hill and had two busy crossings. She timed herself on both routes on three dry mornings.",
          "The old route usually took less time, although the new path was quieter and had a better view. Julia kept taking the old route on school days and chose the hill when she walked with her brother at weekends.",
        ],
        questions: [
          ["Why did Julia time both walks several times?", "To compare how long they usually took.", "To find out which path was older.", "To see how fast her brother could walk."],
          ["Why was the shorter route sometimes slower?", "It had a steep hill and busy crossings.", "It closed every morning.", "It was wet on all three days."],
          ["Why might Julia take the hill at weekends?", "She can enjoy the quieter walk when she has more time.", "Her school is on the hill at weekends.", "The old route is closed to everyone."],
        ],
      },
      {
        title: "Returning to the pond",
        passage: [
          "During spring, a class counted frogs at the school pond every Monday. When their total fell from eight to three, several pupils thought the frogs had left. The teacher asked what else had changed. The group remembered hearing a lawnmower nearby on the second Monday.",
          "The following day they returned while the garden was quiet and spotted seven frogs. They added a note about the noise to their chart and decided to keep counting before drawing a conclusion.",
        ],
        questions: [
          ["What did some pupils first think?", "That the frogs had left the pond.", "That they had counted too many ponds.", "That the lawnmower had been repaired."],
          ["Why did the group return on a quiet day?", "To see whether the conditions might affect how many frogs they spotted.", "To catch frogs and move them indoors.", "To find out where the teacher was."],
          ["What did the group decide to do next?", "Collect more information before deciding what happened.", "Remove the lower number from the chart.", "Stop observing the pond altogether."],
        ],
      },
      {
        title: "The same rain, two results",
        passage: [
          "For an experiment, Mila left two cups outside during a shower. One stood in the middle of the playground and the other was beneath the edge of a roof. When she collected them, the cup near the roof held much more water.",
          "Looking up, Mila noticed drops running off the tiles into the cup. She moved the cups to two open parts of the playground for the next shower. This time their water levels were almost the same.",
        ],
        questions: [
          ["Why did one cup collect more water at first?", "Water dripped off the roof into it.", "It was left outside much longer.", "Rain could not reach the playground."],
          ["What did Mila change in the second test?", "The positions of the cups", "The size of the cups", "The weather"],
          ["What did the second test suggest?", "The location near the roof explained the first difference.", "Rain never falls on open ground.", "The cups always collect different amounts."],
        ],
      },
      {
        title: "The repair café",
        passage: [
          "Once a month, volunteers at the community centre help visitors mend broken objects. They ask visitors to stay and help rather than leave things at the door. When Mateo brought a lamp with a loose shade, a volunteer held the lamp while Mateo tightened the small screw.",
          "At first, he was disappointed that nobody offered to fix it for him. But when the shade loosened again a week later, he knew exactly what to do and did not need to return.",
        ],
        questions: [
          ["Why do volunteers ask visitors to stay?", "So visitors learn how to repair things themselves.", "So visitors can buy new objects.", "So the centre can keep the broken objects."],
          ["What did Mateo think at first?", "He wanted someone else to fix the lamp.", "He was pleased to repair it alone.", "He thought the lamp was already fixed."],
          ["What shows Mateo benefited from the visit?", "He could fix the same problem on his own later.", "He received a new lamp from the centre.", "He went back every week for a repair."],
        ],
      },
      {
        title: "A place for music",
        passage: [
          "At lunchtime, several pupils practised drums in an empty classroom. The pupils next door complained that they could not hear their teacher. The headteacher considered stopping the sessions, but asked the two classes to suggest another plan first.",
          "They agreed to move practice to a room at the far end of the hall and to cover part of its floor with a thick rug. A week later, the neighbouring class said the room was quiet enough, and the drummers could still rehearse.",
        ],
        questions: [
          ["What caused the complaint?", "The drums made it hard to hear the teacher.", "The practice room was too cold.", "The musicians were late for lunch."],
          ["Why did the headteacher ask for suggestions first?", "To see if there was a way to keep practice without disturbing the class.", "To find more pupils to play drums.", "To make the next classroom bigger."],
          ["Which two changes did the classes agree on?", "A different room and a thick rug", "New drums and a longer lunch break", "Fewer lessons and open doors"],
        ],
      },
      {
        title: "The river poster",
        passage: [
          "Jack’s group made a poster to encourage people to use less water. They covered it with facts in small writing. At the fair, people glanced at it but rarely stayed to read. A younger pupil said he could not tell what the poster was asking him to do.",
          "The group made a second poster with one large picture of a running tap, one short instruction and a few facts underneath. People stopped and suggested other ways to save water.",
        ],
        questions: [
          ["Why was the first poster hard to use?", "Its main message was difficult to find.", "It had only a picture and no words.", "It was on the other side of a river."],
          ["How did the group improve the poster?", "They made one clear action stand out.", "They added more facts in smaller letters.", "They asked fewer people to read it."],
          ["What suggests that the second poster worked better?", "People stopped and discussed ways to save water.", "The group threw the first poster away.", "The picture took a long time to draw."],
        ],
      },
      {
        title: "The spare seat",
        passage: [
          "For a school play, Bea had a spare ticket. She invited her cousin and was surprised when he said no. He explained that he liked plays but large crowds made him tired. Bea asked the school office whether there was a quieter performance.",
          "The teacher said the dress rehearsal would have only one small audience and offered them two seats. Bea’s cousin agreed to come then. Afterwards he told Bea that he could enjoy the story because the room felt calmer.",
        ],
        questions: [
          ["Why did Bea’s cousin turn down the first invitation?", "Large crowds made him tired.", "He disliked the story.", "He had no ticket."],
          ["What made the rehearsal a better choice for him?", "There would be fewer people watching.", "It was held outside.", "It had a completely different story."],
          ["What does Bea’s response show?", "She looked for a way her cousin could join in comfortably.", "She tried to change his mind about all plays.", "She decided to give away both tickets."],
        ],
      },
      {
        title: "A seed from far away",
        passage: [
          "One spring, a tall plant grew beside the school fence. No one remembered planting it. The pupils noticed that its dry seeds had little hooks. They tested the hooks on a cloth bag and found that several seeds stayed attached while they carried it across the playground.",
          "At the fence, they found similar seeds caught in a dog’s collar. The pupils could not prove where the first seed came from, but they wrote down one possible way the plant had reached the school.",
        ],
        questions: [
          ["What did the bag test show?", "The seeds could travel while attached to cloth.", "The seeds could only grow in bags.", "The seeds needed water to make hooks."],
          ["What gave the pupils another clue?", "Seeds were caught in a dog’s collar.", "The plant grew taller the next day.", "A teacher remembered planting flowers."],
          ["Which statement fits the pupils’ evidence?", "The first seed might have arrived on an animal.", "They knew exactly which dog brought the first seed.", "The fence itself produced the seeds."],
        ],
      },
      {
        title: "A football pitch for everyone",
        passage: [
          "On Saturday mornings, two teams used the same field. The older team often left its large goals on the pitch after training, so the younger players could not move them and had to play in one corner. A younger player brought this up at a club meeting.",
          "Rather than buying more goals, the club marked a safe place beside the fence where the older players could leave the goals. The younger team was then able to set up a pitch of the right size.",
        ],
        questions: [
          ["Why did the younger team use only one corner?", "It could not move the large goals.", "It had no ball.", "It preferred the ground there."],
          ["Why did the club mark a place by the fence?", "So the large goals would be out of the way.", "So both teams could play facing the fence.", "So the younger team could store its footballs."],
          ["What is the main idea?", "A small change made a shared space work for both teams.", "Everyone needed brand-new sports equipment.", "The field was too small for either team to use."],
        ],
      },
      {
        title: "Reading with a torch",
        passage: [
          "On a family camping trip, Inez noticed that her bright torch made the words on a white page hard to see at close range. She pointed the beam past the book so that only the edge of the light reached the page. That worked, but it was awkward to hold.",
          "Her brother clipped a piece of white paper over the torch to spread the light. The page looked softer and Inez could hold the book normally. She kept the paper clip in her bag for the next evening.",
        ],
        questions: [
          ["What was wrong with the bright beam at first?", "The white page was too bright to read comfortably.", "The torch did not reach the book.", "The torch made the page look blue."],
          ["How did the paper help?", "It spread the light over the page.", "It made the words larger.", "It held the book open."],
          ["Why did Inez keep the paper clip?", "She expected to read with the torch again.", "She wanted to mark a page for her brother.", "She needed to repair the tent."],
        ],
      },
      {
        title: "The long queue",
        passage: [
          "At the summer fair, visitors formed one queue for both tickets and information. Some people wanted only a map, but they had to wait behind families buying tickets. A volunteer noticed that the front of the queue moved slowly whenever someone had several tickets to buy.",
          "The organisers put free maps on a table by the entrance and sent visitors with questions to a separate desk. The ticket seller stayed in the same place. Soon there was more room near the entrance and people could reach the stalls more easily.",
        ],
        questions: [
          ["Why did someone who only wanted a map have to wait?", "Maps and tickets were dealt with in the same queue.", "The maps were still being printed.", "Everyone needed a ticket to read a map."],
          ["What stayed in the same place?", "The ticket seller", "The map table", "The information desk"],
          ["Why was there more room near the entrance afterwards?", "People no longer needed to join the same queue for every task.", "The organisers removed all the stalls.", "Families stopped visiting the fair."],
        ],
      },
      {
        title: "A line on the wall",
        passage: [
          "Oliver and Suri wanted to find out which spring day had the warmest afternoon. They put a thermometer on a brick wall in direct sun. The reading was very high, although the air still felt cool. Their teacher asked what else, apart from the air, might be warming the thermometer.",
          "They moved it to a shaded spot with air around it. Each day at the same time, they made a new mark on their chart. They kept the first reading in a separate note, explaining why they would not use it to compare the afternoons.",
        ],
        questions: [
          ["What might have made the first reading unusually high?", "Direct sunlight and the warm wall", "The air moving in the shade", "The ink on the chart"],
          ["Why did they take later readings at the same time each day?", "To make the afternoons easier to compare.", "Because the thermometer did not work at other times.", "Because they wanted all the readings to be equal."],
          ["Why did they keep the first reading separate?", "It was taken under different conditions.", "It was the coldest reading of the week.", "They had forgotten to write it down."],
        ],
      },
      {
        title: "The path after the storm",
        passage: [
          "After a storm, a branch blocked the path to the sports field. The shortest way around it crossed a flower bed. Some pupils started walking through the plants, but Jae noticed there was a longer path by the fence that led to the same gate.",
          "Jae told the caretaker, who marked the fence path with signs until the branch was removed. The next day, the pupils still arrived on time, and fewer plants were damaged. Jae suggested keeping a map of other safe routes in the classroom.",
        ],
        questions: [
          ["Why were plants being damaged?", "People walked through the flower bed to avoid the branch.", "The caretaker moved them to the fence.", "Someone had planted them next to the signs."],
          ["What was the advantage of the longer route?", "It let pupils reach the gate without crossing the flower bed.", "It was the quickest path before the storm.", "It led to a new sports field."],
          ["Why did Jae suggest keeping a map?", "It could help if another usual route was blocked.", "It would tell the pupils how to plant flowers.", "It would show when the branch would fall."],
        ],
      },
      {
        title: "Who owns the idea?",
        passage: [
          "Ravi and Mae wrote a short play together. Ravi invented the setting, a shop that sold lost words. Mae suggested that the shopkeeper should be unable to speak. Their teacher liked the idea and asked who had thought of it. Ravi started to say that it was his, then stopped.",
          "He explained how Mae’s suggestion had helped turn his setting into a story. They both signed the script. Afterwards, Mae suggested they also thank the classmates who tested the first scene and told them which lines were hard to understand.",
        ],
        questions: [
          ["Why did Ravi stop before claiming the idea?", "He realised Mae had helped shape it.", "He could not remember where the play took place.", "He wanted to change the title of the play."],
          ["What did Mae contribute to the story?", "The idea that the shopkeeper could not speak", "The idea of a shop that sold words", "The names of the classmates"],
          ["Why did Mae want to thank the classmates?", "Their feedback helped improve the first scene.", "They bought tickets to see the play.", "They wrote the whole script."],
        ],
      },
      {
        title: "The other side of the hill",
        passage: [
          "A sign at the edge of the village said the walk to the viewpoint would take forty minutes. Ava’s group had been walking for almost an hour when they found the same sign facing the other way. They checked their map and realised they had followed a loop around the lower hill.",
          "Nobody wanted to climb higher in the afternoon heat. Instead, they followed a short marked path back to the village and noted where they had missed the turn. They planned to try again one morning with more water.",
        ],
        questions: [
          ["What showed that the group had taken the wrong route?", "They came back to the same sign.", "They arrived at the viewpoint in forty minutes.", "They found a new path marked on the map."],
          ["Why did they decide against another climb that day?", "It was hot and already afternoon.", "The village had closed its gates.", "The sign said the viewpoint was dangerous."],
          ["What will they do differently next time?", "Start earlier, bring more water and watch for the turn.", "Leave the map at home.", "Follow the same loop in the afternoon."],
        ],
      },
      {
        title: "An unexpected visitor",
        passage: [
          "Meena placed a wildlife camera in her garden to find out what was eating her strawberries at night. She expected to see a fox. In the first video, however, a blackbird walked past just after sunrise and pulled at a berry.",
          "Meena knew that one video did not explain everything. She moved the camera so it could see the other plants and left it outside for several days. Most of the new videos showed birds in the morning. None showed a fox near the strawberries.",
        ],
        questions: [
          ["What surprised Meena about the first video?", "It showed a bird eating a berry in the morning.", "It showed a fox sleeping under the camera.", "It showed that no animals ever came to the garden."],
          ["Why did she keep using the camera?", "To see whether the same thing happened again.", "To scare every bird away.", "To film the weather at night."],
          ["What do the videos suggest?", "Birds were likely responsible for some of the missing berries.", "Only foxes ate the berries.", "The birds ate every berry during the night."],
        ],
      },
      {
        title: "The borrowed microphone",
        passage: [
          "When the school choir recorded a song, the first recording was so quiet that several voices were hard to hear. The choir borrowed another microphone, but the result was almost the same. During the next rehearsal, Sam noticed that the front row was standing several steps from the microphone and the back row was even farther away.",
          "They arranged themselves in a shallow half-circle around the microphone. The voices were clearer, even when they tried the first microphone again. Sam wrote a note for the next group using the hall.",
        ],
        questions: [
          ["Why did the pupils first borrow another microphone?", "They thought it might make the recording clearer.", "The first microphone had been stolen.", "They needed it to play the recording back."],
          ["What made the biggest difference?", "Changing where the singers stood", "Changing the words of the song", "Making the hall larger"],
          ["What advice might Sam put in the note?", "Stand fairly close to the microphone, with room for each voice.", "Always ask for a different microphone first.", "Stand in a long line far away from the microphone."],
        ],
      },
      {
        title: "The second seed tray",
        passage: [
          "Tariq planted the same kind of seed in two trays and put them on opposite windowsills. The plants by the kitchen window grew faster. He told his sister it was because that window got more morning light. She pointed out that it was also near a radiator.",
          "Tariq started a second test with two trays on the same windowsill. He put a screen between one tray and the window but left space for air around it. This time, he could compare the effect of light more directly.",
        ],
        questions: [
          ["Why was Tariq’s first explanation uncertain?", "Warmth as well as light differed between the windows.", "He had planted two different kinds of seed.", "Both trays had grown at the same speed."],
          ["How did the screen help with the second test?", "It let one tray receive less direct light in the same place.", "It put the two trays on different windowsills.", "It made sure neither tray had any air."],
          ["What does this story show about a fair test?", "Change one thing at a time when you can.", "Always test only the plants that grow fastest.", "Repeat the result you expect before doing a test."],
        ],
      },
      {
        title: "A week without the lift",
        passage: [
          "The lift in Amira’s block stopped working for a week. Most neighbours used the stairs, but Mr Hill could not carry his shopping to the top floor easily. At first, several people offered to help on the same evening and nobody was free the next day.",
          "Amira put a small timetable by the door. People wrote their names beside times when they would already be going upstairs. Mr Hill said the timetable helped him plan when to order his groceries, and the neighbours avoided making extra trips.",
        ],
        questions: [
          ["Why were the first offers of help hard to use?", "Too many offers came at the same time.", "The neighbours could not find the stairs.", "Mr Hill had already carried all his shopping upstairs."],
          ["How did the timetable reduce extra trips?", "People offered times when they were already going upstairs.", "The lift could be used at certain times.", "Everyone took the shopping on the same day."],
          ["How did the timetable help Mr Hill plan?", "He knew when someone could help carry his groceries.", "He knew how long the lift repair would take.", "He could work out which shops had lower prices."],
        ],
      },
      {
        title: "The noisy page",
        passage: [
          "During a group presentation, Kira read every word from her slides. Her teacher said the audience had to choose between reading ahead and listening to her. Kira looked at a classmate’s slide, which used a picture and three short labels. She could look at the picture while still listening.",
          "For the next presentation, Kira replaced each long paragraph with an image and a few key words. One pupil asked a question about an example she had said aloud. Kira took that as a sign that the new slides helped the audience follow her talk.",
        ],
        questions: [
          ["What problem did the teacher point out?", "The audience had trouble reading the slide and listening at the same time.", "The audience could not see any of the slides.", "Kira did not have enough information to share."],
          ["What did Kira change?", "She used images and a few key words.", "She stopped speaking and let pupils read.", "She added longer paragraphs."],
          ["Why was the pupil’s question encouraging?", "It showed the pupil had listened to something Kira said.", "It showed that long paragraphs were easier to read.", "It meant there was no time left for the rest of the talk."],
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
