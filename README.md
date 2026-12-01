# lombardi

[Lombardi's formula][1] for one-repetition maximum.

## Example

```javascript
import { lombardi } from 'lombardi';

lombardi(100, 10);
// => 125.89254117941672
```

## Installation

```bash
$ npm install lombardi
```

## API

```javascript
import { lombardi } from 'lombardi';
```

### `lombardi(weight: number, reps: number)`

Given _Number_ `weight` and _Number_ `reps`, returns the one-repetition maximum
from Lombardi's formula as a _Number_.

   [1]: https://en.wikipedia.org/wiki/One-repetition_maximum#Lombardi
