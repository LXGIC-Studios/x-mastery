# X Algorithm Mastery

Complete X (Twitter) algorithm mastery based on X's open-source code analysis and real creator data.

## Installation

```bash
npm install x-mastery
```

## CLI Usage

```bash
# Show the 10 commandments
npx x-mastery rules

# Show engagement weight multipliers
npx x-mastery weights

# Show posting strategy & timing
npx x-mastery posting

# Show thread optimization
npx x-mastery threads

# Show viral hook patterns
npx x-mastery hooks

# Show what kills reach
npx x-mastery death

# Show growth tactics
npx x-mastery growth

# Show pre/post checklist
npx x-mastery checklist

# Show full guide
npx x-mastery full
```

## Programmatic Usage

```javascript
import xMastery from 'x-mastery';

// Get engagement weights
console.log(xMastery.engagementWeights);
// { reply: 27, retweet: 20, quoteTweet: 24, like: 1, ... }

// Get content multipliers
console.log(xMastery.contentMultipliers);
// { nativeVideo: 10, gif: 6, images: 2.5, ... }

// Get the 10 commandments
console.log(xMastery.tenCommandments);

// Get hook patterns
console.log(xMastery.hookPatterns);

// Get full guide
console.log(xMastery.getFullGuide());
```

## Key Insights

### Engagement Weight Multipliers (from source code)

| Action | Weight |
|--------|--------|
| Reply | 27x |
| Quote Tweet | 24x |
| Retweet | 20x |
| Video Watch (50%+) | 16x |
| Profile Click | 12x |
| Dwell Time (2min+) | 11x |
| Bookmark | 4x |
| Like | 1x |
| Report | -738x |
| Mute | -369x |

### Content Type Multipliers

| Type | Multiplier |
|------|------------|
| Native Video | 10x |
| GIF | 6x |
| Polls | 4x |
| Threads | 3x |
| Images | 2-3x |
| Text only | 1x |
| Text + Link | 0.3x |

### The Velocity Window

- **0-30 min**: CRITICAL (90% of reach determined)
- **30-60 min**: Still matters
- **1-2 hours**: Extended reach window
- **2+ hours**: Diminishing returns

## ClawdHub

Also available as an agent skill:

```bash
clawdhub install lxgicstudios/x-mastery
```

## License

MIT - LXGIC Studios
