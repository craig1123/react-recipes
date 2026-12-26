# 🔄 `useForceUpdate`

Request another render when you need to read a value that React does not track, such as the current time.

## Returns

- `forceUpdate: Function` requests a render of the calling component. The function keeps the same identity across renders.

## Usage

```js
import { useForceUpdate } from 'react-recipes';

const Clock = () => {
  const refresh = useForceUpdate();

  return (
    <button onClick={refresh}>
      Refresh time ({new Date().toLocaleTimeString()})
    </button>
  );
};
```
