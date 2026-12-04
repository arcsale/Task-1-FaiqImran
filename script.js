// Learn More button - courses tak scroll kare
const learnMoreBtn = document.querySelector('.hero button');
const grid = document.querySelector('.content-grid');

learnMoreBtn.addEventListener('click', function () {
  grid.scrollIntoView({ behavior: 'smooth' });
});

// View Courses button - filters tak scroll kare
const viewCoursesBtn = document.querySelector('.hero button.secondary');
const filtersSection = document.querySelector('.filters');

viewCoursesBtn.addEventListener('click', function () {
  filtersSection.scrollIntoView({ behavior: 'smooth' });
});

// Join Now button - registration form modal khole
const joinBtn = document.querySelector('nav button');
const joinModal = document.querySelector('#join-modal');
const modalClose = document.querySelector('#modal-close');
const joinForm = document.querySelector('#join-form');
const joinSuccess = document.querySelector('#join-success');

if (joinBtn && joinModal) {
  joinBtn.addEventListener('click', function () {
    if (joinForm) {
      joinForm.style.display = 'block';
    }
    if (joinSuccess) {
      joinSuccess.style.display = 'none';
      joinSuccess.classList.remove('show-congrats');
    }
    joinModal.classList.add('open');
  });
}

if (modalClose && joinModal) {
  modalClose.addEventListener('click', function () {
    joinModal.classList.remove('open');
  });
}

if (joinModal) {
  joinModal.addEventListener('click', function (event) {
    if (event.target === joinModal) {
      joinModal.classList.remove('open');
    }
  });
}

// Confetti - register hote hi 2 second ke liye rang phaten
function launchConfetti() {
  const container = document.querySelector('#confetti-container');
  if (!container) {
    return;
  }
  const colors = ['#A5956F', '#A0D4E0', '#FFC107', '#FF6B6B', '#4CAF50', '#9C27B0', '#FF9800', '#2196F3'];
  container.innerHTML = '';

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = (Math.random() * 0.3) + 's';
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (10 + Math.random() * 8) + 'px';
    if (Math.random() > 0.5) {
      piece.style.borderRadius = '50%';
    }
    container.appendChild(piece);
  }

  setTimeout(function () {
    container.innerHTML = '';
  }, 2300);
}

const courseIds = {
  'HTML5 Fundamentals': 1,
  'CSS3 & Responsive Design': 2,
  'JavaScript Essentials': 3,
  'Flexbox & Grid Mastery': 4,
  'DOM & Interactivity': 5,
  'Responsive Portfolio Project': 6
};

if (joinForm && joinSuccess && joinModal) {
  joinForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    const userName = document.querySelector('#join-name').value.trim();
    const emailEl = document.querySelector('#join-email');
    const phoneEl = document.querySelector('#join-phone');
    const userEmail = emailEl ? emailEl.value.trim() : '';
    const userPhone = phoneEl ? phoneEl.value.trim() : '';
    const courseSelect = document.querySelector('#join-course');
    const courseValue = courseSelect.value;
    const courseId = Number(courseValue) || courseIds[courseValue] || courseIds[courseSelect.options[courseSelect.selectedIndex].text];
    const courseName = courseSelect.options[courseSelect.selectedIndex].text;

    try {
      const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: userName, email: userEmail, phone: userPhone, courseId: courseId })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Registration failed');
        return;
      }

      joinSuccess.textContent = 'Congratulations, ' + userName + '! You have registered for ' + courseName + '.';
      joinForm.style.display = 'none';
      joinSuccess.style.display = 'block';
      joinSuccess.classList.add('show-congrats');
      launchConfetti();
      joinForm.reset();
    } catch (err) {
      alert('Server se connect nahi ho raha. Check karo ke node server.js chal raha hai.');
    }
  });
}

// Filter buttons - All / HTML / CSS / JavaScript
const filterButtons = document.querySelectorAll('.filter-buttons button');
const cards = document.querySelectorAll('.content-grid article');

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterButtons.forEach(function (b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    cards.forEach(function (card) {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Course card par click - highlight ho jaye
cards.forEach(function (card) {
  card.addEventListener('click', function () {
    card.classList.toggle('selected');
  });
});

// Enroll Now button - course ka naam dikhaye
const enrollButtons = document.querySelectorAll('.content-grid article button');

enrollButtons.forEach(function (btn) {
  btn.addEventListener('click', function (event) {
    event.stopPropagation();
    const courseName = btn.parentElement.querySelector('h3').textContent;
    alert('You selected: ' + courseName);
  });
});

// Live counting - stats dikhte hi 0 se count kare
const statNumbers = document.querySelectorAll('.stats strong');
const meterFills = document.querySelectorAll('.meter-fill');

function animateCount(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const suffix = el.getAttribute('data-suffix') || '';
  let current = 0;
  const step = target / 60;

  function update() {
    current += step;
    if (current >= target) {
      el.textContent = target + suffix;
    } else {
      el.textContent = Math.floor(current) + suffix;
      requestAnimationFrame(update);
    }
  }
  update();
}

const statsObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      statNumbers.forEach(animateCount);
      meterFills.forEach(function (fill) {
        fill.style.width = '100%';
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Nav active switch - jis link par click karo, white pill wahi jaye
const navLinks = document.querySelectorAll('nav a:not(.logo)');

navLinks.forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();

    navLinks.forEach(function (l) {
      l.classList.remove('active');
    });
    link.classList.add('active');

    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Category pills - click karne par courses filter karein
const categoryPills = document.querySelectorAll('.category-pills button');

categoryPills.forEach(function (pill) {
  pill.addEventListener('click', function () {
    const filter = pill.getAttribute('data-filter');

    filterButtons.forEach(function (b) {
      if (b.getAttribute('data-filter') === filter) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });

    cards.forEach(function (card) {
      if (card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });

    document.querySelector('.filters').scrollIntoView({ behavior: 'smooth' });
  });
});

// About CTA button
const aboutCta = document.querySelector('.about-cta');
if (aboutCta) {
  aboutCta.addEventListener('click', function () {
    document.querySelector('.filters').scrollIntoView({ behavior: 'smooth' });
  });
}

// Star rating - click par stars gold ho jayen
const starButtons = document.querySelectorAll('.stars button');
let selectedRating = 0;

starButtons.forEach(function (star) {
  star.addEventListener('click', function () {
    selectedRating = parseInt(star.getAttribute('data-rating'));
    starButtons.forEach(function (s) {
      if (parseInt(s.getAttribute('data-rating')) <= selectedRating) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
  });
});

// Feedback form - submit par thank you message dikhaye
const feedbackForm = document.querySelector('#feedback-form');
const feedbackSuccess = document.querySelector('#feedback-success');

if (feedbackForm) {
  feedbackForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (selectedRating > 0) {
      feedbackSuccess.textContent = 'Thank you! You rated us ' + selectedRating + ' stars. Your feedback has been received.';
    }
    feedbackForm.style.display = 'none';
    feedbackSuccess.style.display = 'block';
    feedbackForm.reset();
  });
}

// Footer quick links - click par section khule aur nav active bhi badle
const footerLinks = document.querySelectorAll('.footer-links a');

footerLinks.forEach(function (link) {
  link.addEventListener('click', function (event) {
    event.preventDefault();

    navLinks.forEach(function (l) {
      if (l.getAttribute('href') === link.getAttribute('href')) {
        l.classList.add('active');
      } else {
        l.classList.remove('active');
      }
    });

    const targetSection = document.querySelector(link.getAttribute('href'));
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Back to Top button - footer wala
const backToTopBtn = document.querySelector('#back-to-top');
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Floating Back to Top - scroll karne par left side aaye
const floatingTopBtn = document.querySelector('#to-top-floating');

window.addEventListener('scroll', function () {
  if (floatingTopBtn) {
    if (window.scrollY > 300) {
      floatingTopBtn.classList.add('show');
    } else {
      floatingTopBtn.classList.remove('show');
    }
  }
});

if (floatingTopBtn) {
  floatingTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Chatbot - website ke hisab se foran reply de
const chatToggle = document.querySelector('#chat-toggle');
const chatPanel = document.querySelector('#chat-panel');
const chatClose = document.querySelector('#chat-close');
const chatForm = document.querySelector('#chat-form');
const chatText = document.querySelector('#chat-text');
const chatMessages = document.querySelector('#chat-messages');

if (chatToggle && chatPanel) {
  chatToggle.addEventListener('click', function () {
    chatPanel.classList.toggle('open');
  });
}

if (chatClose && chatPanel) {
  chatClose.addEventListener('click', function () {
    chatPanel.classList.remove('open');
  });
}

function addChatMessage(text, who) {
  const msg = document.createElement('div');
  msg.className = 'chat-msg ' + who;
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function botReply(question) {
  const q = question.toLowerCase();

  if (q.includes('course') || q.includes('html') || q.includes('css') || q.includes('javascript') || q.includes('js')) {
    return 'We offer 6 courses: HTML5 Fundamentals, CSS3 & Responsive Design, JavaScript Essentials, Flexbox & Grid Mastery, DOM & Interactivity, and Responsive Portfolio Project. Use the filter buttons above the courses to explore them.';
  }
  if (q.includes('fee') || q.includes('price') || q.includes('cost')) {
    return 'No fee is mentioned on this website. For fee details, please contact DecodeLabs at decodelabs.tech@gmail.com.';
  }
  if (q.includes('duration') || q.includes('week') || q.includes('long') || q.includes('time')) {
    return 'The full program is 12 weeks: 6 courses of 2 to 4 weeks each, 100% practical.';
  }
  if (q.includes('register') || q.includes('join') || q.includes('enroll') || q.includes('admission')) {
    return 'Click the Join Now button at the top, fill in your name, email, phone number and course, then press Register Now. You will see a congratulations message with confetti.';
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach')) {
    return 'You can reach DecodeLabs at decodelabs.tech@gmail.com or visit www.decodelabs.tech.';
  }
  if (q.includes('batch')) {
    return 'This is Batch 2026 — Full Stack Development.';
  }
  if (q.includes('certificate')) {
    return 'No certificate detail is mentioned on this website. Please ask DecodeLabs at decodelabs.tech@gmail.com.';
  }
  if (q.includes('hello') || q.includes('hi') || q.includes('salam')) {
    return 'Hello! How can I help you today? You can ask about courses, duration, registration, or contact details.';
  }
  return 'I can help with courses, duration, registration, fees and contact details. Try asking: What courses do you offer?';
}

function sendChatMessage(text) {
  if (!text.trim()) {
    return;
  }
  addChatMessage(text, 'user');
  chatText.value = '';

  const typing = addChatMessage('Typing...', 'bot typing');

  setTimeout(function () {
    typing.remove();
    addChatMessage(botReply(text), 'bot');
  }, 700);
}

if (chatForm) {
  chatForm.addEventListener('submit', function (event) {
    event.preventDefault();
    sendChatMessage(chatText.value);
  });
}

const quickButtons = document.querySelectorAll('.chat-quick button');
quickButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    sendChatMessage(btn.getAttribute('data-q'));
  });
});