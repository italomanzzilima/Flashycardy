-- Seed example decks for the specified user.
-- Existing decks with the same title are left unchanged.
WITH seed_decks(title, description) AS (
  VALUES
    ('Japanese Words', 'Learn Japanese vocabulary from English.'),
    ('Brazilian History', 'Questions and answers about Brazilian history.')
),
inserted_decks AS (
  INSERT INTO "decks" ("title", "description", "userId", "createdAt")
  SELECT s.title, s.description, 'user_3NpUtNH0jcOT6ANG5yEj94lQxv2',
         floor(extract(epoch FROM current_timestamp))::integer
  FROM seed_decks s
  WHERE NOT EXISTS (
    SELECT 1 FROM "decks" d
    WHERE d."userId" = 'user_3NpUtNH0jcOT6ANG5yEj94lQxv2'
      AND d."title" = s.title
  )
  RETURNING "id", "title"
),
seed_cards(deck_title, front, back) AS (
  VALUES
    ('Japanese Words', 'Hello', 'こんにちは (konnichiwa)'),
    ('Japanese Words', 'Thank you', 'ありがとう (arigatō)'),
    ('Japanese Words', 'Yes', 'はい (hai)'),
    ('Japanese Words', 'No', 'いいえ (iie)'),
    ('Japanese Words', 'Excuse me / I am sorry', 'すみません (sumimasen)'),
    ('Japanese Words', 'Water', '水 (mizu)'),
    ('Japanese Words', 'Food', '食べ物 (tabemono)'),
    ('Japanese Words', 'Book', '本 (hon)'),
    ('Japanese Words', 'Teacher', '先生 (sensei)'),
    ('Japanese Words', 'Student', '学生 (gakusei)'),
    ('Japanese Words', 'Cat', '猫 (neko)'),
    ('Japanese Words', 'Dog', '犬 (inu)'),
    ('Japanese Words', 'Mountain', '山 (yama)'),
    ('Japanese Words', 'Today', '今日 (kyō)'),
    ('Japanese Words', 'Where?', 'どこ (doko)'),
    ('Brazilian History', 'In what year did Pedro Álvares Cabral arrive in Brazil?', '1500.'),
    ('Brazilian History', 'Which country colonized Brazil?', 'Portugal.'),
    ('Brazilian History', 'What was the first capital of colonial Brazil?', 'Salvador, established as the colonial capital in 1549.'),
    ('Brazilian History', 'When was Brazil proclaimed independent from Portugal?', 'September 7, 1822.'),
    ('Brazilian History', 'Who was the first emperor of Brazil?', 'Dom Pedro I.'),
    ('Brazilian History', 'What was the Inconfidência Mineira?', 'A failed 1789 movement seeking independence from Portuguese rule in Minas Gerais.'),
    ('Brazilian History', 'Who was Tiradentes?', 'Joaquim José da Silva Xavier, a participant in the Inconfidência Mineira.'),
    ('Brazilian History', 'What did the Lei Áurea do?', 'It abolished slavery in Brazil on May 13, 1888.'),
    ('Brazilian History', 'Who signed the Lei Áurea?', 'Princess Isabel, acting as regent.'),
    ('Brazilian History', 'When was the Brazilian Republic proclaimed?', 'November 15, 1889.'),
    ('Brazilian History', 'Who was the first president of Brazil?', 'Deodoro da Fonseca.'),
    ('Brazilian History', 'What was the name of the settlement associated with Zumbi?', 'Quilombo dos Palmares.'),
    ('Brazilian History', 'When did Brasília become Brazil’s capital?', 'April 21, 1960.'),
    ('Brazilian History', 'Which president launched the construction of Brasília?', 'Juscelino Kubitschek.'),
    ('Brazilian History', 'In what year did Brazil’s current constitution take effect?', '1988.')
)
INSERT INTO "cards" ("front", "back", "deckId")
SELECT c.front, c.back, d."id"
FROM seed_cards c
JOIN inserted_decks d ON d."title" = c.deck_title;
