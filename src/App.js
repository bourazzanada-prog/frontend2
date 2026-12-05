import React, { useState } from 'react';
import './styles.css';

const LEVEL_PROFILES = {
  starter: {
    id: 'starter',
    label: 'Starter (A1)',
    badge: '🌱',
    description: 'Essential words, colors, animals, and simple everyday greetings.',
    xpMultiplier: 1
  },
  explorer: {
    id: 'explorer',
    label: 'Explorer (A1+)',
    badge: '🧭',
    description: 'Action verbs, classroom & nature vocabulary, and short sentences.',
    xpMultiplier: 1.25
  },
  adventurer: {
    id: 'adventurer',
    label: 'Adventurer (A2)',
    badge: '⚡',
    description: 'Tenses, prepositions, adjectives, and story-based clues.',
    xpMultiplier: 1.5
  }
};

const PLACEMENT_QUESTIONS = [
  {
    id: 'p1',
    skill: 'Greetings & Basics',
    question: 'Complete the greeting: "Good ______, teacher! How are you?"',
    choices: ['morning', 'elephant', 'quickly'],
    answer: 0,
    points: 1
  },
  {
    id: 'p2',
    skill: 'Nature & Vocabulary',
    question: 'Which word means "a large body of salt water"?',
    choices: ['Forest', 'Ocean', 'Mountain'],
    answer: 1,
    points: 1
  },
  {
    id: 'p3',
    skill: 'Grammar & Tenses',
    question: 'Choose the right form: "Yesterday, Leo ______ to the secret island."',
    choices: ['go', 'goes', 'went'],
    answer: 2,
    points: 2
  },
  {
    id: 'p4',
    skill: 'Prepositions & Meaning',
    question: '"The golden key is hidden ______ the old oak tree."',
    choices: ['under', 'brightly', 'happy'],
    answer: 0,
    points: 2
  }
];

const WORLDS_DATA = [
  {
    id: 1,
    slug: 'whispering-woods',
    name: 'Whispering Woods',
    subtitle: 'Learn nature words, animals, and action verbs in English',
    theme: 'valley',
    badge: '🌿',
    doorName: 'Oceanic Gate',
    requiredGems: 2,
    unlocked: true,
    challengesByLevel: {
      starter: [
        {
          id: 'w1-s1',
          title: 'Forest Friends',
          prompt: 'Which animal says "Woof!" and loves to play fetch?',
          choices: ['A dog', 'A fish', 'A bird'],
          answer: 0,
          gems: 1,
          xp: 50
        },
        {
          id: 'w1-s2',
          title: 'Leaf Colors',
          prompt: 'What color are fresh green leaves in spring?',
          choices: ['Blue', 'Green', 'Purple'],
          answer: 1,
          gems: 1,
          xp: 60
        },
        {
          id: 'w1-s3',
          title: 'Simple Actions',
          prompt: 'Which word means to move fast on your feet?',
          choices: ['Sleep', 'Run', 'Read'],
          answer: 1,
          gems: 1,
          xp: 70
        }
      ],
      explorer: [
        {
          id: 'w1-e1',
          title: ' woodland Clues',
          prompt: 'A squirrel can ______ from branch to branch.',
          choices: ['jump', 'swim', 'drive'],
          answer: 0,
          gems: 1,
          xp: 60
        },
        {
          id: 'w1-e2',
          title: 'Morning Routine',
          prompt: 'We walk through the woods ______ the morning.',
          choices: ['in', 'on', 'at'],
          answer: 0,
          gems: 1,
          xp: 70
        },
        {
          id: 'w1-e3',
          title: 'Describe the Trail',
          prompt: 'Opposite of "quiet" in the forest is ______.',
          choices: ['noisy', 'soft', 'tiny'],
          answer: 0,
          gems: 1,
          xp: 80
        }
      ],
      adventurer: [
        {
          id: 'w1-a1',
          title: 'Past Adventures',
          prompt: 'Choose the correct sentence: "She ______ a map in the treehouse."',
          choices: ['found', 'finded', 'finding'],
          answer: 0,
          gems: 1,
          xp: 75
        },
        {
          id: 'w1-a2',
          title: 'Phonics & Meaning',
          prompt: 'What does "curious" mean when an explorer sees a glowing cave?',
          choices: ['Eager to know more', 'Very sleepy', 'Hungry for cake'],
          answer: 0,
          gems: 1,
          xp: 85
        },
        {
          id: 'w1-a3',
          title: 'Pathway Logic',
          prompt: 'If you walk ______ the bridge, you cross the river.',
          choices: ['across', 'underneath', 'inside'],
          answer: 0,
          gems: 1,
          xp: 95
        }
      ]
    }
  },
  {
    id: 2,
    slug: 'coral-sea',
    name: 'Coral Sea',
    subtitle: 'Dive into sea creatures, weather, and travel phrases',
    theme: 'ocean',
    badge: '🌊',
    doorName: 'Ember Gate',
    requiredGems: 2,
    unlocked: false,
    challengesByLevel: {
      starter: [
        {
          id: 'w2-s1',
          title: 'Sea Creatures',
          prompt: 'Which creature lives in the water and has fins?',
          choices: ['A dolphin', 'A horse', 'A cat'],
          answer: 0,
          gems: 1,
          xp: 70
        },
        {
          id: 'w2-s2',
          title: 'Sunny or Rainy?',
          prompt: 'When big drops fall from the sky, the weather is ______.',
          choices: ['rainy', 'sunny', 'snowy'],
          answer: 0,
          gems: 1,
          xp: 80
        }
      ],
      explorer: [
        {
          id: 'w2-e1',
          title: 'Sailor’s Compass',
          prompt: 'Complete the phrase: "Look ______ the lighthouse!"',
          choices: ['at', 'to', 'with'],
          answer: 0,
          gems: 1,
          xp: 80
        },
        {
          id: 'w2-e2',
          title: 'Deep Blue',
          prompt: 'Which word is a synonym for "big" when talking about a whale?',
          choices: ['Huge', 'Small', 'Quiet'],
          answer: 0,
          gems: 1,
          xp: 90
        }
      ],
      adventurer: [
        {
          id: 'w2-a1',
          title: 'Tide Riddle',
          prompt: '"While we ______ on the boat, dolphins swam beside us."',
          choices: ['were sailing', 'sail', 'sails'],
          answer: 0,
          gems: 1,
          xp: 95
        },
        {
          id: 'w2-a2',
          title: 'Treasure Note',
          prompt: 'What does "beacon" mean for a ship at night?',
          choices: ['A guiding light', 'A wooden barrel', 'A sandy beach'],
          answer: 0,
          gems: 1,
          xp: 105
        }
      ]
    }
  },
  {
    id: 3,
    slug: 'ember-peak',
    name: 'Ember Peak',
    subtitle: 'Master tricky English clues at the golden summit',
    theme: 'summit',
    badge: '☀️',
    doorName: 'Grand Summit',
    requiredGems: 0,
    unlocked: false,
    challengesByLevel: {
      starter: [
        {
          id: 'w3-s1',
          title: 'Sky Words',
          prompt: 'At night, you see the moon and the ______ in the sky.',
          choices: ['stars', 'shoes', 'tables'],
          answer: 0,
          gems: 1,
          xp: 90
        }
      ],
      explorer: [
        {
          id: 'w3-e1',
          title: 'Summit Challenge',
          prompt: 'Choose the correct plural: "Two ______ on the mountain."',
          choices: ['foxes', 'foxs', 'foxies'],
          answer: 0,
          gems: 1,
          xp: 100
        }
      ],
      adventurer: [
        {
          id: 'w3-a1',
          title: 'Master Clue',
          prompt: '"If you ______ the crystal key, the gate will open."',
          choices: ['bring', 'brought', 'bringing'],
          answer: 0,
          gems: 1,
          xp: 120
        }
      ]
    }
  }
];

const EXPRESS_ENGLISH_DRILLS = [
  {
    id: 'ex-en-1',
    tag: 'QUICK VOCAB',
    title: 'Everyday Objects',
    prompt: 'What do you use to open a locked door?',
    choices: ['A key', 'A spoon', 'A pillow'],
    answer: 0,
    xp: 45,
    gems: 1
  },
  {
    id: 'ex-en-2',
    tag: 'QUICK GRAMMAR',
    title: 'Pronoun Match',
    prompt: 'Replace "Mia and I" with the right pronoun: "______ love English games."',
    choices: ['We', 'He', 'It'],
    answer: 0,
    xp: 50,
    gems: 1
  },
  {
    id: 'ex-en-3',
    tag: 'QUICK MEANING',
    title: 'Opposite Pair',
    prompt: 'What is the opposite of "ancient"?',
    choices: ['Modern', 'Heavy', 'Loud'],
    answer: 0,
    xp: 55,
    gems: 1
  }
];

const FOX_STYLES = [
  { id: 'turquoise', name: 'Turquoise Cap', capColor: '#00B4D8', bandColor: '#FFBE0B' },
  { id: 'coral', name: 'Coral Cap', capColor: '#FF6B35', bandColor: '#FFFBEB' },
  { id: 'emerald', name: 'Emerald Cap', capColor: '#10B981', bandColor: '#FDE047' }
];

function MascotFox({ styleConfig, mood = 'happy', onClick }) {
  return (
    <div className={`fox-avatar-box mood-${mood}`} onClick={onClick} title="Click Foxy!">
      <svg viewBox="0 0 160 160" className="fox-svg-graphic">
        <polygon points="32,62 20,18 62,42" fill="#FF6B35" stroke="#D94E1F" strokeWidth="3" />
        <polygon points="36,54 28,28 54,44" fill="#FFE8D6" />
        <polygon points="128,62 140,18 98,42" fill="#FF6B35" stroke="#D94E1F" strokeWidth="3" />
        <polygon points="124,54 132,28 106,44" fill="#FFE8D6" />

        <ellipse cx="80" cy="88" rx="54" ry="46" fill="#FF6B35" />
        <path
          d="M 28 92 Q 52 84 80 112 Q 108 84 132 92 Q 124 134 80 134 Q 36 134 28 92 Z"
          fill="#FFFFFF"
        />

        <path d="M 48 48 Q 80 30 112 48 Z" fill={styleConfig.capColor} />
        <rect x="42" y="46" width="76" height="8" rx="4" fill={styleConfig.bandColor} />

        <g className="fox-eyes-anim">
          <circle cx="60" cy="78" r="7" fill="#1E293B" />
          <circle cx="62" cy="76" r="2.5" fill="#FFFFFF" />
          <circle cx="100" cy="78" r="7" fill="#1E293B" />
          <circle cx="102" cy="76" r="2.5" fill="#FFFFFF" />
        </g>

        <ellipse cx="80" cy="96" rx="8" ry="6" fill="#1E293B" />
        <ellipse cx="82" cy="94" rx="2.5" ry="1.5" fill="#FFFFFF" />
        <path d="M 68 108 Q 80 118 92 108" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function App() {
  // Pages: 'accueil' | 'test' | 'aventure' | 'monde' | 'defis' | 'trophees' | 'style'
  const [page, setPage] = useState('accueil');
  const [selectedWorldId, setSelectedWorldId] = useState(1);

  // Niveau adaptatif déterminé par le test de niveau
  const [englishLevel, setEnglishLevel] = useState('starter');
  const [hasTakenTest, setHasTakenTest] = useState(false);

  // État du test de niveau
  const [testIndex, setTestIndex] = useState(0);
  const [testScore, setTestScore] = useState(0);
  const [testSelectedChoice, setTestSelectedChoice] = useState(null);
  const [testFinishedSummary, setTestFinishedSummary] = useState(null);

  // Progression du jeu
  const [worlds, setWorlds] = useState(WORLDS_DATA);
  const [completedIds, setCompletedIds] = useState([]);
  const [xp, setXp] = useState(80);
  const [gems, setGems] = useState(1);
  const [streak] = useState(3);
  const [selectedFoxStyleId, setSelectedFoxStyleId] = useState('turquoise');

  const [modalChallenge, setModalChallenge] = useState(null);
  const [chosenOption, setChosenOption] = useState(null);
  const [doorOpening, setDoorOpening] = useState(false);
  const [bannerNotice, setBannerNotice] = useState(
    'Take the Level Test first so CurioFun can adapt English quests to your level!'
  );

  const levelProfile = LEVEL_PROFILES[englishLevel] || LEVEL_PROFILES.starter;
  const activeStyle = FOX_STYLES.find((s) => s.id === selectedFoxStyleId) || FOX_STYLES[0];
  const currentWorld = worlds.find((w) => w.id === selectedWorldId) || worlds[0];
  const currentWorldIndex = worlds.findIndex((w) => w.id === currentWorld.id);
  const nextWorld = worlds[currentWorldIndex + 1];

  const currentWorldChallenges =
    currentWorld.challengesByLevel[englishLevel] || currentWorld.challengesByLevel.starter;

  const startLevelTest = () => {
    setTestIndex(0);
    setTestScore(0);
    setTestSelectedChoice(null);
    setTestFinishedSummary(null);
    setPage('test');
    setBannerNotice('Level Test started! Answer each English question carefully.');
  };

  const handleTestAnswer = (choiceIdx) => {
    if (testSelectedChoice !== null) return;
    setTestSelectedChoice(choiceIdx);

    const q = PLACEMENT_QUESTIONS[testIndex];
    const earnedPoints = choiceIdx === q.answer ? q.points : 0;
    const nextScore = testScore + earnedPoints;

    setTimeout(() => {
      setTestScore(nextScore);
      setTestSelectedChoice(null);

      if (testIndex + 1 < PLACEMENT_QUESTIONS.length) {
        setTestIndex((prev) => prev + 1);
      } else {
        let detectedLevel = 'starter';
        if (nextScore >= 5) {
          detectedLevel = 'adventurer';
        } else if (nextScore >= 2) {
          detectedLevel = 'explorer';
        }

        setEnglishLevel(detectedLevel);
        setHasTakenTest(true);
        setXp((prev) => prev + 50);
        setTestFinishedSummary({
          score: nextScore,
          maxScore: 6,
          levelId: detectedLevel
        });
        setBannerNotice(
          `Level Test complete! CurioFun adapted to ${LEVEL_PROFILES[detectedLevel].label}.`
        );
      }
    }, 650);
  };

  const goToWorldPage = (world) => {
    if (!world.unlocked) {
      setBannerNotice(`"${world.name}" is locked. Open the gate from the previous world first!`);
      return;
    }
    setSelectedWorldId(world.id);
    setPage('monde');
    setBannerNotice(`Welcome to ${world.name} (${levelProfile.label})!`);
  };

  const goToSectionPage = (targetPage, message) => {
    setPage(targetPage);
    if (message) setBannerNotice(message);
  };

  const openChallengeModal = (challenge) => {
    setModalChallenge(challenge);
    setChosenOption(null);
  };

  const handleAnswer = (idx) => {
    if (!modalChallenge) return;
    setChosenOption(idx);

    if (idx === modalChallenge.answer) {
      const firstTime = !completedIds.includes(modalChallenge.id);
      const adaptedXp = Math.round(modalChallenge.xp * levelProfile.xpMultiplier);

      if (firstTime) {
        setCompletedIds((prev) => [...prev, modalChallenge.id]);
        setXp((prev) => prev + adaptedXp);
        setGems((prev) => prev + modalChallenge.gems);
        setBannerNotice(
          `Great job! "${modalChallenge.title}" solved: +${adaptedXp} XP and +${modalChallenge.gems} gem.`
        );
      } else {
        setBannerNotice(`You already mastered "${modalChallenge.title}"!`);
      }

      setTimeout(() => {
        setModalChallenge(null);
        setChosenOption(null);
      }, 750);
    } else {
      setBannerNotice('Not quite! Try another answer in English.');
    }
  };

  const worldDoneCount = currentWorldChallenges.filter((c) => completedIds.includes(c.id)).length;
  const canUnlockNextWorld =
    nextWorld &&
    !nextWorld.unlocked &&
    worldDoneCount === currentWorldChallenges.length &&
    gems >= currentWorld.requiredGems;

  const handleOpenDoorToNextWorld = () => {
    if (!canUnlockNextWorld || !nextWorld) return;
    setDoorOpening(true);
    setGems((prev) => prev - currentWorld.requiredGems);

    setTimeout(() => {
      setWorlds((prev) =>
        prev.map((w) => (w.id === nextWorld.id ? { ...w, unlocked: true } : w))
      );
      setDoorOpening(false);
      setSelectedWorldId(nextWorld.id);
      setPage('monde');
      setBannerNotice(`The gate opened! You entered ${nextWorld.name}!`);
    }, 900);
  };

  const trophies = [
    {
      id: 't1',
      icon: '📝',
      title: 'Placement Explorer',
      desc: 'Complete the English level test',
      unlocked: hasTakenTest
    },
    {
      id: 't2',
      icon: '🌱',
      title: 'First Words',
      desc: 'Solve at least 1 English challenge',
      unlocked: completedIds.length >= 1
    },
    {
      id: 't3',
      icon: '💎',
      title: 'Gem Collector',
      desc: 'Hold at least 2 gems',
      unlocked: gems >= 2
    },
    {
      id: 't4',
      icon: '🌊',
      title: 'Coral Voyager',
      desc: 'Unlock the Coral Sea world',
      unlocked: Boolean(worlds[1]?.unlocked)
    }
  ];

  return (
    <div className="cf-shell">
      <header className="cf-header">
        <button
          className="cf-brand-btn"
          onClick={() => goToSectionPage('accueil', 'Back to CurioFun Home!')}
        >
          <span className="cf-compass">🧭</span>
          <span className="cf-brand-name">
            Curio<span>Fun</span>
          </span>
        </button>

        <div className="cf-level-chip" title="Current adapted English level">
          <span>{levelProfile.badge}</span>
          <strong>{levelProfile.label}</strong>
        </div>

        <div className="cf-hud">
          <div className="cf-pill streak">🔥 {streak}d</div>
          <div className="cf-pill xp">⚡ {xp} XP</div>
          <div className="cf-pill gems">💎 {gems}</div>
        </div>
      </header>

      <div className="cf-body">
        <aside className="cf-sidebar">
          <button
            className={`cf-nav-btn ${page === 'accueil' ? 'active' : ''}`}
            onClick={() => goToSectionPage('accueil', 'Home page: take the level test or pick a world.')}
          >
            <span>🏠</span>
            <span>Home</span>
          </button>

          <button
            className={`cf-nav-btn ${page === 'test' ? 'active' : ''}`}
            onClick={startLevelTest}
          >
            <span>📝</span>
            <span>Level Test</span>
          </button>

          <button
            className={`cf-nav-btn ${page === 'aventure' || page === 'monde' ? 'active' : ''}`}
            onClick={() =>
              goToSectionPage('aventure', `Adventure map adapted to ${levelProfile.label}.`)
            }
          >
            <span>🗺️</span>
            <span>Adventure</span>
          </button>

          <button
            className={`cf-nav-btn ${page === 'defis' ? 'active' : ''}`}
            onClick={() => goToSectionPage('defis', 'Quick English Drills for fast XP & gems!')}
          >
            <span>🎯</span>
            <span>Quick Drills</span>
          </button>

          <button
            className={`cf-nav-btn ${page === 'trophees' ? 'active' : ''}`}
            onClick={() => goToSectionPage('trophees', 'Your English adventure trophies.')}
          >
            <span>🏆</span>
            <span>Trophies</span>
          </button>

          <button
            className={`cf-nav-btn ${page === 'style' ? 'active' : ''}`}
            onClick={() => goToSectionPage('style', 'Customize Foxy’s explorer cap!')}
          >
            <span>🎨</span>
            <span>Style Studio</span>
          </button>

          <div className="cf-sidebar-mascot">
            <MascotFox
              styleConfig={activeStyle}
              onClick={() =>
                setBannerNotice(`Foxy says: "Current level is ${levelProfile.label}!"`)
              }
            />
            <p className="cf-notice">{bannerNotice}</p>
          </div>
        </aside>

        <main className="cf-page-area">
          {/* PAGE 1 : HOME */}
          {page === 'accueil' && (
            <section className="page-home">
              <div className="home-hero">
                <div>
                  <span className="home-kicker">ADAPTIVE ENGLISH ADVENTURE</span>
                  <h1>Learn English by exploring worlds and unlocking gates</h1>
                  <p>
                    Start with a short placement test so CurioFun adapts every challenge to your
                    current level ({levelProfile.label}). Collect gems to open new worlds!
                  </p>
                  <div className="home-cta-row">
                    <button className="btn-amber-3d" onClick={startLevelTest}>
                      {hasTakenTest ? 'Retake Level Test' : 'Take Level Test First'}
                    </button>
                    <button className="btn-primary-3d" onClick={() => goToWorldPage(currentWorld)}>
                      Enter {currentWorld.name} →
                    </button>
                  </div>
                </div>
                <MascotFox styleConfig={activeStyle} mood="celebrate" />
              </div>

              <div className="level-status-strip">
                <div>
                  <span className="page-kicker">ADAPTED LEARNING TRACK</span>
                  <h2>
                    {levelProfile.badge} {levelProfile.label}
                  </h2>
                  <p>{levelProfile.description}</p>
                </div>
                <button className="btn-secondary-3d" onClick={startLevelTest}>
                  Adjust Level
                </button>
              </div>

              <h2 className="section-heading">Choose a World Gate</h2>
              <div className="home-worlds-grid">
                {worlds.map((world) => {
                  const listForLevel =
                    world.challengesByLevel[englishLevel] || world.challengesByLevel.starter;
                  const done = listForLevel.filter((c) => completedIds.includes(c.id)).length;

                  return (
                    <button
                      key={world.id}
                      className={`portal-card theme-${world.theme} ${world.unlocked ? 'unlocked' : 'locked'}`}
                      onClick={() => goToWorldPage(world)}
                    >
                      <div className="portal-card-top">
                        <span className="portal-emoji">{world.unlocked ? world.badge : '🔒'}</span>
                        <span className="portal-status">
                          {world.unlocked ? `${done}/${listForLevel.length} quests` : 'Locked'}
                        </span>
                      </div>
                      <h3>{world.name}</h3>
                      <p>{world.subtitle}</p>
                      <span className="portal-action-link">
                        {world.unlocked ? 'Open world page →' : 'Unlock via previous gate'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* PAGE 2 : PLACEMENT / LEVEL TEST */}
          {page === 'test' && (
            <section className="page-test">
              <div className="page-topbar-inline">
                <div>
                  <span className="page-kicker">ENGLISH PLACEMENT TEST</span>
                  <h1>Find Your Starting Level</h1>
                </div>
                <button className="btn-back" onClick={() => goToSectionPage('accueil')}>
                  ← Home
                </button>
              </div>

              {!testFinishedSummary ? (
                <div className="test-card">
                  <div className="test-progress-row">
                    <span>
                      Question {testIndex + 1} of {PLACEMENT_QUESTIONS.length}
                    </span>
                    <span className="test-skill-tag">{PLACEMENT_QUESTIONS[testIndex].skill}</span>
                  </div>

                  <h2>{PLACEMENT_QUESTIONS[testIndex].question}</h2>

                  <div className="cf-modal-options">
                    {PLACEMENT_QUESTIONS[testIndex].choices.map((choice, idx) => {
                      const q = PLACEMENT_QUESTIONS[testIndex];
                      let stateCls = '';
                      if (testSelectedChoice === idx) {
                        stateCls = idx === q.answer ? 'correct' : 'wrong';
                      }
                      return (
                        <button
                          key={choice}
                          className={`cf-option-btn ${stateCls}`}
                          onClick={() => handleTestAnswer(idx)}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="test-result-card">
                  <span className="result-badge">
                    {LEVEL_PROFILES[testFinishedSummary.levelId].badge}{' '}
                    {LEVEL_PROFILES[testFinishedSummary.levelId].label}
                  </span>
                  <h2>Your English level is set!</h2>
                  <p>
                    Placement score: <strong>{testFinishedSummary.score} / {testFinishedSummary.maxScore}</strong> (+50 XP bonus).
                    CurioFun has adapted all world challenges to{' '}
                    <strong>{LEVEL_PROFILES[testFinishedSummary.levelId].label}</strong>.
                  </p>
                  <div className="home-cta-row">
                    <button className="btn-primary-3d" onClick={() => goToWorldPage(currentWorld)}>
                      Start Adapted Quests in {currentWorld.name} →
                    </button>
                    <button className="btn-secondary-3d" onClick={startLevelTest}>
                      Retake Test
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* PAGE 3 : ADVENTURE OVERVIEW */}
          {page === 'aventure' && (
            <section className="page-adventure">
              <div className="page-topbar-inline">
                <div>
                  <span className="page-kicker">WORLDS MAP • {levelProfile.label}</span>
                  <h1>English Adventure Worlds</h1>
                </div>
                <button className="btn-back" onClick={() => goToSectionPage('accueil')}>
                  ← Home
                </button>
              </div>

              <div className="adventure-list">
                {worlds.map((world) => {
                  const listForLevel =
                    world.challengesByLevel[englishLevel] || world.challengesByLevel.starter;
                  const done = listForLevel.filter((c) => completedIds.includes(c.id)).length;

                  return (
                    <div key={world.id} className={`adventure-row theme-${world.theme}`}>
                      <div className="adventure-row-left">
                        <div className="adventure-badge">{world.unlocked ? world.badge : '🔒'}</div>
                        <div>
                          <span className="world-index">WORLD {world.id}</span>
                          <h2>{world.name}</h2>
                          <p>{world.subtitle}</p>
                        </div>
                      </div>
                      <div className="adventure-row-right">
                        <span className="progress-chip">
                          {done} / {listForLevel.length} done
                        </span>
                        <button
                          className="btn-primary-3d"
                          disabled={!world.unlocked}
                          onClick={() => goToWorldPage(world)}
                        >
                          {world.unlocked ? 'Open World →' : 'Locked'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* PAGE 4 : SPECIFIC WORLD PAGE */}
          {page === 'monde' && (
            <section className={`page-world theme-${currentWorld.theme}`}>
              <div className="world-banner">
                <div>
                  <button className="btn-back light" onClick={() => goToSectionPage('aventure')}>
                    ← All Worlds
                  </button>
                  <span className="world-pill-badge">
                    WORLD {currentWorld.id} • {levelProfile.label} • {worldDoneCount}/
                    {currentWorldChallenges.length} QUESTS
                  </span>
                  <h1>
                    {currentWorld.badge} {currentWorld.name}
                  </h1>
                  <p>{currentWorld.subtitle}</p>
                </div>
              </div>

              <div className="world-challenges-grid">
                {currentWorldChallenges.map((ch, index) => {
                  const isDone = completedIds.includes(ch.id);
                  const isAvailable =
                    index === 0 || completedIds.includes(currentWorldChallenges[index - 1].id);
                  const adaptedXp = Math.round(ch.xp * levelProfile.xpMultiplier);

                  return (
                    <div
                      key={ch.id}
                      className={`challenge-tile ${isDone ? 'is-done' : isAvailable ? 'is-ready' : 'is-locked'}`}
                    >
                      <div className="tile-head">
                        <span>QUEST 0{index + 1}</span>
                        <span>{isDone ? '✓ Completed' : `+${ch.gems} 💎 • +${adaptedXp} XP`}</span>
                      </div>
                      <h3>{ch.title}</h3>
                      <p>{ch.prompt}</p>
                      <button
                        className="btn-primary-3d"
                        disabled={!isAvailable}
                        onClick={() => openChallengeModal(ch)}
                      >
                        {isDone ? 'Play Again' : isAvailable ? 'Start Quest' : 'Next Quest'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {nextWorld && (
                <div className={`world-door-box ${doorOpening ? 'door-shaking' : ''}`}>
                  <div className="door-visual">
                    <div className={`door-panel left ${nextWorld.unlocked ? 'open' : ''}`} />
                    <div className={`door-panel right ${nextWorld.unlocked ? 'open' : ''}`} />
                    <span className="door-center">{nextWorld.unlocked ? '✨' : '🚪'}</span>
                  </div>
                  <div className="door-details">
                    <span className="door-kicker">GATE TO NEXT WORLD</span>
                    <h2>{currentWorld.doorName}</h2>
                    <p>
                      {nextWorld.unlocked
                        ? `${nextWorld.name} is unlocked! You can jump right in.`
                        : `Finish the quests in this world and gather ${currentWorld.requiredGems} gems to open the gate.`}
                    </p>
                    {nextWorld.unlocked ? (
                      <button className="btn-primary-3d" onClick={() => goToWorldPage(nextWorld)}>
                        Enter {nextWorld.name} →
                      </button>
                    ) : (
                      <button
                        className="btn-amber-3d"
                        disabled={!canUnlockNextWorld}
                        onClick={handleOpenDoorToNextWorld}
                      >
                        {canUnlockNextWorld
                          ? `Open ${currentWorld.doorName} (${currentWorld.requiredGems} 💎)`
                          : `Gems: ${gems} / ${currentWorld.requiredGems} 💎`}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* PAGE 5 : QUICK DRILLS */}
          {page === 'defis' && (
            <section className="page-express">
              <div className="page-topbar-inline">
                <div>
                  <span className="page-kicker">FAST ENGLISH PRACTICE</span>
                  <h1>Quick Drills</h1>
                </div>
                <button className="btn-back" onClick={() => goToSectionPage('accueil')}>
                  ← Home
                </button>
              </div>

              <div className="express-grid">
                {EXPRESS_ENGLISH_DRILLS.map((ex) => {
                  const done = completedIds.includes(ex.id);
                  return (
                    <div key={ex.id} className={`express-card ${done ? 'done' : ''}`}>
                      <span className="express-tag">{ex.tag}</span>
                      <h3>{ex.title}</h3>
                      <p>{ex.prompt}</p>
                      <div className="express-footer">
                        <span>
                          +{ex.xp} XP • +{ex.gems} 💎
                        </span>
                        <button className="btn-primary-3d" onClick={() => openChallengeModal(ex)}>
                          {done ? 'Replay' : 'Play'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* PAGE 6 : TROPHIES */}
          {page === 'trophees' && (
            <section className="page-trophies">
              <div className="page-topbar-inline">
                <div>
                  <span className="page-kicker">ACHIEVEMENT HALL</span>
                  <h1>Trophies</h1>
                </div>
                <button className="btn-back" onClick={() => goToSectionPage('accueil')}>
                  ← Home
                </button>
              </div>

              <div className="trophies-grid">
                {trophies.map((t) => (
                  <div key={t.id} className={`trophy-card ${t.unlocked ? 'unlocked' : 'locked'}`}>
                    <span className="trophy-icon">{t.unlocked ? t.icon : '🔒'}</span>
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                    <span className="trophy-badge">{t.unlocked ? 'Unlocked' : 'Locked'}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PAGE 7 : STYLE STUDIO */}
          {page === 'style' && (
            <section className="page-style">
              <div className="page-topbar-inline">
                <div>
                  <span className="page-kicker">CUSTOMIZATION</span>
                  <h1>Foxy Style Studio</h1>
                </div>
                <button className="btn-back" onClick={() => goToSectionPage('accueil')}>
                  ← Home
                </button>
              </div>

              <div className="style-studio">
                <div className="style-preview-card">
                  <MascotFox styleConfig={activeStyle} mood="celebrate" />
                  <h2>{activeStyle.name}</h2>
                  <p>Your guide wears this cap across every page.</p>
                </div>

                <div className="style-choices">
                  {FOX_STYLES.map((st) => (
                    <button
                      key={st.id}
                      className={`style-option-card ${st.id === selectedFoxStyleId ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedFoxStyleId(st.id);
                        setBannerNotice(`Foxy now wears the ${st.name}!`);
                      }}
                    >
                      <span className="color-dot" style={{ backgroundColor: st.capColor }} />
                      <div>
                        <strong>{st.name}</strong>
                        <small>{st.id === selectedFoxStyleId ? 'Equipped' : 'Click to equip'}</small>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* QUEST QUESTION MODAL */}
      {modalChallenge && (
        <div className="cf-modal-backdrop" onClick={() => setModalChallenge(null)}>
          <div className="cf-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="cf-modal-close" onClick={() => setModalChallenge(null)}>
              ✕
            </button>
            <span className="cf-modal-pill">{modalChallenge.title}</span>
            <h2>{modalChallenge.prompt}</h2>
            <div className="cf-modal-options">
              {modalChallenge.choices.map((choice, idx) => {
                let extra = '';
                if (chosenOption === idx) {
                  extra = idx === modalChallenge.answer ? 'correct' : 'wrong';
                }
                return (
                  <button
                    key={choice}
                    className={`cf-option-btn ${extra}`}
                    onClick={() => handleAnswer(idx)}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}