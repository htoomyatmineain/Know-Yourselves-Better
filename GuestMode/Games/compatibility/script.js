

const mbtiTypes = ["ISTJ","ISFJ","INFJ","INTJ","ISTP","ISFP","INFP","INTP","ESTP","ESFP","ENFP","ENTP","ESTJ","ESFJ","ENFJ","ENTJ"];

const mbtiCompatibility = {
  "ISTJ": {
    "ISTJ": { percent: 80, reason: "Both responsible, structured, and reliable." },
    "ISFJ": { percent: 85, reason: "Share values, caring and practical, strong bond." },
    "INFJ": { percent: 65, reason: "ISTJ practical; INFJ reflective; need balance." },
    "INTJ": { percent: 80, reason: "Both strategic, organized, and goal-focused." },
    "ISTP": { percent: 70, reason: "ISTJ structured; ISTP independent; good compromise." },
    "ISFP": { percent: 65, reason: "ISFP emotional; ISTJ practical; adjustments needed." },
    "INFP": { percent: 65, reason: "INFP emotional; ISTJ practical; compromise needed." },
    "INTP": { percent: 60, reason: "ISTJ structured; INTP abstract; may clash." },
    "ESTP": { percent: 65, reason: "ESTP adventurous; ISTJ practical; need balance." },
    "ESFP": { percent: 60, reason: "Different approaches; ISTJ practical, ESFP spontaneous." },
    "ENFP": { percent: 60, reason: "ENFP spontaneous; ISTJ structured; adjustments needed." },
    "ENTP": { percent: 60, reason: "ENTP flexible; ISTJ structured; need compromise." },
    "ESTJ": { percent: 90, reason: "Both organized and goal-oriented; very compatible." },
    "ESFJ": { percent: 85, reason: "Both structured and caring; strong match." },
    "ENFJ": { percent: 70, reason: "ENFJ people-oriented; ISTJ task-oriented; compromise needed." },
    "ENTJ": { percent: 75, reason: "ENTJ leads; ISTJ follows; good efficiency." }
  },

  "ISFJ": {
    "ISTJ": { percent: 85, reason: "Share values, practical and caring; strong bond." },
    "ISFJ": { percent: 80, reason: "Both caring, responsible, and empathetic; harmonious." },
    "INFJ": { percent: 80, reason: "Both empathetic and reflective; good match." },
    "INTJ": { percent: 75, reason: "INTJ strategic; ISFJ practical; good pairing." },
    "ISTP": { percent: 65, reason: "ISTP independent; ISFJ caring; need compromise." },
    "ISFP": { percent: 80, reason: "ISFP creative; ISFJ stable; harmonious relationship." },
    "INFP": { percent: 85, reason: "Both caring and sensitive; compatible." },
    "INTP": { percent: 65, reason: "INTP abstract; ISFJ practical; balance needed." },
    "ESTP": { percent: 65, reason: "ESTP adventurous; ISFJ stable; compromise required." },
    "ESFP": { percent: 75, reason: "ESFP energetic; ISFJ caring; balanced pairing." },
    "ENFP": { percent: 70, reason: "ENFP energetic; ISFJ stable; need adjustment." },
    "ENTP": { percent: 65, reason: "ENTP flexible; ISFJ practical; compromise needed." },
    "ESTJ": { percent: 75, reason: "ESTJ structured; ISFJ stable; good compatibility." },
    "ESFJ": { percent: 90, reason: "Both empathetic and people-oriented; perfect match." },
    "ENFJ": { percent: 90, reason: "Both caring and social; highly compatible." },
    "ENTJ": { percent: 80, reason: "ENTJ leads; ISFJ supports; good balance." }
  },

  "INFJ": {
    "ISTJ": { percent: 65, reason: "ISTJ practical; INFJ reflective; need balance." },
    "ISFJ": { percent: 80, reason: "Both caring and responsible; strong pairing." },
    "INFJ": { percent: 80, reason: "Two INFJs share empathy and insight; harmonious." },
    "INTJ": { percent: 85, reason: "Both strategic, visionary, and goal-oriented." },
    "ISTP": { percent: 60, reason: "ISTP independent; INFJ reflective; compromise needed." },
    "ISFP": { percent: 70, reason: "ISFP adds warmth; INFJ introspective; good match." },
    "INFP": { percent: 90, reason: "Both sensitive and idealistic; excellent compatibility." },
    "INTP": { percent: 90, reason: "INFJ admires INTP’s logic; great understanding." },
    "ESTP": { percent: 65, reason: "ESTP adventurous; INFJ reflective; compromise needed." },
    "ESFP": { percent: 70, reason: "ESFP energetic; INFJ calm; balanced pairing." },
    "ENFP": { percent: 90, reason: "ENFP energy complements INFJ’s calm; excellent match." },
    "ENTP": { percent: 85, reason: "ENTP excitement; INFJ depth; good balance." },
    "ESTJ": { percent: 70, reason: "ESTJ action-oriented; INFJ reflective; compromise needed." },
    "ESFJ": { percent: 75, reason: "Both care about others; strong emotional connection." },
    "ENFJ": { percent: 95, reason: "Both empathetic and people-oriented; perfect pairing." },
    "ENTJ": { percent: 80, reason: "ENTJ leadership complements INFJ vision; compatible." }
  },

  "INTJ": {
    "ISTJ": { percent: 80, reason: "Both structured and strategic; strong match." },
    "ISFJ": { percent: 75, reason: "ISFJ practical; INTJ strategic; good balance." },
    "INFJ": { percent: 85, reason: "Both visionary and thoughtful; excellent pairing." },
    "INTJ": { percent: 85, reason: "Two INTJs share strategic thinking; compatible." },
    "ISTP": { percent: 70, reason: "ISTP flexible; INTJ strategic; adjustments needed." },
    "ISFP": { percent: 70, reason: "ISFP creative; INTJ strategic; compromise required." },
    "INFP": { percent: 75, reason: "INFP emotional; INTJ strategic; need balance." },
    "INTP": { percent: 85, reason: "INTP analytical; INTJ strategic; good synergy." },
    "ESTP": { percent: 70, reason: "ESTP adventurous; INTJ strategic; compromise needed." },
    "ESFP": { percent: 65, reason: "ESFP energetic; INTJ structured; adjustments required." },
    "ENFP": { percent: 75, reason: "ENFP spontaneous; INTJ structured; balance needed." },
    "ENTP": { percent: 80, reason: "ENTP energetic; INTJ strategic; complementary pairing." },
    "ESTJ": { percent: 85, reason: "Both organized and strategic; excellent match." },
    "ESFJ": { percent: 70, reason: "ESFJ social; INTJ structured; need balance." },
    "ENFJ": { percent: 80, reason: "ENFJ empathetic; INTJ structured; harmonious pairing." },
    "ENTJ": { percent: 90, reason: "Both leaders; highly compatible pairing." }
  },

  "ISTP": {
    "ISTJ": { percent: 70, reason: "ISTJ structured; ISTP independent; good compromise." },
    "ISFJ": { percent: 65, reason: "ISFJ caring; ISTP independent; need balance." },
    "INFJ": { percent: 60, reason: "ISTP independent; INFJ reflective; compromise needed." },
    "INTJ": { percent: 70, reason: "INTJ strategic; ISTP flexible; adjustments required." },
    "ISTP": { percent: 80, reason: "Both independent and practical; compatible." },
    "ISFP": { percent: 75, reason: "Both value independence and creativity; good match." },
    "INFP": { percent: 65, reason: "INFP emotional; ISTP practical; need compromise." },
    "INTP": { percent: 75, reason: "Both analytical and independent; strong pairing." },
    "ESTP": { percent: 85, reason: "Both adventurous and action-oriented; excellent match." },
    "ESFP": { percent: 80, reason: "ESFP energetic; ISTP independent; balanced." },
    "ENFP": { percent: 65, reason: "ENFP energetic; ISTP independent; need compromise." },
    "ENTP": { percent: 75, reason: "ENTP adventurous; ISTP independent; complementary." },
    "ESTJ": { percent: 65, reason: "ESTJ structured; ISTP independent; compromise needed." },
    "ESFJ": { percent: 60, reason: "ESFJ social; ISTP independent; adjustments required." },
    "ENFJ": { percent: 70, reason: "ENFJ empathetic; ISTP independent; balance needed." },
    "ENTJ": { percent: 75, reason: "ENTJ leads; ISTP follows; good match." }
  },

  "ISFP": {
    "ISTJ": { percent: 65, reason: "ISFP emotional; ISTJ practical; adjustments needed." },
    "ISFJ": { percent: 80, reason: "ISFP creative; ISFJ stable; harmonious relationship." },
    "INFJ": { percent: 70, reason: "ISFP warm; INFJ introspective; good match." },
    "INTJ": { percent: 70, reason: "ISFP creative; INTJ strategic; compromise needed." },
    "ISTP": { percent: 75, reason: "Both value independence and practicality; compatible." },
    "ISFP": { percent: 85, reason: "Both sensitive and creative; excellent pairing." },
    "INFP": { percent: 85, reason: "Both creative and emotional; highly compatible." },
    "INTP": { percent: 70, reason: "ISFP creative; INTP analytical; balance required." },
    "ESTP": { percent: 75, reason: "ESTP energetic; ISFP calm; complementary." },
    "ESFP": { percent: 80, reason: "Both fun-loving and social; compatible pairing." },
    "ENFP": { percent: 70, reason: "ENFP energetic; ISFP calm; balance achieved." },
    "ENTP": { percent: 70, reason: "ENTP adventurous; ISFP creative; compromise needed." },
    "ESTJ": { percent: 60, reason: "ESTJ structured; ISFP emotional; adjustments required." },
    "ESFJ": { percent: 70, reason: "ESFJ social; ISFP creative; good pairing." },
    "ENFJ": { percent: 80, reason: "ENFJ empathetic; ISFP creative; harmonious match." },
    "ENTJ": { percent: 75, reason: "ENTJ leads; ISFP supports; compatible." }
  },

  "INFP": {
    "ISTJ": { percent: 65, reason: "INFP emotional; ISTJ practical; compromise needed." },
    "ISFJ": { percent: 85, reason: "INFP sensitive; ISFJ caring; harmonious pairing." },
    "INFJ": { percent: 90, reason: "Both idealistic and emotional; excellent match." },
    "INTJ": { percent: 75, reason: "INFP emotional; INTJ strategic; balance required." },
    "ISTP": { percent: 65, reason: "INFP sensitive; ISTP practical; adjustments needed." },
    "ISFP": { percent: 85, reason: "Both creative and emotional; compatible pairing." },
    "INFP": { percent: 85, reason: "Two INFPs share values and emotions; harmonious match." },
    "INTP": { percent: 75, reason: "INFP emotional; INTP logical; balance required." },
    "ESTP": { percent: 65, reason: "ESTP adventurous; INFP sensitive; compromise needed." },
    "ESFP": { percent: 70, reason: "ESFP energetic; INFP calm; good pairing." },
    "ENFP": { percent: 85, reason: "Both energetic and idealistic; strong compatibility." },
    "ENTP": { percent: 75, reason: "ENTP energetic; INFP calm; balance needed." },
    "ESTJ": { percent: 60, reason: "ESTJ practical; INFP emotional; compromise required." },
    "ESFJ": { percent: 75, reason: "ESFJ caring; INFP sensitive; good match." },
    "ENFJ": { percent: 85, reason: "ENFJ empathetic; INFP idealistic; strong pairing." },
    "ENTJ": { percent: 70, reason: "ENTJ leads; INFP supports; adjustments needed." }
  },

  "INTP": {
    "ISTJ": { percent: 60, reason: "ISTJ structured; INTP abstract; may clash." },
    "ISFJ": { percent: 65, reason: "ISFJ caring; INTP analytical; balance required." },
    "INFJ": { percent: 90, reason: "INTP analytical; INFJ reflective; excellent pairing." },
    "INTJ": { percent: 85, reason: "INTP logical; INTJ strategic; compatible." },
    "ISTP": { percent: 75, reason: "Both independent and logical; good match." },
    "ISFP": { percent: 70, reason: "ISFP creative; INTP analytical; compromise needed." },
    "INFP": { percent: 75, reason: "INFP emotional; INTP logical; balance required." },
    "INTP": { percent: 70, reason: "Both analytical and curious; compatible pairing." },
    "ESTP": { percent: 65, reason: "ESTP adventurous; INTP analytical; compromise needed." },
    "ESFP": { percent: 60, reason: "ESFP energetic; INTP introverted; adjustments required." },
    "ENFP": { percent: 80, reason: "ENFP energetic; INTP logical; good pairing." },
    "ENTP": { percent: 85, reason: "Both love ideas and brainstorming; strong match." },
    "ESTJ": { percent: 65, reason: "ESTJ structured; INTP logical; adjustments needed." },
    "ESFJ": { percent: 60, reason: "ESFJ social; INTP introverted; compromise required." },
    "ENFJ": { percent: 75, reason: "ENFJ empathetic; INTP analytical; balance required." },
    "ENTJ": { percent: 80, reason: "ENTJ leads; INTP follows; compatible pairing." }
  },

  "ESTP": {
    "ISTJ": { percent: 65, reason: "ESTP adventurous; ISTJ practical; need balance." },
    "ISFJ": { percent: 65, reason: "ESTP energetic; ISFJ stable; compromise needed." },
    "INFJ": { percent: 65, reason: "ESTP adventurous; INFJ reflective; adjustments required." },
    "INTJ": { percent: 70, reason: "ESTP flexible; INTJ strategic; compromise needed." },
    "ISTP": { percent: 85, reason: "Both adventurous and action-oriented; excellent match." },
    "ISFP": { percent: 75, reason: "ESTP energetic; ISFP calm; complementary." },
    "INFP": { percent: 65, reason: "ESTP adventurous; INFP sensitive; compromise needed." },
    "INTP": { percent: 65, reason: "ESTP energetic; INTP analytical; need balance." },
    "ESTP": { percent: 80, reason: "Both energetic and outgoing; strong match." },
    "ESFP": { percent: 90, reason: "Both love fun and spontaneity; perfect match." },
    "ENFP": { percent: 85, reason: "ENFP energy complements ESTP’s adventurous side; excellent pairing." },
    "ENTP": { percent: 85, reason: "Both love excitement and challenges; highly compatible." },
    "ESTJ": { percent: 75, reason: "ESTJ structured; ESTP adventurous; need compromise." },
    "ESFJ": { percent: 70, reason: "ESFJ social; ESTP adventurous; adjustments required." },
    "ENFJ": { percent: 75, reason: "ENFJ empathetic; ESTP energetic; good pairing." },
    "ENTJ": { percent: 80, reason: "ENTJ leads; ESTP energetic; strong match." }
  },

  "ESFP": {
    "ISTJ": { percent: 60, reason: "ESFP spontaneous; ISTJ practical; adjustments needed." },
    "ISFJ": { percent: 75, reason: "ESFP energetic; ISFJ stable; balanced pairing." },
    "INFJ": { percent: 70, reason: "ESFP energetic; INFJ reflective; compromise needed." },
    "INTJ": { percent: 65, reason: "ESFP lively; INTJ structured; adjustments required." },
    "ISTP": { percent: 80, reason: "ESFP social; ISTP independent; complementary match." },
    "ISFP": { percent: 80, reason: "Both fun-loving and creative; compatible." },
    "INFP": { percent: 70, reason: "ESFP energetic; INFP sensitive; balance needed." },
    "INTP": { percent: 60, reason: "ESFP outgoing; INTP introverted; adjustments needed." },
    "ESTP": { percent: 90, reason: "Both adventurous and energetic; perfect match." },
    "ESFP": { percent: 85, reason: "Both outgoing and fun-loving; highly compatible." },
    "ENFP": { percent: 90, reason: "Both social and energetic; excellent pairing." },
    "ENTP": { percent: 85, reason: "ESFP lively; ENTP adventurous; great match." },
    "ESTJ": { percent: 70, reason: "ESTJ structured; ESFP spontaneous; compromise needed." },
    "ESFJ": { percent: 85, reason: "Both caring and social; harmonious match." },
    "ENFJ": { percent: 85, reason: "ENFJ empathetic; ESFP lively; strong pairing." },
    "ENTJ": { percent: 75, reason: "ENTJ leads; ESFP energetic; balance required." }
  },

  "ENFP": {
    "ISTJ": { percent: 60, reason: "ENFP spontaneous; ISTJ structured; adjustments needed." },
    "ISFJ": { percent: 70, reason: "ENFP energetic; ISFJ caring; compromise needed." },
    "INFJ": { percent: 90, reason: "ENFP energetic; INFJ reflective; excellent pairing." },
    "INTJ": { percent: 75, reason: "ENFP spontaneous; INTJ strategic; balance required." },
    "ISTP": { percent: 65, reason: "ENFP lively; ISTP independent; compromise needed." },
    "ISFP": { percent: 70, reason: "ENFP energetic; ISFP calm; balanced pairing." },
    "INFP": { percent: 85, reason: "Both idealistic and energetic; strong compatibility." },
    "INTP": { percent: 80, reason: "ENFP energetic; INTP logical; good balance." },
    "ESTP": { percent: 85, reason: "ENFP adventurous; ESTP energetic; excellent match." },
    "ESFP": { percent: 90, reason: "Both social and lively; highly compatible." },
    "ENFP": { percent: 85, reason: "Two ENFPs share energy and spontaneity; strong match." },
    "ENTP": { percent: 85, reason: "ENFP lively; ENTP adventurous; complementary pairing." },
    "ESTJ": { percent: 65, reason: "ESTJ structured; ENFP energetic; compromise needed." },
    "ESFJ": { percent: 75, reason: "ESFJ caring; ENFP lively; balanced pairing." },
    "ENFJ": { percent: 90, reason: "ENFJ empathetic; ENFP energetic; excellent match." },
    "ENTJ": { percent: 80, reason: "ENTJ leads; ENFP energetic; good pairing." }
  },

  "ENTP": {
    "ISTJ": { percent: 60, reason: "ENTP flexible; ISTJ structured; adjustments required." },
    "ISFJ": { percent: 65, reason: "ENTP adventurous; ISFJ practical; compromise needed." },
    "INFJ": { percent: 85, reason: "ENTP excitement; INFJ depth; good balance." },
    "INTJ": { percent: 80, reason: "ENTP energetic; INTJ strategic; complementary pairing." },
    "ISTP": { percent: 75, reason: "ENTP adventurous; ISTP independent; strong match." },
    "ISFP": { percent: 70, reason: "ENTP adventurous; ISFP creative; compromise needed." },
    "INFP": { percent: 75, reason: "ENTP energetic; INFP calm; balance required." },
    "INTP": { percent: 85, reason: "Both love ideas and brainstorming; strong match." },
    "ESTP": { percent: 85, reason: "Both adventurous and energetic; excellent pairing." },
    "ESFP": { percent: 85, reason: "ENTP lively; ESFP energetic; great match." },
    "ENFP": { percent: 85, reason: "ENTP adventurous; ENFP lively; complementary pairing." },
    "ENTP": { percent: 80, reason: "Two ENTPs share ideas and excitement; compatible." },
    "ESTJ": { percent: 70, reason: "ESTJ structured; ENTP energetic; compromise required." },
    "ESFJ": { percent: 70, reason: "ESFJ social; ENTP adventurous; adjustments needed." },
    "ENFJ": { percent: 80, reason: "ENFJ empathetic; ENTP energetic; good pairing." },
    "ENTJ": { percent: 85, reason: "Both leaders; strong synergy; highly compatible." }
  },

  "ESTJ": {
    "ISTJ": { percent: 90, reason: "Both organized and goal-oriented; very compatible." },
    "ISFJ": { percent: 75, reason: "ESTJ structured; ISFJ stable; good compatibility." },
    "INFJ": { percent: 70, reason: "ESTJ action-oriented; INFJ reflective; compromise needed." },
    "INTJ": { percent: 85, reason: "Both organized and strategic; excellent match." },
    "ISTP": { percent: 65, reason: "ESTJ structured; ISTP independent; compromise needed." },
    "ISFP": { percent: 60, reason: "ESTJ structured; ISFP emotional; adjustments required." },
    "INFP": { percent: 60, reason: "ESTJ practical; INFP emotional; compromise required." },
    "INTP": { percent: 65, reason: "ESTJ structured; INTP logical; adjustments needed." },
    "ESTP": { percent: 75, reason: "ESTJ structured; ESTP adventurous; need compromise." },
    "ESFP": { percent: 70, reason: "ESTJ structured; ESFP spontaneous; compromise needed." },
    "ENFP": { percent: 65, reason: "ESTJ practical; ENFP energetic; adjustments required." },
    "ENTP": { percent: 70, reason: "ESTJ structured; ENTP flexible; compromise needed." },
    "ESTJ": { percent: 90, reason: "Two ESTJs share goals and organization; excellent match." },
    "ESFJ": { percent: 85, reason: "Both organized and social; strong pairing." },
    "ENFJ": { percent: 80, reason: "ENFJ empathetic; ESTJ organized; balanced match." },
    "ENTJ": { percent: 90, reason: "Both leaders; highly compatible pairing." }
  },

  "ESFJ": {
    "ISTJ": { percent: 85, reason: "Both structured and caring; strong match." },
    "ISFJ": { percent: 90, reason: "Both empathetic and people-oriented; perfect match." },
    "INFJ": { percent: 75, reason: "Both care about others; strong emotional connection." },
    "INTJ": { percent: 70, reason: "ESFJ social; INTJ structured; need balance." },
    "ISTP": { percent: 60, reason: "ESFJ social; ISTP independent; adjustments required." },
    "ISFP": { percent: 70, reason: "ESFJ social; ISFP creative; good pairing." },
    "INFP": { percent: 75, reason: "ESFJ caring; INFP sensitive; good match." },
    "INTP": { percent: 60, reason: "ESFJ social; INTP introverted; compromise needed." },
    "ESTP": { percent: 70, reason: "ESFJ social; ESTP adventurous; adjustments needed." },
    "ESFP": { percent: 85, reason: "Both caring and social; harmonious match." },
    "ENFP": { percent: 75, reason: "ESFJ social; ENFP lively; balanced pairing." },
    "ENTP": { percent: 70, reason: "ESFJ caring; ENTP adventurous; adjustments needed." },
    "ESTJ": { percent: 85, reason: "Both organized and social; strong pairing." },
    "ESFJ": { percent: 90, reason: "Two ESFJs share empathy and social skills; perfect match." },
    "ENFJ": { percent: 90, reason: "Both people-oriented and empathetic; perfect pairing." },
    "ENTJ": { percent: 80, reason: "ENTJ leads; ESFJ supports; good balance." }
  },

  "ENFJ": {
    "ISTJ": { percent: 70, reason: "ENFJ people-oriented; ISTJ task-oriented; compromise needed." },
    "ISFJ": { percent: 90, reason: "Both caring and social; highly compatible." },
    "INFJ": { percent: 95, reason: "Both empathetic and people-oriented; perfect pairing." },
    "INTJ": { percent: 80, reason: "ENFJ empathetic; INTJ structured; harmonious pairing." },
    "ISTP": { percent: 70, reason: "ENFJ empathetic; ISTP independent; balance needed." },
    "ISFP": { percent: 80, reason: "ENFJ empathetic; ISFP creative; harmonious match." },
    "INFP": { percent: 85, reason: "ENFJ empathetic; INFP idealistic; strong pairing." },
    "INTP": { percent: 75, reason: "ENFJ empathetic; INTP analytical; balance required." },
    "ESTP": { percent: 75, reason: "ENFJ empathetic; ESTP energetic; good pairing." },
    "ESFP": { percent: 85, reason: "ENFJ empathetic; ESFP lively; strong match." },
    "ENFP": { percent: 90, reason: "ENFJ empathetic; ENFP energetic; excellent match." },
    "ENTP": { percent: 80, reason: "ENFJ empathetic; ENTP energetic; good pairing." },
    "ESTJ": { percent: 80, reason: "ENFJ empathetic; ESTJ organized; balanced match." },
    "ESFJ": { percent: 90, reason: "Both people-oriented and empathetic; perfect pairing." },
    "ENFJ": { percent: 95, reason: "Two ENFJs share empathy and leadership; perfect match." },
    "ENTJ": { percent: 85, reason: "ENTJ leads; ENFJ supports; highly compatible." }
  },

  "ENTJ": {
    "ISTJ": { percent: 75, reason: "ENTJ leads; ISTJ follows; good efficiency." },
    "ISFJ": { percent: 80, reason: "ENTJ leads; ISFJ supports; good balance." },
    "INFJ": { percent: 80, reason: "ENTJ leadership complements INFJ vision; compatible." },
    "INTJ": { percent: 90, reason: "Both leaders; highly compatible pairing." },
    "ISTP": { percent: 75, reason: "ENTJ leads; ISTP follows; good match." },
    "ISFP": { percent: 75, reason: "ENTJ leads; ISFP supports; compatible." },
    "INFP": { percent: 70, reason: "ENTJ leads; INFP supports; adjustments needed." },
    "INTP": { percent: 80, reason: "ENTJ leads; INTP follows; compatible pairing." },
    "ESTP": { percent: 80, reason: "ENTJ leads; ESTP energetic; strong match." },
    "ESFP": { percent: 75, reason: "ENTJ leads; ESFP energetic; balance required." },
    "ENFP": { percent: 80, reason: "ENTJ leads; ENFP energetic; good pairing." },
    "ENTP": { percent: 85, reason: "Both leaders; strong synergy; highly compatible." },
    "ESTJ": { percent: 90, reason: "Both leaders; highly compatible pairing." },
    "ESFJ": { percent: 80, reason: "ENTJ leads; ESFJ supports; good balance." },
    "ENFJ": { percent: 85, reason: "ENTJ leads; ENFJ supports; highly compatible." },
    "ENTJ": { percent: 90, reason: "Two ENTJs share leadership and goals; perfect match." }
  }
};

/* ===== Populate selects ===== */
const type1Select = document.getElementById("type1Select");
const type2Select = document.getElementById("type2Select");

mbtiTypes.forEach(type => {
  const o1 = document.createElement("option");
  o1.value = type; o1.textContent = type;
  type1Select.appendChild(o1);

  const o2 = document.createElement("option");
  o2.value = type; o2.textContent = type;
  type2Select.appendChild(o2);
});

/* ===== Compatibility check ===== */
const checkBtn = document.getElementById("checkBtn");
const resultDiv = document.getElementById("result");

checkBtn.addEventListener("click", () => {
  const type1 = type1Select.value;
  const type2 = type2Select.value;

  if (!type1 || !type2) {
    resultDiv.textContent = "Please select both MBTI types.";
    return;
  }

  const row = mbtiCompatibility[type1];
  const data = row ? row[type2] : null;

  if (data) {
    resultDiv.innerHTML = `
      <div style="font-size:30px; font-weight:700;">
        <span>${type1}</span> <span style="color:#ef4444; margin:0 8px;">❤</span> <span>${type2}</span>
      </div>
      <div style="margin-top:10px;">Compatibility: <strong>${data.percent}%</strong></div>
      <div style="margin-top:6px; opacity:.9;">${data.reason}</div>
    `;
  } else {
    resultDiv.textContent = "No compatibility data available for these types.";
  }
});

    let savedPrevDisabled = null;
    let savedNextDisabled = null;

    // toggle function
    function openSettings() {
      settingsBox.style.display = 'flex';
      settingsBox.setAttribute('aria-hidden', 'false');
      
      if (prevButton) { savedPrevDisabled = prevButton.disabled; prevButton.disabled = true; }
      if (nextButton) { savedNextDisabled = nextButton.disabled; nextButton.disabled = true; }
    }
    function closeSettingsBox() {
      settingsBox.style.display = 'none';
      settingsBox.setAttribute('aria-hidden', 'true');
      if (prevButton && savedPrevDisabled !== null) prevButton.disabled = savedPrevDisabled;
      if (nextButton && savedNextDisabled !== null) nextButton.disabled = savedNextDisabled;
    }
    function toggleSettings() {
      if (settingsBox.style.display === 'flex') closeSettingsBox();
      else openSettings();
    }

  
    settingsBtn && settingsBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleSettings(); });
    closeSettings && closeSettings.addEventListener('click', (e) => { e.stopPropagation(); closeSettingsBox(); });

  
    document.addEventListener('click', (e) => {
      if (settingsBox.style.display !== 'flex') return;
      if (!settingsBox.contains(e.target) && !settingsBtn.contains(e.target)) closeSettingsBox();
    });

  
    settingsBox.addEventListener('click', (e) => e.stopPropagation());

    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && settingsBox.style.display === 'flex') closeSettingsBox();
    });

    
    if (darkModeToggle) {
      darkModeToggle.addEventListener('change', (e) => {
        const on = !!e.target.checked;
        document.body.classList.toggle('dark', on);
        try { localStorage.setItem(DARK_KEY, on ? '1' : '0'); } catch (err) {}
      });
    }

    if (HOME_BTN) {
      HOME_BTN.addEventListener('click', () => {
        
        document.dispatchEvent(new CustomEvent('settings:home'));
      });
    }

   
    window.settingsUpdatePageStatus = function(index, status) {

      const btn = pageNumbers && pageNumbers.children[index];
      if (!btn) return;
      btn.classList.remove('correct', 'wrong', 'unanswered', 'active');
      if (status === 'correct') btn.classList.add('correct');
      else if (status === 'wrong') btn.classList.add('wrong');
      else if (status === 'active') btn.classList.add('active');
      else btn.classList.add('unanswered');
    };

