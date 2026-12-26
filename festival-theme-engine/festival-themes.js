/* Colours, particle effect, header decoration and greetings for each festival. */
(function () {
  const T = (name, icon, c1, c2, fx, head, en, ta, hi) => ({ name, icon, c1, c2, fx, head, en, ta, hi });
  window.FESTIVAL_THEMES = {
    christmas: T("Christmas", "🎄", "#b91c1c", "#166534", "snow", "lights", "Merry Christmas! May your holidays sparkle with joy and happiness.", "இனிய கிறிஸ்துமஸ் நல்வாழ்த்துகள்!", "क्रिसमस की शुभकामनाएँ!"),
    newyear: T("New Year", "🎆", "#1e1b4b", "#6b21a8", "fireworks", "lights", "Happy New Year! Wishing you happiness, success and wonderful new beginnings.", "இனிய புத்தாண்டு நல்வாழ்த்துகள்!", "नव वर्ष की शुभकामनाएँ!"),
    bhogi: T("Bhogi", "🔥", "#9a3412", "#b45309", "embers", "toran", "Happy Bhogi! Out with the old, in with the new.", "இனிய போகி நல்வாழ்த்துகள்!", "भोगी की शुभकामनाएँ!"),
    pongal: T("Pongal", "🌾", "#92400e", "#3f6212", "petals", "toran", "Happy Pongal! Celebrating prosperity, gratitude and the joy of harvest.", "இனிய பொங்கல் நல்வாழ்த்துகள்!", "पोंगल की शुभकामनाएँ!"),
    republic: T("Republic Day", "🇮🇳", "#9a3412", "#166534", "tricolour", "tricolour", "Happy Republic Day! Celebrating the spirit of democracy, unity and freedom.", "இனிய குடியரசு தின நல்வாழ்த்துகள்!", "गणतंत्र दिवस की शुभकामनाएँ!"),
    independence: T("Independence Day", "🇮🇳", "#9a3412", "#166534", "tricolour", "tricolour", "Happy Independence Day! Honouring freedom and those who won it.", "இனிய சுதந்திர தின நல்வாழ்த்துகள்!", "स्वतंत्रता दिवस की शुभकामनाएँ!"),
    gandhi: T("Gandhi Jayanti", "🕊️", "#57534e", "#3f6212", "petals", "tricolour", "Gandhi Jayanti: remembering truth and non-violence.", "காந்தி ஜெயந்தி நல்வாழ்த்துகள்!", "गांधी जयंती की शुभकामनाएँ!"),
    shivaratri: T("Maha Shivaratri", "🕉️", "#1e1b4b", "#3730a3", "stars", "none", "Happy Maha Shivaratri!", "இனிய மகா சிவராத்திரி நல்வாழ்த்துகள்!", "महाशिवरात्रि की शुभकामनाएँ!"),
    eid: T("Eid", "🌙", "#064e3b", "#115e59", "stars", "none", "Eid Mubarak!", "ஈத் முபாரக்!", "ईद मुबारक!"),
    holi: T("Holi", "🎨", "#be185d", "#c2410c", "gulal", "none", "Happy Holi! May your life be full of colour.", "இனிய ஹோலி நல்வாழ்த்துகள்!", "होली की शुभकामनाएँ!"),
    tamilnewyear: T("Tamil New Year", "🌸", "#854d0e", "#9d174d", "petals", "toran", "Happy Tamil New Year!", "இனிய தமிழ் புத்தாண்டு நல்வாழ்த்துகள்!", "तमिल नव वर्ष की शुभकामनाएँ!"),
    aadi: T("Aadi Perukku", "🌊", "#075985", "#115e59", "petals", "toran", "Happy Aadi Perukku!", "இனிய ஆடிப்பெருக்கு நல்வாழ்த்துகள்!", "आडि पेरुक्कू की शुभकामनाएँ!"),
    rakhi: T("Raksha Bandhan", "🧵", "#9f1239", "#6d28d9", "petals", "toran", "Happy Raksha Bandhan!", "இனிய ரக்ஷா பந்தன் நல்வாழ்த்துகள்!", "रक्षा बंधन की शुभकामनाएँ!"),
    ganesh: T("Ganesh Chaturthi", "🌺", "#9a3412", "#854d0e", "petals", "toran", "Happy Vinayagar Chathurthi!", "இனிய விநாயகர் சதுர்த்தி நல்வாழ்த்துகள்!", "गणेश चतुर्थी की शुभकामनाएँ!"),
    onam: T("Onam", "🌼", "#9a3412", "#166534", "petals", "toran", "Happy Onam!", "இனிய ஓணம் நல்வாழ்த்துகள்!", "ओणम की शुभकामनाएँ!"),
    navaratri: T("Navaratri", "🪔", "#9f1239", "#854d0e", "petals", "lights", "Happy Navaratri!", "இனிய நவராத்திரி நல்வாழ்த்துகள்!", "नवरात्रि की शुभकामनाएँ!"),
    ayudha: T("Ayudha Puja", "🌺", "#9a3412", "#7f1d1d", "petals", "toran", "Happy Ayudha Puja!", "இனிய ஆயுத பூஜை நல்வாழ்த்துகள்!", "आयुध पूजा की शुभकामनाएँ!"),
    saraswati: T("Saraswati Puja", "📖", "#3730a3", "#854d0e", "petals", "toran", "Happy Saraswati Puja and Vijayadasami!", "இனிய சரஸ்வதி பூஜை, விஜயதசமி நல்வாழ்த்துகள்!", "सरस्वती पूजा और विजयदशमी की शुभकामनाएँ!"),
    diwali: T("Deepavali", "🪔", "#581c87", "#92400e", "fireworks", "toran", "Happy Diwali! May the festival of lights bring happiness, prosperity and peace.", "இனிய தீபாவளி நல்வாழ்த்துகள்!", "दीपावली की शुभकामनाएँ!"),
    karthigai: T("Karthigai Deepam", "🔥", "#7c2d12", "#991b1b", "embers", "toran", "Happy Karthigai Deepam!", "இனிய கார்த்திகை தீபம் நல்வாழ்த்துகள்!", "कार्तिगई दीपम की शुभकामनाएँ!")
  };
})();
