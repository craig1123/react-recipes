import { useReducer } from 'react';

const useForceUpdate = () => {
  const [, forceUpdate] = useReducer(value => !value, false);
  return forceUpdate;
};

export default useForceUpdate;
