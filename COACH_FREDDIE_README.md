# Coach Freddie — Tennis Intelligence System

This repository is the working source for the Coach Freddie app. Earlier Coach Ace labels and experiments are legacy draft material; the product identity is Coach Freddie.

## Current implementation approach
- Preserve the existing sign-in and chat-history experience while improving the coaching intelligence.
- Route all model requests through the Vercel serverless endpoint at `/api/chat`. Never expose a provider API key in browser JavaScript or localStorage.
- Set `GROQ_API_KEY` in Vercel for Preview and Production. Optionally set `GROQ_MODEL`.
- `coach-freddie-engine.js` replaces the legacy browser-side model call and supplies the player's saved level and goal.
- `api/chat.js` contains the Coach Freddie coaching system: emotional listening first, adaptive game-style recognition, matchup reasoning, and complete on-court practice prescriptions.

## Product principles
- FEEL → UNDERSTAND → OBSERVE → GUIDE → TECHNIQUE.
- Understand the person before coaching the player; understand the game before correcting the stroke.
- Intelligent underneath, simple on the surface: one clear tactical direction and one complete practice plan.
- Game styles are tendencies, not fixed identities. Distinguish player and opponent styles, and account for handedness and match context when known.
- Every practice prescription must include objective, setup, feed sequence, player movement, dose, tactical intention, progression, success criteria, and reflection.

## Deployment safety
Develop on `coach-freddie-intelligence-v1` and verify a Vercel Preview before promoting anything to Production. Do not change the working production deployment as part of this branch.
