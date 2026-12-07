/* Motivation lines shown every 30 minutes of study on the timer.
   {name} is replaced with NAME. Add, change or remove lines freely. */
(function (root) {
  var NAME = 'Ankita';
  var LINES = [
    '{name}, half an hour done. That is real progress, not a plan. Keep going.',
    'Every minute you put in today is a mark you can collect in February, {name}.',
    '{name}, nobody remembers the easy days. They remember who kept showing up. You are showing up.',
    'Small steps, every day, {name}. That is how a whole syllabus gets done.',
    'You do not need to feel ready, {name}. You just need to keep turning pages.',
    '{name}, the topic that feels hard today will feel easy in the revision round. Stay with it.',
    'Discipline beats motivation, {name}, and you are proving it right now.',
    '{name}, one more focused stretch. Future you is already saying thank you.',
    'Hard work done quietly shows up loudly on result day, {name}.',
    '{name}, you are closer than you were 30 minutes ago. That is the whole game.',
    'Doubt is normal, {name}. Doing it anyway is what makes a topper.',
    '{name}, drink some water, stretch for a minute, then go again. You have got this.',
    'IIT Madras is setting the paper, {name}. You are setting the pace.',
    '{name}, a calm mind remembers more. Breathe, then carry on.',
    'Consistency is your superpower, {name}. Today counts.',
    '{name}, think of the day you see your GATE score. This hour is part of it.',
    'Mistakes now are free lessons, {name}. Mistakes in the exam are expensive. Keep practising.',
    '{name}, you have already done the hardest part: you started.',
    'One topic at a time, {name}. The mountain gets climbed one step at a time.',
    '{name}, your effort today is a gift to yourself in 2027.',
    'Thoda aur, {name}! Just a little more and this topic is yours.',
    '{name}, focus is a muscle. You are training it right now.',
    'Proud of you for sitting with this, {name}. Most people give up sooner.',
    '{name}, tough topics make strong rankers. Keep pushing.'
  ];
  var QUOTES = {
    name: NAME,
    pick: function (avoid) {
      var i = Math.floor(Math.random() * LINES.length);
      if (LINES.length > 1 && i === avoid) i = (i + 1) % LINES.length;
      return { i: i, text: LINES[i].replace(/\{name\}/g, NAME) };
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = QUOTES;
  else root.QUOTES = QUOTES;
})(this);
