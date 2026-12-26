import { act, renderHook } from '@testing-library/react-hooks';
import { useForceUpdate } from '../src';

describe('useForceUpdate', () => {
  it('rerenders the caller and keeps the same callback', () => {
    const render = jest.fn();
    const { result } = renderHook(() => {
      render();
      return useForceUpdate();
    });
    const update = result.current;

    expect(render).toHaveBeenCalledTimes(1);
    act(() => update());
    expect(render).toHaveBeenCalledTimes(2);
    expect(result.current).toBe(update);

    act(() => update());
    expect(render).toHaveBeenCalledTimes(3);
  });
});
