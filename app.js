const VERDICTS = {
  text: [
    {
      badge: "💅 PETTY LEVEL: 94%",
      title: "Leave them on delivered for 4 more hours. ⏳",
      reason: "They took 6 business days to reply last time. Basic mathematical fairness requires you to marinate in silence. 🧘‍♀️"
    },
    {
      badge: "😈 CHAOTIC HONESTY",
      title: "Reply immediately with a single thumbs-up emoji. 👍",
      reason: "Nothing says 'I saw this and chose peace over explaining myself' quite like a microscopic 👍."
    },
    {
      badge: "🎭 FAKE BUSY PROTOCOL",
      title: "Send 'Omg just seeing this!! 😱' tomorrow morning.",
      reason: "Even though you have been holding your phone continuously since Tuesday. 📱👀"
    },
    {
      badge: "😇 MATURE ENDING (RARE)",
      title: "Just reply nicely right now. ✨",
      reason: "Plot twist: you are actually a functional adult today. Enjoy this brief moment of moral superiority. 🏆"
    }
  ],
  food: [
    {
      badge: "🥬 KITCHEN DENIAL",
      title: "Order the food. Do not look at the groceries. 🛵🍔",
      reason: "Those vegetables in your fridge are now decorative houseplants. Protect your mental health and tap checkout. 🪴"
    },
    {
      badge: "🏦 BANK ACCOUNT INTERVENTION",
      title: "Cook the rice at home. 🍚🍳",
      reason: "You literally have food at home, and delivery fees right now cost more than a small plot of land. 💸"
    },
    {
      badge: "🧮 DELULU MATH",
      title: "Order takeout—it's practically free. 🍕✨",
      reason: "If you don't wash any pots tonight, you save water, soap, and emotional energy. Net profit. 📈"
    }
  ],
  outing: [
    {
      badge: "🛌 CANCEL CULTURE (SELF-CARE EDITION)",
      title: "Cancel and stay in your pajamas. 🧸🍵",
      reason: "Deep down you wanted them to cancel first so you wouldn't look like the villain. Be brave. Send the 'Something came up 😅' text."
    },
    {
      badge: "💃 MAIN CHARACTER MANDATE",
      title: "Get dressed and go for 90 minutes. ✨📸",
      reason: "Your outfit is too good to waste on your bedroom mirror, even if you leave early without saying goodbye. 🚪💨"
    },
    {
      badge: "⏰ STRATEGIC DELAY",
      title: "Say 'I'm 10 minutes away' while still on your bed. 🛏️",
      reason: "Classic time-zone flexibility. You'll get there when destiny allows. 🧭"
    }
  ],
  sleep: [
    {
      badge: "🤡 TOMORROW'S PROBLEM",
      title: "Watch two more episodes. 🍿📺",
      reason: "Tomorrow-You loves functioning on 4 hours of sleep and pure regret. Let them handle it. ☕💀"
    },
    {
      badge: "🚨 EMERGENCY SHUTDOWN",
      title: "Put the phone face-down immediately. 📵😴",
      reason: "You are not going to solve your entire life at 1:47 AM. Go to sleep. 🌙"
    }
  ],
  money: [
    {
      badge: "🛍️ FINANCIAL DELUSION",
      title: "Buy it. You survived this week. 💳✨",
      reason: "Is it in the budget? No. Will holding a tiny package from a delivery rider heal your soul for 14 minutes? Yes. 📦💖"
    },
    {
      badge: "🧊 CART ABANDONMENT",
      title: "Close the tab and drink a glass of water. 🥤",
      reason: "You don't actually want it—you're just bored and avoiding an email. 💻🙈"
    }
  ],
  custom: [
    {
      badge: "🎬 UNIVERSE VERDICT",
      title: "Do it for the plot. 🔥",
      reason: "If it works out, you're a genius. If it goes sideways, it becomes a hilarious story for the group chat. 😂📲"
    },
    {
      badge: "🛑 HARD PASS",
      title: "Pretend you never even thought of this. 🚶‍♀️💨",
      reason: "Walk away slowly and protect your peace. 🕊️"
    },
    {
      badge: "💤 DELAY TACTIC",
      title: "Take a nap first and decide afterward. 🛌✨",
      reason: "Never make bold decisions while hungry, tired, or mildly annoyed. 🍪"
    }
  ]
};

const dilemmaSelect = document.getElementById("dilemma-select");
const customInput = document.getElementById("custom-input");
const spinBtn = document.getElementById("spin-btn");
const wheel = document.getElementById("wheel");
const verdictBox = document.getElementById("verdict-box");

let currentRotation = 0;

dilemmaSelect.addEventListener("change", () => {
  customInput.classList.toggle("hidden", dilemmaSelect.value !== "custom");
});

spinBtn.addEventListener("click", () => {
  const category = dilemmaSelect.value;
  const pool = VERDICTS[category];
  const pick = pool[Math.floor(Math.random() * pool.length)];

  spinBtn.disabled = true;
  verdictBox.classList.add("hidden");

  const extraSpin = 1080 + Math.floor(Math.random() * 720);
  currentRotation += extraSpin;
  wheel.style.transform = `rotate(${currentRotation}deg)`;

  setTimeout(() => {
    document.getElementById("verdict-badge").textContent = pick.badge;
    document.getElementById("verdict-title").textContent = pick.title;
    document.getElementById("verdict-reason").textContent = pick.reason;
    verdictBox.classList.remove("hidden");
    spinBtn.disabled = false;
  }, 2450);
});
