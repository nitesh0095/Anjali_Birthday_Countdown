import React, { useState, useEffect } from 'react';

export default function AnjaliiBirthdayCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [reminderSet, setReminderSet] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Set target date to September 7, 2026
    const targetDate = new Date('2026-09-07T00:00:00').getTime();

    const calculateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setShowSurprise(true);
      }
    };

    calculateCountdown();
    setLoaded(true);
    const timer = setInterval(calculateCountdown, 1000);
    
    // Check if reminder was already set
    const storedReminder = localStorage.getItem('anjaliReminderSet');
    if (storedReminder) {
      setReminderSet(true);
    }

    return () => clearInterval(timer);
  }, []);

  const handleSetReminder = () => {
    console.log('Reminder button clicked!');
    alert('🔔 Birthday Reminder Set! You will get a notification on September 7! 🎉');
    
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        scheduleNotification();
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            scheduleNotification();
          }
        });
      }
    }
  };

  const scheduleNotification = () => {
    localStorage.setItem('anjaliReminderSet', 'true');
    setReminderSet(true);
    
    // Calculate time until 7 Sept
    const targetDate = new Date('2026-09-07T00:00:00').getTime();
    const now = new Date().getTime();
    const timeUntil = targetDate - now;
    
    // Schedule notification
    if (timeUntil > 0) {
      setTimeout(() => {
        new Notification("🎉 ANJALI'S BIRTHDAY! 🎉", {
          body: "Happy Birthday! Your surprise is ready! 💝",
          icon: '🎂',
          tag: 'anjali-birthday',
          requireInteraction: true
        }).onclick = function() {
          window.focus();
          setShowSurprise(true);
        };
      }, timeUntil);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.background}></div>
      
      <div style={styles.content}>
        {/* Decorative floating elements */}
        <div style={styles.floatingElement1}>✨</div>
        <div style={styles.floatingElement2}>🌸</div>
        <div style={styles.floatingElement3}>🌹</div>
        <div style={styles.floatingElement4}>💎</div>
        <div style={styles.floatingElement5}>🎀</div>
        <div style={styles.floatingElement6}>🎂</div>

        {/* Surprise Modal */}
        {showSurprise && (
          <div style={styles.surpriseOverlay}>
            <div style={styles.surpriseCard}>
              <div style={styles.confettiAnimation}>🎉</div>
              <div style={styles.confettiAnimation2}>🎊</div>
              <div style={styles.confettiAnimation3}>🎂</div>
              
              <h1 style={styles.surpriseTitle}>🎂 HAPPY BIRTHDAY ANJALI! 🎂</h1>
              
              <div style={styles.birthdayWishes}>
                <p style={styles.wishLine1}>✨ Today is YOUR special day! ✨</p>
                <p style={styles.wishLine2}>A day meant to celebrate YOU, your smile, your laughter, and all the beautiful moments you bring to everyone around you!</p>
                <p style={styles.wishLine3}>🌟 May this year bring you endless joy, beautiful memories, and all the happiness you truly deserve! 🌟</p>
                <p style={styles.wishLine4}>Wishing you a day filled with:</p>
                <p style={styles.wishDetails}>💫 Dreams coming true • 🎊 Unforgettable moments • ✨ Pure happiness • 🌺 Love & warmth</p>
                <p style={styles.wishEnding}>You deserve the world, and so much more! 🌈</p>
                <p style={styles.wishSignoff}>Here's to another amazing year of being absolutely incredible! 🎉</p>
              </div>
              
              <button 
                style={styles.surpriseButton}
                onClick={() => setShowSurprise(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Main card */}
        <div style={styles.card}>
          {/* Top decoration */}
          <div style={styles.topDecor}>
            <span style={styles.decorStar}>★</span>
            <span style={styles.decorStar}>✨</span>
            <span style={styles.decorStar}>★</span>
          </div>

          {/* Names */}
          <div style={styles.namesContainer}>
            <h1 style={styles.englishName}>ANJALI</h1>
            <h2 style={styles.japaneseNameLabel}>アンジャリ</h2>
            <p style={styles.japaneseRomaji}>Anjali - The Special One</p>
          </div>

          {/* Birthday Label */}
          <div style={styles.birthdayLabel}>
            <p style={styles.birthdayText}>Birthday is Coming Soon 🌟</p>
            <p style={styles.dateText}>September 7, 2026</p>
          </div>

          {/* Countdown */}
          <div style={styles.countdownContainer}>
            <div style={styles.timeBox}>
              <div style={styles.timeNumber}>{String(timeLeft.days).padStart(2, '0')}</div>
              <div style={styles.timeLabel}>Days</div>
            </div>
            <div style={styles.timeSeparator}>•</div>
            <div style={styles.timeBox}>
              <div style={styles.timeNumber}>{String(timeLeft.hours).padStart(2, '0')}</div>
              <div style={styles.timeLabel}>Hours</div>
            </div>
            <div style={styles.timeSeparator}>•</div>
            <div style={styles.timeBox}>
              <div style={styles.timeNumber}>{String(timeLeft.minutes).padStart(2, '0')}</div>
              <div style={styles.timeLabel}>Minutes</div>
            </div>
            <div style={styles.timeSeparator}>•</div>
            <div style={styles.timeBox}>
              <div style={styles.timeNumber}>{String(timeLeft.seconds).padStart(2, '0')}</div>
              <div style={styles.timeLabel}>Seconds</div>
            </div>
          </div>

          {/* Message */}
          <div style={styles.messageSection}>
            <p style={styles.mainMessage}>You're About to Turn Beautiful! 💫</p>
            <p style={styles.subMessage}>Get ready for an unforgettable day filled with joy, magic, and wonderful surprises! ✨</p>
          </div>

          {/* Reminder Button */}
          <div style={{textAlign: 'center', marginTop: '25px'}}>
            <button 
              onClick={handleSetReminder}
              disabled={reminderSet}
              style={{
                background: reminderSet ? '#4caf50' : 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
                color: 'white',
                border: 'none',
                padding: '14px 35px',
                fontSize: '14px',
                fontWeight: '700',
                borderRadius: '25px',
                cursor: reminderSet ? 'not-allowed' : 'pointer',
                marginTop: '10px',
                boxShadow: '0 8px 25px rgba(196, 69, 105, 0.3)',
                fontVariant: 'small-caps',
                transition: 'all 0.3s ease'
              }}
            >
              {reminderSet ? '✅ Reminder Set!' : '🔔 Set Birthday Reminder'}
            </button>
          </div>

          {/* Bottom decoration */}
          <div style={styles.bottomLine}></div>
          <div style={styles.bottomDecor}>
            🌸 🎉 🌹 💎 🎀 ✨
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 50%, #f8b500 100%)',
    fontFamily: "'Poppins', 'Arial', sans-serif",
    position: 'relative',
    overflow: 'hidden'
  },
  background: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    background: `
      radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)
    `,
    pointerEvents: 'none'
  },
  content: {
    position: 'relative',
    zIndex: 10,
    textAlign: 'center',
    padding: '20px'
  },
  card: {
    background: 'rgba(255, 255, 255, 0.98)',
    borderRadius: '35px',
    padding: '50px 35px',
    boxShadow: '0 30px 90px rgba(196, 69, 105, 0.3), 0 0 80px rgba(248, 181, 0, 0.1)',
    backdropFilter: 'blur(15px)',
    border: '3px solid rgba(255, 255, 255, 0.7)',
    maxWidth: '900px',
    width: '100%',
    animation: 'slideInUp 1s ease-out',
    position: 'relative'
  },
  topDecor: {
    fontSize: '24px',
    letterSpacing: '12px',
    marginBottom: '15px',
    animation: 'sparkle 2s ease-in-out infinite',
    fontVariant: 'small-caps'
  },
  decorStar: {
    display: 'inline-block',
    animation: 'twinkle 1.5s ease-in-out infinite'
  },
  namesContainer: {
    marginBottom: '20px'
  },
  englishName: {
    fontSize: '70px',
    fontWeight: '900',
    margin: '0 0 12px 0',
    background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    letterSpacing: '3px',
    textShadow: '0 2px 10px rgba(196, 69, 105, 0.2)',
    animation: 'slideInDown 1s ease-out'
  },
  japaneseNameLabel: {
    fontSize: '28px',
    fontWeight: '700',
    margin: '12px 0',
    color: '#f8b500',
    letterSpacing: '4px',
    animation: 'slideInUp 1.2s ease-out',
    fontVariant: 'small-caps'
  },
  japaneseRomaji: {
    fontSize: '13px',
    color: '#c44569',
    margin: '8px 0 0 0',
    letterSpacing: '2px',
    fontWeight: '600',
    fontVariant: 'small-caps'
  },
  birthdayLabel: {
    marginBottom: '25px'
  },
  birthdayText: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#ff6b9d',
    margin: '0 0 8px 0',
    animation: 'glow 2s ease-in-out infinite',
    fontVariant: 'small-caps'
  },
  dateText: {
    fontSize: '14px',
    color: '#999',
    margin: '0',
    fontWeight: '500',
    fontVariant: 'small-caps'
  },
  countdownContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '25px',
    flexWrap: 'wrap'
  },
  timeBox: {
    background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
    borderRadius: '18px',
    padding: '24px 18px',
    minWidth: '85px',
    boxShadow: '0 15px 35px rgba(196, 69, 105, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
    color: 'white',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    animation: 'popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
  },
  timeNumber: {
    fontSize: '36px',
    fontWeight: '900',
    margin: '0',
    lineHeight: '1',
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
  },
  timeLabel: {
    fontSize: '11px',
    fontWeight: '600',
    marginTop: '8px',
    opacity: '0.95',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    fontVariant: 'small-caps'
  },
  timeSeparator: {
    fontSize: '24px',
    fontWeight: '900',
    color: '#ff6b9d',
    margin: '0 5px',
    opacity: '0.6'
  },
  messageSection: {
    marginTop: '20px'
  },
  mainMessage: {
    fontSize: '18px',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    margin: '0 0 12px 0',
    animation: 'fadeInUp 1s ease-out 0.3s both',
    fontVariant: 'small-caps'
  },
  subMessage: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#666',
    margin: '0',
    lineHeight: '1.6',
    opacity: '0.85',
    animation: 'fadeInUp 1s ease-out 0.5s both',
    fontVariant: 'small-caps'
  },
  bottomLine: {
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #ff6b9d, transparent)',
    margin: '20px 0 15px 0',
    borderRadius: '2px'
  },
  bottomDecor: {
    fontSize: '28px',
    letterSpacing: '10px',
    animation: 'float 3.5s ease-in-out infinite',
    color: '#ff6b9d',
    fontVariant: 'small-caps'
  },
  reminderButton: {
    background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
    color: 'white',
    border: '2px solid white',
    padding: '16px 40px',
    fontSize: '16px',
    fontWeight: '800',
    borderRadius: '30px',
    cursor: 'pointer',
    marginTop: '25px',
    marginBottom: '20px',
    boxShadow: '0 12px 35px rgba(196, 69, 105, 0.4)',
    transition: 'all 0.3s ease',
    fontVariant: 'small-caps',
    zIndex: 50,
    pointerEvents: 'auto',
    position: 'relative',
    display: 'inline-block',
    outline: 'none',
    WebkitAppearance: 'none',
    WebkitTapHighlightColor: 'transparent'
  },
  reminderButtonSet: {
    background: 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)',
    cursor: 'not-allowed',
    boxShadow: '0 12px 35px rgba(76, 175, 80, 0.4)',
    animation: 'none'
  },
  surpriseOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    animation: 'fadeIn 0.5s ease-out'
  },
  surpriseCard: {
    background: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
    borderRadius: '40px',
    padding: '80px 50px',
    textAlign: 'center',
    color: 'white',
    maxWidth: '700px',
    width: '90%',
    boxShadow: '0 40px 100px rgba(0, 0, 0, 0.5)',
    animation: 'popUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
    position: 'relative',
    overflow: 'hidden'
  },
  surpriseTitle: {
    fontSize: '48px',
    fontWeight: '900',
    margin: '20px 0 30px 0',
    textShadow: '0 3px 10px rgba(0, 0, 0, 0.3)',
    animation: 'bounce 1s ease-in-out infinite',
    fontVariant: 'small-caps'
  },
  birthdayWishes: {
    fontSize: '16px',
    lineHeight: '1.8',
    marginBottom: '30px',
    textAlign: 'center'
  },
  wishLine1: {
    fontSize: '20px',
    fontWeight: '800',
    margin: '15px 0',
    fontVariant: 'small-caps',
    animation: 'fadeInUp 1s ease-out 0.2s both'
  },
  wishLine2: {
    fontSize: '15px',
    fontWeight: '600',
    margin: '12px 0',
    lineHeight: '1.7',
    opacity: '0.95',
    fontVariant: 'small-caps',
    animation: 'fadeInUp 1s ease-out 0.4s both'
  },
  wishLine3: {
    fontSize: '17px',
    fontWeight: '700',
    margin: '15px 0',
    fontVariant: 'small-caps',
    animation: 'fadeInUp 1s ease-out 0.6s both'
  },
  wishLine4: {
    fontSize: '16px',
    fontWeight: '700',
    margin: '20px 0 10px 0',
    fontVariant: 'small-caps',
    animation: 'fadeInUp 1s ease-out 0.8s both'
  },
  wishDetails: {
    fontSize: '14px',
    fontWeight: '600',
    margin: '10px 0 15px 0',
    lineHeight: '1.6',
    fontVariant: 'small-caps',
    animation: 'fadeInUp 1s ease-out 1s both'
  },
  wishEnding: {
    fontSize: '16px',
    fontWeight: '700',
    margin: '20px 0 10px 0',
    fontVariant: 'small-caps',
    animation: 'fadeInUp 1s ease-out 1.2s both'
  },
  wishSignoff: {
    fontSize: '15px',
    fontWeight: '600',
    margin: '0',
    fontVariant: 'small-caps',
    opacity: '0.9',
    animation: 'fadeInUp 1s ease-out 1.4s both'
  },
  surpriseButton: {
    background: 'white',
    color: '#c44569',
    border: 'none',
    padding: '15px 40px',
    fontSize: '16px',
    fontWeight: '800',
    borderRadius: '25px',
    cursor: 'pointer',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
    transition: 'all 0.3s ease',
    fontVariant: 'small-caps'
  },
  confettiAnimation: {
    position: 'absolute',
    fontSize: '80px',
    animation: 'confetti1 3s ease-out infinite',
    top: '-30px',
    left: '15%',
    zIndex: 10
  },
  confettiAnimation2: {
    position: 'absolute',
    fontSize: '75px',
    animation: 'confetti2 3.5s ease-out infinite 0.3s',
    top: '-30px',
    right: '15%',
    zIndex: 10
  },
  confettiAnimation3: {
    position: 'absolute',
    fontSize: '70px',
    animation: 'confetti3 3.2s ease-out infinite 0.6s',
    top: '50%',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 10
  },
  floatingElement1: {
    position: 'absolute',
    fontSize: '48px',
    animation: 'floatSlow 4s ease-in-out infinite',
    top: '12%',
    left: '8%',
    zIndex: 5,
    opacity: '0.8'
  },
  floatingElement2: {
    position: 'absolute',
    fontSize: '52px',
    animation: 'floatMedium 5s ease-in-out infinite 0.5s',
    top: '25%',
    right: '10%',
    zIndex: 5,
    opacity: '0.8'
  },
  floatingElement3: {
    position: 'absolute',
    fontSize: '46px',
    animation: 'floatSlow 4.5s ease-in-out infinite 1s',
    bottom: '18%',
    left: '10%',
    zIndex: 5,
    opacity: '0.7'
  },
  floatingElement4: {
    position: 'absolute',
    fontSize: '50px',
    animation: 'floatMedium 5.5s ease-in-out infinite 0.3s',
    top: '50%',
    right: '5%',
    zIndex: 5,
    opacity: '0.8'
  },
  floatingElement5: {
    position: 'absolute',
    fontSize: '44px',
    animation: 'floatSlow 4.2s ease-in-out infinite 0.8s',
    bottom: '25%',
    right: '12%',
    zIndex: 5,
    opacity: '0.75'
  },
  floatingElement6: {
    position: 'absolute',
    fontSize: '48px',
    animation: 'floatMedium 5.3s ease-in-out infinite 1.2s',
    top: '15%',
    left: '15%',
    zIndex: 5,
    opacity: '0.7'
  }
};

// Add comprehensive keyframe animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes floatSlow {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-40px) rotate(5deg); }
  }
  
  @keyframes floatMedium {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-50px) rotate(-5deg); }
  }
  
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideInDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes popIn {
    0% {
      opacity: 0;
      transform: scale(0.8);
    }
    50% {
      transform: scale(1.05);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes twinkle {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  @keyframes sparkle {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; }
  }
  
  @keyframes glow {
    0%, 100% { 
      text-shadow: 0 0 15px rgba(255, 107, 157, 0.5);
    }
    50% { 
      text-shadow: 0 0 25px rgba(255, 107, 157, 0.8);
    }
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes float {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.6; transform: translateY(-5px); }
  }

  @keyframes confetti1 {
    0% {
      transform: translateY(0) rotateZ(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(500px) rotateZ(360deg);
      opacity: 0;
    }
  }

  @keyframes confetti2 {
    0% {
      transform: translateY(0) rotateZ(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(500px) rotateZ(-360deg);
      opacity: 0;
    }
  }

  @keyframes confetti3 {
    0% {
      transform: translateX(-50%) translateY(0) scale(1);
      opacity: 1;
    }
    100% {
      transform: translateX(-50%) translateY(500px) scale(0.5);
      opacity: 0;
    }
  }

  @keyframes popUp {
    0% {
      opacity: 0;
      transform: scale(0.7);
    }
    50% {
      transform: scale(1.05);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes pulse {
    0%, 100% {
      box-shadow: 0 10px 30px rgba(196, 69, 105, 0.3);
    }
    50% {
      box-shadow: 0 10px 40px rgba(196, 69, 105, 0.6);
    }
  }

  button:hover {
    transform: scale(1.08) !important;
    box-shadow: 0 15px 45px rgba(196, 69, 105, 0.6) !important;
  }

  button:active {
    transform: scale(0.95) !important;
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }

  button:focus {
    outline: none;
  }
`;
document.head.appendChild(styleSheet);
