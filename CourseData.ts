
import { CourseData } from './types';

export const EMPOLISH_DATA: CourseData = {
  modules: [
    {
      id: 'm0',
      title: 'Module 0: Your Adventure Begins',
      lessons: [
        {
          id: 'm0-l1',
          title: 'How to Get the Most Out of This Course',
          blocks: [
            {
              type: 'hero',
              title: 'Welcome to the world of Empolish!',
              body: "I'm so glad you're here. Before we begin, let me tell you about the philosophy behind this course – and the promise I'm making to you."
            },
            {
              type: 'text',
              title: 'What does "Empolish" mean?',
              body: 'The name combines two powerful ideas. The first is the English word "empower." My mission is to give you that power – the power to express your thoughts freely and communicate authentically in Polish. The second part is, of course, "Polish" – the language and culture we will discover together. And "EM"? Those are the subtle initials of your guide to the world of the Polish language.'
            },
            {
              type: 'text',
              body: "I created this course because I believe learning a language is more than just memorizing rules. It's about opening a door to a new culture, a new sense of humor, and a new way of seeing the world. My goal is for you to finish this course speaking like a Pole, not like a textbook. I want you to understand the context, feel the melody of the language, and gain the confidence to chat freely over coffee, at a business meeting, or during a family dinner. I won't lie—it won't always be easy. But I promise it will be an inspiring adventure!"
            },
            {
              type: 'info-box',
              title: 'Empolish AI Promptbook',
              body: 'The Empolish AI Promptbook represents a new way of embracing technology in language learning. I know that the hardest part is bridging the gap between "understanding it in your head" and "speaking it out loud." Often, we lack a conversation partner, or we are paralyzed by the fear of making a mistake. With it, you will turn Artificial Intelligence (AI) into your patient, 24/7 conversation partner. Want to practice ordering coffee before you step into a café? The Promptbook will show you how to role-play this scene with AI. Struggling with a difficult sound? The Promptbook will teach you how to get instant feedback on your accent.',
              variant: 'standard'
            },
            {
              type: 'phrase-list',
              title: 'Our Adventure Map',
              phrases: [
                { polish: 'Module 0: Start Here', english: "We'll learn the unique sounds of the Polish language." },
                { polish: 'Module 1: First Conversations', english: "You'll learn the absolute basics to start speaking and understanding simple dialogues right away." },
                { polish: 'Module 2: The Heart of the Course', english: "The Four Seasons – our foundation for learning grammar and vocabulary in context." },
                { polish: 'Module 3: The Grammar Decoder', english: "Together, we'll decode how Polish grammar works. You'll see that it's actually logical!" },
                { polish: 'Module 4 & 5: Polish in Practice', english: "Real, everyday situations – at a café, at work, or talking about hobbies." }
              ]
            },
            {
              type: 'phrase-list',
              title: '🔑 Your Keys to Success',
              variant: 'key',
              phrases: [
                { polish: 'Listen with Full Attention', english: 'Słuchaj uważnie', note: 'Always listen to the text or dialogue first, even if you don’t understand everything.' },
                { polish: 'Speak Without Fear', english: 'Mów bez strachu', note: 'Repeat after the speaker. Loud and clear. Your mouth needs to practice.' },
                { polish: 'Don’t Fear the Grammar', english: 'Nie bój się gramatyki', note: 'We won’t memorize complicated charts. We will discover the rules together.' },
                { polish: 'Train with AI', english: 'Trenuj z AI', note: 'Use the Promptbook after every lesson. This will double your learning speed!' },
                { polish: 'Be Your Own Best Friend', english: 'Bądź swoim najlepszym przyjacielem', note: 'Your job isn’t to be perfect; it’s to be curious. Celebrate the small victories!' }
              ]
            }
          ]
        },
        {
          id: 'm0-l2',
          title: 'The Polish Alphabet and Sounds',
          blocks: [
            {
              type: 'text',
              title: 'Your Ticket to an Authentic Accent',
              body: 'The Polish alphabet is based on Latin letters but is enriched with a few unique sounds. A simple rule: Polish letters almost always sound identical. Once you learn a sound, you can be 100% certain it is always spelled the same.'
            },
            {
              type: 'alphabet-group',
              alphabet: {
                title: 'Group 1: The Rustling Sounds',
                description: 'Imagine the sound of wind or rustling leaves.',
                letters: [
                  { symbol: 'SZ', description: 'Exactly like English "sh" in "shoe"', examples: ['szkoła (school)', 'proszę (please)', 'szafa (wardrobe)'] },
                  { symbol: 'CZ', description: 'Like English "ch" in "chair". Hard, short sound.', examples: ['czapka (cap)', 'czas (time)', 'dlaczego (why)'] },
                  { symbol: 'RZ / Ż', description: 'Like "s" in "pleasure". A voiced, vibrating "sh".', examples: ['rzeka (river)', 'żaba (frog)', 'marzec (March)', 'dużo (a lot)'] },
                  { symbol: 'DŻ', description: 'Like English "j" in "jeans" or "jam".', examples: ['dżem (jam)', 'dżungla (jungle)'] }
                ]
              }
            },
            {
              type: 'info-box',
              title: 'Empolish Tip',
              variant: 'tip',
              body: "Don't worry for now about when to write 'rz' vs. 'ż'. The key is to know they are pronounced identically."
            },
            {
              type: 'alphabet-group',
              alphabet: {
                title: 'Group 2: The Soft Sounds',
                description: 'Created by flattening your tongue against the roof of your mouth.',
                letters: [
                  { symbol: 'Ś / SI', description: 'Same sound! Very soft "sh". Like start of "sheep".', examples: ['śnieg (snow)', 'miś (teddy bear)', 'sierpień (August)'] },
                  { symbol: 'Ć / CI', description: 'Same sound! Very soft "ch". Shorter and sharper.', examples: ['być (to be)', 'pić (to drink)', 'cień (shadow)'] },
                  { symbol: 'Ź / ZI', description: 'Same sound! Very soft "ż". Simply a voiced "ś".', examples: ['źle (badly)', 'źródło (source)', 'ziemia (earth)'] },
                  { symbol: 'DŹ / DZI', description: 'Same sound! Very soft "dż".', examples: ['dźwięk (sound)', 'niedźwiedź (bear)', 'dziecko (child)'] }
                ]
              }
            },
            {
              type: 'alphabet-group',
              alphabet: {
                title: 'Group 3: The Nasal Sounds',
                description: 'Unique Polish nasal vowels.',
                letters: [
                  { symbol: 'Ą', description: 'Similar to "on" in "song", but through the nose.', examples: ['są (they are)', 'rączka (little hand)', 'książka (book)'] },
                  { symbol: 'Ę', description: 'Like a nasal "en" or "em".', examples: ['idę (I go)', 'ręka (hand)', 'pięknie (beautifully)'] }
                ]
              }
            },
            {
              type: 'info-box',
              title: 'Empolish Tip',
              variant: 'tip',
              body: "When 'ę' is at the very end of a word, Poles almost always pronounce it like a regular 'e'! We don't say 'idę' (nasally), but 'ide'. This is a secret to sounding natural!"
            },
            {
              type: 'alphabet-group',
              alphabet: {
                title: 'Group 4: Familiar Letters, New Sounds',
                description: 'Same letters, but different rules.',
                letters: [
                  { symbol: 'Ń / NI', description: 'Like "ni" in "onion".', examples: ['koń (horse)', 'słoń (elephant)', 'dłoń (hand)'] },
                  { symbol: 'C', description: 'Crucial! Like "ts" in "cats". Never "k" or "s".', examples: ['co (what)', 'praca (work)', 'noc (night)'] },
                  { symbol: 'Ł', description: 'Like English "w" in "water". Simple!', examples: ['łóżko (bed)', 'głowa (head)', 'miły (nice)'] },
                  { symbol: 'U / Ó', description: 'Both same sound! Like "oo" in "food".', examples: ['duży (big)', 'uwaga (attention)', 'król (king)', 'góra (mountain)'] },
                  { symbol: 'H / CH', description: 'Both same sound! Like "h" in "house".', examples: ['choinka (tree)', 'herbata (tea)', 'hotel'] }
                ]
              }
            },
            {
              type: 'text',
              title: 'Your Task',
              body: 'Listen to all the recordings from this lesson several times. Try to repeat each sound and each word. Don\'t worry if it\'s difficult at first -– that\'s perfectly normal. Your goal is to become familiar with these sounds. Congratulations! You have just built the foundation.'
            }
          ]
        }
      ]
    },
    {
      id: 'm1',
      title: 'Module 1: First Steps',
      lessons: [
        {
          id: 'm1-l1',
          title: 'How to Greet and Say Goodbye',
          blocks: [
            {
              type: 'text',
              body: 'Welcome to the module where theory turns into practice! In Polish, the way we greet someone depends on the situation.'
            },
            {
              type: 'phrase-list',
              title: 'Formal Greetings (for everyone)',
              phrases: [
                { polish: 'Dzień dobry!', english: 'Good morning / Good afternoon', note: 'Universal greeting classic. Anytime, anywhere. Zero risk, full elegance.' },
                { polish: 'Dobry wieczór!', english: 'Good evening', note: 'Evening version, typically used after 6 p.m. Equally formal and safe.' }
              ]
            },
            {
              type: 'phrase-list',
              title: 'Informal Greetings (for friends)',
              phrases: [
                { polish: 'Cześć!', english: 'Hi / Hello', note: 'For friends, family, and peers. Comfortable, casual, everyday.' },
                { polish: 'Hej!', english: 'Hey', note: 'Very casual form, popular among young people.' }
              ]
            },
            {
              type: 'phrase-list',
              title: 'Saying Goodbye',
              phrases: [
                { polish: 'Do widzenia!', english: 'Goodbye', note: 'Formal, respectful. Perfect partner for Dzień dobry.' },
                { polish: 'Dobranoc!', english: 'Goodnight', note: 'Evening farewell, wishing someone a good night.' },
                { polish: 'Cześć!', english: 'Bye', note: 'Universal informal farewell.' },
                { polish: 'Na razie!', english: 'See you later', note: 'Suggests seeing you later.' },
                { polish: 'Pa!', english: 'Bye-bye', note: 'Very friendly.' }
              ]
            },
            {
              type: 'info-box',
              title: 'Empolish Tip',
              variant: 'tip',
              body: 'Notice that "Cześć" works both ways -– for greeting and for saying goodbye. That\'s very Polish!'
            }
          ]
        },
        {
          id: 'm1-l2',
          title: 'How to Make Small Talk',
          blocks: [
            {
              type: 'text',
              title: 'Talking About the Weather',
              body: "Poles love to talk about the weather, especially to complain about it. It's our national sport and a perfect ice-breaker."
            },
            {
              type: 'phrase-list',
              title: 'When it\'s nice:',
              phrases: [
                { polish: 'Ale piękna pogoda!', english: 'What beautiful weather!' },
                { polish: 'Ale dziś ładnie, prawda?', english: 'So nice today, right?' }
              ]
            },
            {
              type: 'phrase-list',
              title: 'When it\'s nasty:',
              phrases: [
                { polish: 'Ale brzydka pogoda...', english: 'Ugh, the weather is awful...' },
                { polish: 'Znowu pada...', english: "It's raining again..." },
                { polish: 'Ale zimno!', english: "It's so cold!" }
              ]
            },
            {
              type: 'info-box',
              title: 'Empolish Tip',
              variant: 'tip',
              body: 'The word "ale" at the beginning of a sentence adds emotion -– either delight or frustration. It\'s a secret to sounding more natural!'
            },
            {
              type: 'phrase-list',
              title: 'How to ask "How are you?"',
              phrases: [
                { polish: 'Jak się masz?', english: 'How are you? (Formal/Standard)' },
                { polish: 'Co słychać?', english: 'What’s up? (Informal)' },
                { polish: 'Dziękuję, dobrze.', english: 'Fine, thank you.' },
                { polish: 'Wszystko w porządku.', english: 'Everything’s alright.' },
                { polish: 'A u ciebie?', english: 'And you?' }
              ]
            },
            {
              type: 'phrase-list',
              title: 'Your Universal Toolkit',
              phrases: [
                { polish: 'Dziękuję.', english: 'Thank you.' },
                { polish: 'Przepraszam.', english: 'Excuse me / I’m sorry.' },
                { polish: 'Proszę.', english: 'Please / You’re welcome / Here you are.', note: 'A real chameleon! Use it when handing something over, when asking, or when replying to thank you.' }
              ]
            }
          ]
        },
        {
          id: 'm1-l3',
          title: 'How to Introduce Yourself & Ask Questions',
          blocks: [
            {
              type: 'phrase-list',
              title: 'What\'s your name?',
              phrases: [
                { polish: 'Jak się nazywasz? (Informal)', english: 'What’s your name?' },
                { polish: 'Mam na imię... (e.g., Mam na imię Anna.)', english: 'My name is...' },
                { polish: 'Jak się Pan/Pani nazywa? (Formal)', english: 'What is your name? (Formal)' },
                { polish: 'Nazywam się... (e.g., Nazywam się Kowalska.)', english: 'My name is... (Surname variant)' }
              ]
            },
            {
              type: 'phrase-list',
              title: 'Where are you from?',
              phrases: [
                { polish: 'Skąd jesteś? (Informal)', english: 'Where are you from?' },
                { polish: 'Jestem z... (e.g., Jestem z Londynu.)', english: 'I am from...' },
                { polish: 'Skąd Pan/Pani jest? (Formal)', english: 'Where are you from? (Formal)' },
                { polish: 'Pochodzę z...', english: 'I come from...' }
              ]
            },
            {
              type: 'phrase-list',
              title: 'What do you do?',
              phrases: [
                { polish: 'Co robisz? (Informal)', english: 'What are you doing? (or about plans)' },
                { polish: 'Czym się Pan/Pani zajmuje? (Formal)', english: 'What is your occupation?' },
                { polish: 'Jestem... (e.g., Jestem nauczycielem.)', english: 'I am... (a teacher)' }
              ]
            },
            {
              type: 'info-box',
              title: 'Empolish Tip: Age Minefield',
              variant: 'tip',
              body: 'In Poland, asking about age, especially a woman\'s age, can be considered impolite. If you must ask: Czy mogę spytać, ile Pan/Pani ma lat?'
            }
          ]
        },
        {
          id: 'm1-training',
          title: 'Module 1: Training Zone',
          blocks: [
            {
              type: 'text',
              title: 'Module 1: Training Zone',
              body: 'Congratulations! Now it’s time for the most important stage: training. These exercises will help you solidify your knowledge. Remember, this isn’t a test. It’s your personal language gym.'
            },
            {
              type: 'exercise-zone',
              title: 'Training Exercises'
            }
          ]
        }
      ]
    }
  ]
};
